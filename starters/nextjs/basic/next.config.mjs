/** @type {import('next').NextConfig} */
const SPEEDY50 = "https://viewlab-speedy50.web.app/speedy50";

const nextConfig = {
  async rewrites() {
    return [
      { source: "/speedy50", destination: `${SPEEDY50}/index.html` },
      { source: "/speedy50/:path*", destination: `${SPEEDY50}/:path*` },
    ];
  },
};

export default nextConfig;
