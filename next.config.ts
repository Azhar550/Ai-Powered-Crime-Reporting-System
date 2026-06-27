import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Force turbopack to use this project directory as the root
    root: path.join(__dirname, "."),
  },
};

export default nextConfig;
