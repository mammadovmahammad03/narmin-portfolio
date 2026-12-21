import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Plain static files in `out/` — hosted on GitHub Pages, no server needed.
  output: "export",
  // Set by the deploy workflow; empty locally and on a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    // The default optimiser needs a server; the screenshots are already WebP.
    unoptimized: true,
  },
  sassOptions: {
    // Lets every *.module.scss do `@use "variables" as *;` without deep relative paths.
    loadPaths: [path.join(process.cwd(), "src", "styles")],
  },
};

export default nextConfig;
