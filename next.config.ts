import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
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
    return {
      beforeFiles: [
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "products.blackzero.org",
            },
          ],
          destination: "/products",
        },
        {
          source: "/:slug",
          has: [
            {
              type: "host",
              value: "products.blackzero.org",
            },
          ],
          destination: "/products/:slug",
        },
      ],
    };
  },
};

export default nextConfig;