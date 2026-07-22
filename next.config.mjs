/** @type {import('next').NextConfig} */

// GitHub Pages serves this project at https://mac756.github.io/via-roma/,
// so production builds need a basePath + assetPrefix of "/via-roma".
// Local dev (NEXT_PUBLIC_GH_PAGES unset) keeps paths at root.
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' || process.env.NEXT_PUBLIC_GH_PAGES === '1';
const repo = 'via-roma';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  // During static export, Next can't know the runtime path; tell it explicitly.
  basePath: isGitHubPages ? `/${repo}` : '',
  assetPrefix: isGitHubPages ? `/${repo}/` : '',
};

export default nextConfig;
