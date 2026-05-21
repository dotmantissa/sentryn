const backendProxyTarget = process.env.BACKEND_PROXY_TARGET || "https://sentryn-backend.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendProxyTarget}/api/:path*`
      },
      {
        source: "/health",
        destination: `${backendProxyTarget}/health`
      }
    ];
  }
};

module.exports = nextConfig;
