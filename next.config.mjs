/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → Cloudflare Pages (ไม่ต้องมี Node runtime)
  output: "export",
  images: {
    // static export ไม่มี image optimizer ฝั่ง server — รูปถูกแปลง WebP มาก่อนแล้ว
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
