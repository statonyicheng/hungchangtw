import type { NextConfig } from "next";

// Static export for GitHub Pages (custom domain hungchangtw.com).
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Must match WIDTHS in scripts/make-image-sizes.mjs.
    imageSizes: [128, 320],
    deviceSizes: [640, 960, 1280],
  },
  trailingSlash: true,
};

export default nextConfig;
