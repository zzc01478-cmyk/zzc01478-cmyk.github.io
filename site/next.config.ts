import path from "node:path";
import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML to out/, then scripts/inline-css.mjs
// inlines each page's lean CSS once in <head> (without Next's RSC CSS duplication).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  turbopack: { root: path.join(__dirname, "..") },
  outputFileTracingRoot: path.join(__dirname, ".."),
};

export default nextConfig;
