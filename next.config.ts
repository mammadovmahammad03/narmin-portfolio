import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Lets every *.module.scss do `@use "variables" as *;` without deep relative paths.
    loadPaths: [path.join(process.cwd(), "src", "styles")],
  },
};

export default nextConfig;
