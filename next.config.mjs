/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "waxlriufjuvyutsdfuhu.supabase.co" },
    ],
  },
};

export default nextConfig;
