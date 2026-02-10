import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: {
    appIsrStatus: false, // ปรับเพื่อลด noise ใน console
  },
  // ถ้า Next.js 16 บ่นเรื่อง experimental ให้เอาออกแล้วใช้แบบนี้แทน
  serverExternalPackages: [], 
};

export default nextConfig;