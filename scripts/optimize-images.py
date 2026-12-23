#!/usr/bin/env python3
"""Shrink the raster images in public/ without changing file names, formats or embedded credit metadata.

What it does, per JPEG or PNG larger than MIN_BYTES:
  * JPEG / MPO (iPhone): bake in the EXIF rotation, cap the long edge at JPEG_MAX_EDGE, re-encode as a
    progressive JPEG at JPEG_QUALITY. EXIF, XMP and the ICC profile are carried over.
  * PNG: cap the long edge at PNG_MAX_EDGE, then lossless re-compression. Text chunks, XMP and the ICC profile
    are carried over. Colours are never quantised.
  * A file is only replaced when the result is at least MIN_SAVING smaller, so small files are not re-encoded for nothing.
  * Every replaced file is compared with the original (PSNR) and the script reports the lowest score.

Usage:
  python3 scripts/optimize-images.py --dry-run    # report only
  python3 scripts/optimize-images.py              # rewrite files in place
Safe to re-run: files that are already small enough are left alone.
"""
import io, math, sys
from pathlib import Path
from PIL import Image, ImageOps, PngImagePlugin

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"

MIN_BYTES = 120_000      # leave files under ~120 KB alone
MIN_SAVING = 0.10        # only replace a file if it gets at least 10% smaller
JPEG_QUALITY = 82
JPEG_MAX_EDGE = 3200
PNG_MAX_EDGE = 2560
SKIP_DIRS = {"fonts"}

dry = "--dry-run" in sys.argv


def psnr(a: Image.Image, b: Image.Image) -> float:
    """PSNR between two images, compared at the smaller size (the originals can be much larger)."""
    size = (min(a.width, 512), min(a.height, 512))
    a2 = a.convert("RGB").resize(size, Image.LANCZOS)
    b2 = b.convert("RGB").resize(size, Image.LANCZOS)
    pa, pb = a2.tobytes(), b2.tobytes()
    mse = sum((x - y) ** 2 for x, y in zip(pa, pb)) / len(pa)
    return 99.0 if mse == 0 else 10 * math.log10(255 * 255 / mse)


def cap(im: Image.Image, edge: int) -> Image.Image:
    if max(im.size) <= edge:
        return im
    scale = edge / max(im.size)
    return im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)


def encode_jpeg(path: Path):
    src = Image.open(path)
    exif = src.info.get("exif")
    xmp = src.info.get("xmp")
    icc = src.info.get("icc_profile")
    im = ImageOps.exif_transpose(src)  # bakes the rotation in and drops the orientation tag from info["exif"]
    exif = im.info.get("exif", exif)
    im = cap(im.convert("RGB") if im.mode not in ("RGB", "L") else im, JPEG_MAX_EDGE)
    buf = io.BytesIO()
    kw = dict(quality=JPEG_QUALITY, optimize=True, progressive=True)
    if exif: kw["exif"] = exif
    if xmp: kw["xmp"] = xmp
    if icc: kw["icc_profile"] = icc
    im.save(buf, "JPEG", **kw)
    return buf.getvalue(), src, im


def encode_png(path: Path):
    src = Image.open(path)
    src.load()
    im = cap(src, PNG_MAX_EDGE)
    info = PngImagePlugin.PngInfo()
    for k, v in (getattr(src, "text", {}) or {}).items():
        if k == "XML:com.adobe.xmp":
            info.add_itxt(k, str(v))
        else:
            info.add_text(k, str(v))
    buf = io.BytesIO()
    kw = dict(optimize=True, pnginfo=info)
    if src.info.get("icc_profile"): kw["icc_profile"] = src.info["icc_profile"]
    if "transparency" in src.info and im.mode in ("P", "L", "RGB"): kw["transparency"] = src.info["transparency"]
    if "dpi" in src.info: kw["dpi"] = src.info["dpi"]
    im.save(buf, "PNG", **kw)
    return buf.getvalue(), src, im


before = after = changed = 0
worst = (99.0, "")
rows = []
for p in sorted(PUB.rglob("*")):
    if not p.is_file() or p.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    if any(part in SKIP_DIRS for part in p.relative_to(PUB).parts):
        continue
    size = p.stat().st_size
    before += size
    if size < MIN_BYTES:
        after += size
        continue
    try:
        fmt = Image.open(p).format
        if fmt in ("JPEG", "MPO"):
            data, src, out = encode_jpeg(p)
        elif fmt == "PNG":
            data, src, out = encode_png(p)
        else:
            after += size
            continue
    except Exception as e:  # never stop the whole run for one odd file
        print(f"SKIP {p.relative_to(PUB)}: {e}")
        after += size
        continue
    if len(data) > size * (1 - MIN_SAVING):
        after += size
        continue
    score = psnr(ImageOps.exif_transpose(src) if fmt != "PNG" else src, out)
    if score < worst[0]:
        worst = (score, str(p.relative_to(PUB)))
    rows.append((size - len(data), str(p.relative_to(PUB)), size, len(data), src.size, out.size, score))
    after += len(data)
    changed += 1
    if not dry:
        p.write_bytes(data)

rows.sort(reverse=True)
for saved, name, s0, s1, d0, d1, sc in rows[:30]:
    print(f"{s0/1e6:6.2f} -> {s1/1e6:5.2f} MB  {d0[0]}x{d0[1]} -> {d1[0]}x{d1[1]}  psnr {sc:4.1f}  {name}")
print(f"\n{'would change' if dry else 'changed'} {changed} files; {before/1e6:.1f} MB -> {after/1e6:.1f} MB")
print(f"lowest PSNR {worst[0]:.1f} dB ({worst[1]})")
