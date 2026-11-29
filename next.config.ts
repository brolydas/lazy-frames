import type { NextConfig } from "next";

const nextConfig: NextConfig = process.env.FIGMA ? { output: "standalone" } : {};

export default nextConfig;
