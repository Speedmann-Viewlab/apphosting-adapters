/** @type {import('next').NextConfig} */
const SPEEDY50 = "https://viewlab-speedy50.web.app/speedy50";
const PONG = "https://viewlab-speedy50.web.app/pong";

const nextConfig = {
  async rewrites() {
    return [
      { source: "/speedy50", destination: `${SPEEDY50}/index.html` },
      { source: "/speedy50/:path*", destination: `${SPEEDY50}/:path*` },
      { source: "/pong", destination: `${PONG}/index.html` },
      { source: "/pong/:path*", destination: `${PONG}/:path*` },
    ];
  },
};

export default nextConfig;
