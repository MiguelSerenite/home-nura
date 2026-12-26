import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { LANGUAGES } from "./lib/i18n";
import withBundleAnalyzer from "@next/bundle-analyzer";

// Phase W: opt-in bundle size introspection. Run `npm run analyze` to get
// client + server treemaps under .next/analyze — a regression probe we
// can diff between PRs when we suspect a dep has bloated the bundle.
const analyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_HN_BOTID: process.env.VERCEL === "1" ? "1" : "0" },
  // Blog URLs from before the language prefixes (/blog/<slug>) still get
  // crawled (Search Console 404s): send them to the French article.
  // The entry page (/) also answers Accept: text/markdown (proxy.ts):
  // shared caches must key the HTML on Accept too.
  async headers() {
    return [{ source: '/', headers: [{ key: 'Vary', value: 'Accept' }] }]
  },
  async rewrites() {
    // Serve grouped sitemaps at the site root so they can list URLs in any directory.
    const groups = ['langues', 'guides', 'comparatifs', 'cadeaux', ...LANGUAGES]
    return [
      { source: '/sitemap.xml', destination: '/sitemap-view/complet' },
      ...groups.map((group) => ({ source: '/sitemap-' + group + '.xml', destination: '/sitemap-view/' + group })),
    ]
  },
  async redirects() {
    return [
      { source: '/blog', destination: '/fr/blog', permanent: true },
      { source: '/blog/:slug', destination: '/fr/blog/:slug', permanent: true },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 31536000, // 1 year cache for optimized images
    // Never add an Amazon image host: the Associates Operating Agreement
    // forbids hotlinking or caching Amazon product images outside its
    // product API (tests/lib/amazon-compliance.test.ts enforces it).
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default withBotId(analyzer(nextConfig));
