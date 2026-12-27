import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uploads de imagem do admin passam por server actions (a Vercel aceita até 4,5 MB).
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
  /* config options here */
};

export default nextConfig;
