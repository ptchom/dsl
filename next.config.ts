import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Разрешенные источники для запросов в режиме разработки
  experimental: {
    // allowedDevOrigins: ["192.168.178.115", "localhost", "127.0.0.1"],
  },
};

export default nextConfig;
