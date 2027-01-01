/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  // Lets a build run into a separate folder (NEXT_DIST_DIR=.next-check npm run build)
  // so it doesn't clobber the .next cache a running dev server is using.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: false,
  sassOptions: {
    includePaths: [path.join(__dirname, 'css')],
  },
  trailingSlash: true,
  // Leftover template demo pages (sample text, dead links): send anyone who
  // lands on one to the real page.
  async redirects() {
    const to = (destination, sources) =>
      sources.map((source) => ({ source, destination, permanent: false }));
    return [
      ...to('/', ['/home-main', '/home-personal', '/home-creative-agency', '/home-digital-agency', '/home-modern-studio', '/page-404']),
      ...to('/portfolio-masonry', ['/portfolio-gallery', '/portfolio-grid', '/portfolio-creative', '/portfolio-creative-carousel', '/project-details']),
      ...to('/page-team', ['/page-team-details']),
    ];
  },
  devIndicators: {
    buildActivity: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
