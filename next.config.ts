import type { NextConfig } from "next";

/** Everything except English pages, API routes and files is served from the Indonesian tree. */
const indonesianPath = "/:path((?!en$|en/|id$|id/|api/|_next/|.*\\..*).*)";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/id", destination: "/", permanent: false },
      { source: "/id/:path*", destination: "/:path*", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/id" },
        { source: indonesianPath, destination: "/id/:path" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
