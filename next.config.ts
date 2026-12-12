import type { NextConfig } from "next";

// Static export for GitHub Pages (custom domain hungchangtw.com).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
