import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8081/api/:path*",
      },
      {
        source: "/oauth2/:path*",
        destination: "http://localhost:8081/oauth2/:path*",
      },
      {
        source: "/login/oauth2/:path*",
        destination: "http://localhost:8081/login/oauth2/:path*",
      },
    ];
  },
};

export default nextConfig;
