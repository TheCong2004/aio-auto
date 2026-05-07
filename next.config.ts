import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  /* ========================================================= */
  /* 1. CẤU HÌNH CHO CLOUDFLARE WORKERS                      */
  /* ========================================================= */
  images: {
    unoptimized: true,
  },

  /* ========================================================= */
  /* 2. CẤU HÌNH CŨ CỦA BẠN (Giữ nguyên hoàn toàn)             */
  /* ========================================================= */
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },

  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  
  /* 3. CẤU HÌNH THỬ NGHIỆM */
  serverExternalPackages: ['polotno', 'konva', 'canvas'],
  async rewrites() {
    return [
      {
        source: '/libs/canva-sdk.js',
        destination: 'https://sdk.canva.com/connect/v1/api.js',
      },
    ];
  },
  experimental: {
    // Thêm các tính năng experimental khác nếu cần
  },
  reactStrictMode: false,
};

export default nextConfig;