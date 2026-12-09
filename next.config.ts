import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-sized and compressed to WebP at build-prep time
  // (scripts/optimize-images.py), so the hosted optimizer is never used.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
