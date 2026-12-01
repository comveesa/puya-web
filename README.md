# PUYA Beach Villa — เว็บไซต์พูลวิลล่าริมทะเล อ.เทพา จ.สงขลา

เว็บไซต์พรีเซนต์ที่พักภาษาไทย พัฒนาด้วย Next.js + Tailwind CSS — **static export** ขึ้น Cloudflare Pages ที่ https://puyabeachvilla.com

## ช่องทางติดต่อ
- [Facebook](https://www.facebook.com/PUYA.Beach.Villa)
- [TikTok](https://www.tiktok.com/@puya.beach.villa)
- Line: `~puyabeach`

## วิธีรันในเครื่อง
```bash
npm install
npm run dev   # เปิด http://localhost:3000
```

## Deploy
- Host: **Cloudflare Pages** — auto-deploy จาก `main` (static export → `out/`)
- โดเมน: https://puyabeachvilla.com (`www` → 301 ไป apex ผ่าน Bulk Redirects)
- Env ที่ต้องตั้งใน Pages: `NEXT_PUBLIC_SITE_URL=https://puyabeachvilla.com` · `NODE_VERSION=22`
- ตรวจ invariant ก่อน push: `npm run verify:hosting` (source) และ `npm run verify:hosting dist` (หลัง build)

## โครงสร้างเว็บ (one-page)
1. Hero — ภาพที่พัก + ปุ่มติดต่อ
2. ที่พัก — พูลวิลล่า 1 และ 2 (ตกแต่งเหมือนกัน)
3. แกลเลอรี
4. ติดต่อเรา — Google Maps + โซเชียล

## สำหรับ agent
- อ่าน `agent.md` ก่อนเริ่มทำงาน
- ดูความคืบหน้าล่าสุดที่ `last-process.md` และอัปเดตหลังทำงานเสร็จทุกครั้ง
