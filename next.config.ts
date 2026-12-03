import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components is off on purpose: the layout reads the winchin_garage cookie so every page renders
  // the shopper's vehicle on the server with no flash. Revisit once a Suspense-streamed garage seed is built.
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
