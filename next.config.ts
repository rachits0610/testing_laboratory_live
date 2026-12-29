import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a deployable static site in the `out` directory.
  output: "export",
  // Emit `/route/index.html` folders, which static hosts serve reliably on
  // direct navigation and refreshes.
  trailingSlash: true,
  // Static exports do not support these server-dependent features.
  cacheComponents: false,
  partialPrefetching: false,
  // Use the source image files directly because the Next.js image optimizer
  // requires a server at runtime.
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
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
