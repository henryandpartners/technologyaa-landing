import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // GitHub Pages serves from repo root, not subfolder
  // If using custom domain, no basePath needed
  // basePath: "/technologyaa-landing",
};

export default nextConfig;
