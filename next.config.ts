import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Static export only when targeting GitHub Pages; use standard native Next.js output on Vercel
  ...(isGitHubPages ? { output: "export" as const } : {}),
  images: {
    unoptimized: true,
  },
  // Subpath '/if' applies only to GitHub Pages; Vercel and local dev serve from root '/'
  basePath: isGitHubPages ? "/if" : "",
  assetPrefix: isGitHubPages ? "/if/" : "",
};

export default nextConfig;
