import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Case studies from the previous site that no longer have a page of their own.
  redirects: async () => [
    { source: "/projects/digital-brand-system", destination: "/projects/ux-teardowns", permanent: true },
    { source: "/projects/:slug(ama-connect|drodro)", destination: "/express#experience", permanent: false },
  ],
};

export default nextConfig;
