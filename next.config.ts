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
  // The Vercel MCP connector has no "update project domain" call, so the old
  // production alias is redirected here instead. Preview deployment URLs are
  // unaffected because only this exact host matches.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "tool-factory-one.vercel.app" }],
        destination: "https://mytoolfactory.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
