import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages
  output: "export",
  // If deploying to https://<user>.github.io/<repo>, set basePath to "/<repo>"
  // and assetPrefix to "./" for relative assets. We keep them commented
  // until you confirm the repo name.
  basePath: "/next-gh-pages",
  assetPrefix: "./",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
