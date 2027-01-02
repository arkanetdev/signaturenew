import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { cpus: 2 },
  async redirects() {
    return [
      ...['favorites','privacy','terms','scent-finder'].map(name=>({
        source: '/'+name, destination: '/#'+name, permanent: false,
      })),
      { source:'/admin/inbox',destination:'/admin?inbox=1',permanent:false },
    ];
  },
  devIndicators: false,
  images: {
    unoptimized: true,
    localPatterns: [{ pathname: "/**", search: "" }, { pathname: "/bottle/celi", search: "?silhouette" }],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
