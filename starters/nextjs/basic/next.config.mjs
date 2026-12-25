/** @type {import('next').NextConfig} */
const SPEEDY50 = "https://viewlab-speedy50.web.app/speedy50";
const PONG = "https://viewlab-speedy50.web.app/pong";
const IGNAZ = "https://viewlab-speedy50.web.app/Ignaz";
const LICHT = "https://viewlab-speedy50.web.app/Licht";

const nextConfig = {
  async rewrites() {
    return [
      { source: "/speedy50", destination: `${SPEEDY50}/index.html` },
      { source: "/speedy50/:path*", destination: `${SPEEDY50}/:path*` },
      { source: "/pong", destination: `${PONG}/index.html` },
      { source: "/pong/:path*", destination: `${PONG}/:path*` },
      { source: "/Ignaz", destination: `${IGNAZ}/index.html` },
      { source: "/Ignaz/:path*", destination: `${IGNAZ}/:path*` },
      { source: "/Licht", destination: `${LICHT}/index.html` },
      { source: "/Licht/:path*", destination: `${LICHT}/:path*` },
    ];
  },
};

export default nextConfig;
