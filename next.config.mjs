let userConfig = undefined
try {
  userConfig = await import('./v0-user-next.config')
} catch (e) {
  // ignore error
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // WebP only: serving AVIF as well doubles the cached variants (and Vercel image usage) for a small byte saving.
    formats: ["image/webp"],
    // Five widths that match the site's layout breakpoints, instead of the sixteen defaults (which include 2048 and 3840).
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400,
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "i.imgur.com" },
      { protocol: "https", hostname: "i.postimg.cc" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "blob.v0.dev" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
    agentUpgrade: "security",
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" }],
      },
    ]
  },
  async redirects() {
    return [
      // Media page merged into its watch page
      { source: "/media/ontario-honours-achievements-of-20-exceptional-young-people-omni-news-punjabi", destination: "/watch/omni-news-punjabi-ontario-honours-20-exceptional-young-people", permanent: true },
      // Media page merged into its watch page
      { source: "/media/elevate-e48-how-curiosity-is-shaping-canadas-next-generation-of-changemakers-dixie-bloor-neighbourhood-centre", destination: "/watch/elevate-e48-how-curiosity-is-shaping-canadas-next-generation-of-changemakers", permanent: true },
      // Media page merged into its watch page
      { source: "/media/why-adil-mukhi-is-canadas-rising-youth-advocate-the-tedx-youth-leader-and-founder-inspiring-change-the-world-is-your-bowl-of-noodles", destination: "/watch/why-adil-mukhi-is-canadas-rising-youth-advocate-tedx-youth-leader", permanent: true },
      // Media page merged into its watch page
      { source: "/media/season-4-ep-4-follow-your-youth-passion-ft-adil-mukhi-lians-corner-podcast", destination: "/watch/lians-corner-follow-your-youth-passion-ft-adil-mukhi", permanent: true },
      // Media page merged into its watch page
      { source: "/media/professor-kev-is-joined-by-adil-mukhi-from-dr-interested-the-professor-kev-show", destination: "/watch/professor-kev-show-adil-mukhi-from-dr-interested", permanent: true },
      // Media page merged into its watch page
      { source: "/media/recombinant-therapies-for-athletes-wadil-mukhi-founder-of-dr-interested-beyond-the-helix-podcast", destination: "/watch/beyond-the-helix-recombinant-therapies-for-athletes", permanent: true },
      // Media page merged into its watch page
      { source: "/media/spotlights-for-health-youth-leadership-in-action-adil-mukhi-on-health-advocacy-impact-72-dragons-health", destination: "/watch/spotlights-for-health-youth-leadership-in-action", permanent: true },
      {
        source: "/honors/canadian-choice-award-non-profit-organizations-mississauga-winner-canadian-choice-awards",
        destination: "/honors/canadian-choice-award-2026-winner-non-profit-organizations-mississauga-canadian-choice-awards",
        permanent: true,
      },
      { source: "/portfolio/spoken-word", destination: "/portfolio/art-sports#spoken-word", permanent: false },
      { source: "/experiences", destination: "/blog", permanent: true },
      { source: "/experience/sickkids-ikt-panel", destination: "/experience/sickkids-youth-advisor", permanent: true },
      { source: "/experience/sickkids-youth-advisor-studies", destination: "/experience/sickkids-youth-advisor", permanent: true },
      { source: "/volunteer/auditory-research-volunteer-the-hospital-for-sick-children", destination: "/experience/sickkids-youth-advisor", permanent: true },
      { source: "/experiences/:slug", destination: "/blog/:slug", permanent: true },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/discord',
        destination: '/api/discord-verification',
      },
    ]
  },
}

mergeConfig(nextConfig, userConfig)

function mergeConfig(nextConfig, userConfig) {
  if (!userConfig) {
    return
  }

  for (const key in userConfig) {
    if (
      typeof nextConfig[key] === 'object' &&
      !Array.isArray(nextConfig[key])
    ) {
      nextConfig[key] = {
        ...nextConfig[key],
        ...userConfig[key],
      }
    } else {
      nextConfig[key] = userConfig[key]
    }
  }
}

export default nextConfig
