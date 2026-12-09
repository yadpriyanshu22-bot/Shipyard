
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Shipyard",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
