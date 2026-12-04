/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → Cloudflare Pages (out/)
  output: "export",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
