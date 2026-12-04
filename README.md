# PUYA Beach Villa — เว็บไซต์พูลวิลล่าเทพา ติดทะเล สงขลา

เว็บไซต์จองตรงกับเจ้าของที่พัก สไตล์ **Modern Tropical Minimalist (Mobile-First)** พัฒนาด้วย Next.js 15 + Tailwind CSS v4 — **static export** ขึ้น Cloudflare Pages ที่ https://puyabeachvilla.com

## ช่องทางติดต่อ
- [Facebook](https://www.facebook.com/PUYA.Beach.Villa)
- [TikTok](https://www.tiktok.com/@puya.beach.villa)
- LINE: `~puyabeach` (`https://line.me/R/ti/p/~puyabeach`)
- โทร: `092-861-3745`

## วิธีรันในเครื่อง
```bash
npm install
npm run dev   # เปิด http://localhost:3000
```

## Deploy (Cloudflare Pages)
- Host: **Cloudflare Pages** — auto-deploy จาก branch `main` (static export → `out/`)
- โดเมน: https://puyabeachvilla.com
- Env ใน Pages: `NEXT_PUBLIC_SITE_URL=https://puyabeachvilla.com` · `NODE_VERSION=22`
- ตรวจสอบก่อน push: `npm run build && npm run verify:hosting`

## โครงสร้างหลัก
- `/` — หน้าแรก (Hero, ภาพรวมวิลล่า 1 & 2 เหมือนกัน 100%, สเปกครบจุดเดียว, การ์ดเทียบราคา ฿6,990 / ฿7,990 + แถบของฟรี, ตัวคำนวณราคา & ส่งข้อความเข้า LINE, แกลลอรี่, แผนที่ & รีวิวจริง, พรีวิวบทความ, FAQ)
- `/blog` และ `/blog/[slug]` — คู่มือเที่ยวทะเลเทพา & บทความ SEO (SSG พร้อม `BlogPosting` + `BreadcrumbList` JSON-LD)
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`
