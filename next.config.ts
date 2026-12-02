import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF is roughly a third smaller than WebP at the same quality; browsers without it get WebP
    formats: ["image/avif", "image/webp"],
    // Resized photos rarely change, so let browsers and Vercel's cache keep them for 31 days
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
