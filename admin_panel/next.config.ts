import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  output: 'standalone',
  basePath: '/admin',
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // domains: ["uploadthing.com"], // Тимчасово вимкнено
  },
  // Налаштування для продакшену
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  // Налаштування для статичного експорту (якщо потрібно)
  trailingSlash: false,
  // Налаштування для API routes
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ];
  },
}

export default nextConfig;