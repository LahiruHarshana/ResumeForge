import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  // @react-pdf/renderer and pdfjs-dist are ESM-only packages that must be
  // transpiled rather than required by webpack as CommonJS.
  transpilePackages: ["@react-pdf/renderer"],
  webpack: (config, { isServer }) => {
    if (isServer) {
      // pdfjs-dist canvas dependency is optional; ignore it on the server
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
      };
    }
    return config;
  },
};

export default nextConfig;
