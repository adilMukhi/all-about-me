#!/usr/bin/env python3
"""Embed creator, copyright, credit and usage terms into Adil Mukhi's own photos.

Covers public/pictures/** and every src listed in data/headshots.ts.
Writes EXIF (JPEG), XMP (JPEG and PNG) and PNG text chunks. Safe to re-run: files that already carry the metadata are skipped (use --force to rewrite them).
Usage: python3 scripts/embed-image-metadata.py [--force]
"""
import re, sys
from pathlib import Path
from xml.sax.saxutils import escape
from PIL import Image, PngImagePlugin

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
SITE = "https://adilmukhi.vercel.app"
OWNER = "Adil Mukhi"
COPY = "© Adil Mukhi. Free to use for non-commercial purposes with credit to Adil Mukhi linking to https://adilmukhi.vercel.app. Commercial use requires a paid license: adilm@drinterested.org."
CREDIT = "Photo: Adil Mukhi (https://adilmukhi.vercel.app)"
TERMS = f"{SITE}/terms"
CONTACT = "adilm@drinterested.org"
ABOUT = "Adil Mukhi, public speaker, consultant and youth advocate"

alts = {}
text = (ROOT / "data/headshots.ts").read_text()
for m in re.finditer(r'src:\s*"([^"]+)",\s*alt:\s*"([^"]+)"', text):
    alts[m.group(1)] = m.group(2)

files = set()
for p in (PUB / "pictures").rglob("*"):
    if p.suffix.lower() in {".jpg", ".jpeg", ".png"}:
        files.add(p)
for src in alts:
    p = PUB / src.lstrip("/")
    if p.suffix.lower() in {".jpg", ".jpeg", ".png"} and p.exists():
        files.add(p)

def xmp(desc, title):
    return f"""<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/" xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/" xmpRights:Marked="True" xmpRights:WebStatement="{TERMS}" photoshop:Credit="{escape(CREDIT)}" photoshop:Source="{SITE}">
<dc:title><rdf:Alt><rdf:li xml:lang="x-default">{escape(title)}</rdf:li></rdf:Alt></dc:title>
<dc:description><rdf:Alt><rdf:li xml:lang="x-default">{escape(desc)}</rdf:li></rdf:Alt></dc:description>
<dc:creator><rdf:Seq><rdf:li>{OWNER}</rdf:li></rdf:Seq></dc:creator>
<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{escape(COPY)}</rdf:li></rdf:Alt></dc:rights>
<xmpRights:UsageTerms><rdf:Alt><rdf:li xml:lang="x-default">{escape(COPY)} Licensing: {TERMS}</rdf:li></rdf:Alt></xmpRights:UsageTerms>
<dc:subject><rdf:Bag><rdf:li>Adil Mukhi</rdf:li><rdf:li>public speaker</rdf:li><rdf:li>consultant</rdf:li><rdf:li>youth advocate</rdf:li></rdf:Bag></dc:subject>
<plus:ImageCreator><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:ImageCreatorName>{OWNER}</plus:ImageCreatorName></rdf:li></rdf:Seq></plus:ImageCreator>
<plus:CopyrightOwner><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:CopyrightOwnerName>{OWNER}</plus:CopyrightOwnerName></rdf:li></rdf:Seq></plus:CopyrightOwner>
<plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorURL>{SITE}/media-inquiries</plus:LicensorURL><plus:LicensorEmail>{CONTACT}</plus:LicensorEmail></rdf:li></rdf:Seq></plus:Licensor>
</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>""".encode("utf-8")

# Skip files that already carry the credit metadata (re-saving a JPEG loses quality and undoes scripts/optimize-images.py).
# Pass --force to rewrite every file, for example after changing the copyright wording above.
force = "--force" in sys.argv

done = 0
for p in sorted(files):
    raw = p.read_bytes()
    if not force and TERMS.encode() in raw and OWNER.encode() in raw:
        continue
    rel = "/" + str(p.relative_to(PUB))
    desc = alts.get(rel) or f"Photo of {ABOUT}"
    title = f"{OWNER} | {desc}"[:120]
    im = Image.open(p)
    fmt = im.format
    if fmt == "JPEG":
        exif = im.getexif()
        exif[315] = OWNER; exif[33432] = COPY.replace("©", "(c)"); exif[270] = desc
        im.save(p, "JPEG", quality=82, optimize=True, progressive=True, exif=exif.tobytes(), xmp=xmp(desc, title),
                icc_profile=im.info.get("icc_profile"))
    elif fmt == "PNG":
        info = PngImagePlugin.PngInfo()
        for k, v in {"Author": OWNER, "Copyright": COPY, "Description": desc, "Title": title,
                     "Source": SITE, "Credit": CREDIT, "Comment": f"Licensing {TERMS}"}.items():
            info.add_text(k, v)
        info.add_itxt("XML:com.adobe.xmp", xmp(desc, title).decode("utf-8"))
        im.save(p, "PNG", optimize=True, pnginfo=info)
    else:
        continue
    done += 1
print(f"embedded metadata in {done} images")
