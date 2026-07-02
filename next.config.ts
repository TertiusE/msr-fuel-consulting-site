import type { NextConfig } from "next";
import { resolve } from "path";

const isGithubPages = process.env.GITHUB_ACTIONS === "true";
const repoName = "msr-fuel-consulting-site";
const basePath = isGithubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  turbopack: {
    root: resolve(__dirname),
  },
};

export default nextConfig;
