import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Live WordPress URLs all end with a slash (e.g. /about-us/) — keep them identical.
  trailingSlash: true,
  images: {
    // Source files are WebP; the optimizer only resizes them per device and keeps WebP.
    formats: ["image/webp"],
    // 60: dimmed hero background · 75: hero photo (LCP) · 85: default · 90: product photos.
    // A `quality` prop not in this list is coerced to the nearest value.
    qualities: [60, 75, 85, 90],
  },
  /**
   * WordPress-only URLs with no page of their own → permanent redirect home.
   * `/home-2/` is the old WordPress slug of the homepage itself.
   * `/our-service/` was an empty, unlinked WordPress page (still in the live sitemap) — redirected so the
   * indexed URL doesn't 404. Remove it here if the client prefers a 404/410.
   */
  async redirects() {
    const toHome = ["/home-2/", "/feed/", "/comments/feed/", "/our-service/"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
    // The live Management and Mission pages were combined into one new "Our Approach" page.
    const toOurApproach = ["/management/", "/mission/"].map((source) => ({
      source,
      destination: "/our-approach/",
      permanent: true,
    }));
    return [...toHome, ...toOurApproach];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
