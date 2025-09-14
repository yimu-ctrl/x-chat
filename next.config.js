/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["pbs.twimg.com", "api.xchat.social"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.xchat.social",
        port: "",
        pathname: "/api/static/token-icons/**",
      },
    ],
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://13.61.35.52:8080/api/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
