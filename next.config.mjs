/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "vnnwwcggpkeqxcrtbcyi.supabase.co" },
    ],
  },
};

export default nextConfig;
