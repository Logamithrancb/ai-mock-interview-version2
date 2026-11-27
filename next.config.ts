import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mongoose", "pdf-parse"],
  reactCompiler: true,
};

export default nextConfig;
