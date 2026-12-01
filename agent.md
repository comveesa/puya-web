# agent.md — คู่มือการพัฒนาโปรเจกต์ PUYA Beach Villa Website

> ไฟล์นี้ใช้เป็นคู่มือหลักให้ AI agent หรือนักพัฒนาคนใหม่ทำงานต่อจากที่ค้างไว้
> อ่านไฟล์ `last-process.md` ทุกครั้งก่อนเริ่มทำงาน เพื่อดูว่าพัฒนาถึงขั้นตอนไหนแล้ว
> เมื่อทำงานเสร็จแต่ละชิ้น ต้องอัปเดต `last-process.md` ทุกครั้ง

---

## 1. ข้อมูลโปรเจกต์

| รายการ | รายละเอียด |
|---|---|
| ชื่อโปรเจกต์ | PUYA Beach Villa — เว็บไซต์พูลวิลล่าริมทะเล |
| ที่ตั้ง | อำเภอเทพา จังหวัดสงขลา |
| ชื่อโซนที่พัก | จอดรถ, พูลวิลล่า 1, พูลวิลล่า 2 (หลังพัก 2 หลัง ตกแต่งเหมือนกัน) |
| เป้าหมาย | เว็บพรีเซนต์ภาษาไทย ไม่มีระบบจองในเว็บ — นำทางลูกค้าไปติดต่อผ่านโซเชียล |
| ภาษาบนเว็บ | ไทยเท่านั้น |
| ธีม | Minimal Luxury / Editorial Luxury — Clean White / Warm Beige `#e8dfcf` / Sand `#f6f2ea` / Dark Charcoal `#26292e` (token ใน `app/globals.css` @theme) · ฟอนต์ display: **Playfair Display** (เฉพาะตัวเลขราคา/สถิติ/วลีอังกฤษ — ข้อความไทยใช้ **Noto Sans Thai** ทั้งหมด) · การ์ดกรอบ hairline `border-beige` · scroll reveal (no-JS safe + reduced-motion) |
| การจอง | Flow A ไม่มี backend — ฟอร์ม `BookingPlanner` (section 12 `#booking`) ให้ผู้ใช้เลือกวิลล่า/วันที่/จำนวนคน คำนวณราคาประมาณการ + มัดจำ จาก `lib/pricing.ts` แล้วคัดลอกข้อความ + เปิด LINE ต่อ (ไม่ส่งข้อมูลไปเซิร์ฟเวอร์) |

### ช่องทางติดต่อ (ใช้ในเว็บ)
- Facebook: https://www.facebook.com/PUYA.Beach.Villa
- TikTok: https://www.tiktok.com/@puya.beach.villa
- Line: https://line.me/R/ti/p/~puyabeach (Line ID: puyabeach — เป็นบัญชีบุคคล จึงใช้รูปแบบ ~; หากวันหนึ่งสมัคร Line Official Account เปลี่ยนเป็น https://line.me/R/ti/p/@puyabeach)

### ข้อมูลธุรกิจ (แหล่งข้อมูลเดียว: `lib/business.ts`)
> แก้ข้อมูลธุรกิจทุกอย่างที่ไฟล์เดียวนี้ — metadata / JSON-LD / หน้าเว็บ / footer ดึงจากที่เดียวกัน

- ชื่อ: PUYA Beach Villa (Google Maps: "PUYA Beach Villa พูย่า บีช วิลล่า")
- ที่อยู่: 238 หมู่ 7 ตำบลเทพา อำเภอเทพา จังหวัดสงขลา 90150 · พิกัด 6.8772047, 100.9557731
- Google Maps: https://maps.app.goo.gl/GgQNT7SHbMB6YrKZA (ลิงก์หลักจาก Master Task; ลิงก์เก่า QHRFVZVc4vvrps6d7 ชี้ place เดียวกัน)
- โทร 092-861-3745 · LINE ~puyabeach · FB PUYA.Beach.Villa
- วิลล่า 2 หลังเหมือนกัน: 3 ห้องนอน / 3 ห้องน้ำ / รับ 12 คน / สระ 3×6 ม. + สไลเดอร์น้ำ
- **ราคา (ต่อหลัง/ต่อคืน):** อาทิตย์-พฤหัสบดี 6,990 บาท · ศุกร์-เสาร์ 7,990 บาท
- **ค่ามัดจำการจอง:** 3,000 บาท (รายละเอียดเช็คอิน/ช่องทางการจ่าย สอบถามเจ้าของตรงผ่าน LINE หรือโทร)
- รีวิว: **ห้ามแต่งรีวิว/คะแนนเอง** — หน้า Reviews ชี้ลูกค้าไปอ่านรีวิวจริงบน Google Maps + Facebook

### กติกา SEO ที่ผูกไว้กับโค้ด
- H1 เดียว: "พูลวิลล่าเทพา ติดทะเล สงขลา – PUYA Beach Villa" (ใน Hero เท่านั้น)
- Title: "พูลวิลล่าเทพา ติดทะเล สงขลา | PUYA Beach Villa สระ+สไลเดอร์" (ใน `app/layout.tsx` — ใช้ `generateMetadata` อ่านโดเมนจาก env `NEXT_PUBLIC_SITE_URL`)
- Meta description: "พูลวิลล่าส่วนตัว 2 หลังติดทะเลเทพา สงขลา รับ 12–24 คน สระว่ายน้ำ+สไลเดอร์ คาราโอเกะ BBQ จองตรงกับเจ้าของ โทร 092-861-3745" (≤160 ตัวอักษร)
- Keyword หลัก: พูลวิลล่าเทพา / พูลวิลล่าเทพาติดทะเล / พูลวิลล่าติดทะเล เทพา / พูลวิลล่าเทพา สงขลา · รอง: ที่พักเทพา ติดทะเล / บ้านพักริมทะเล สงขลา / พูลวิลล่า 24 คน / บ้านพักกลุ่มใหญ่ เทพา / แยกชุดครัวพุทธ-มุสลิม / จองตรงกับเจ้าของ — ใช้เป็นธรรมชาติ ห้าม stuffing
- แบรนด์เขียนมาตรฐานเดียว: **PUYA Beach Villa** (ยกเว้น URL/ชื่อบัญชีบนแพลตฟอร์มภายนอก)
- JSON-LD: LodgingBusiness (ที่อยู่ + geo 6.8772047, 100.9557731 + เบอร์ + LINE ID `puyabeach`) + FAQPage (FAQ แสดงจริงบนหน้า `<details>` — แก้ FAQ คู่กันที่หน้า + `FAQ_ITEMS`)
- sitemap.xml + robots.txt สร้างอัตโนมัติจาก `app/sitemap.ts` / `app/robots.ts`
- canonical → `https://puyabeachvilla.com` (อ่านจาก `NEXT_PUBLIC_SITE_URL` ใน `app/layout.tsx` — แก้โดเมนที่ env จุดเดียว ทุกไฟล์ใช้ค่าเดียวกัน)
- Contrast: ปุ่ม LINE ใช้เขียวเข้ม `#0A5C33` (ไม่ใช่ LINE เขียวสด #06C755 เพราะ contrast ขาวไม่ผ่าน AA)

---

## 2. เครื่องมือ (Toolchain)

| เครื่องมือ | บทบาท |
|---|---|
| VS Code + OpenCode | พัฒนาโค้ด |
| Git + GitHub (บัญชี `comveesa`) | เก็บโค้ด, backup |
| Cloudflare Pages | Deploy เว็บขึ้นอินเทอร์เน็ต (static export → `out/`) + จัดการ DNS/โดเมน |
| Next.js (App Router) + Tailwind CSS | Frontend framework |
| npm (sharp + heic-convert) | แปลงรูป HEIC → WebP |

> หมายเหตุ: ในแผนเดิมมี Supabase แต่เนื่องจากไม่มีระบบจอง/ฟอร์ม จึง**ไม่ใช้ Supabase** อย่างน้อยในเวอร์ชันแรก
> หากอนาคตต้องการระบบจอง/ฟอร์ม ค่อยเพิ่ม Supabase เข้ามาทีหลัง

---

## 3. แผน SDLC และขั้นตอนการทำงาน

### Phase 1: Planning — ✅ เสร็จ
- เก็บความต้องการเรียบร้อย (ดูหัวข้อ 1)

### Phase 2: Analysis & Design — ✅ เสร็จ (รีดีไซน์ปี 2026)
- โครงสร้างใหม่ 12 section ตาม SEO Master Task:
  1. Hero (H1 เดียว + CTA) 2. About 3. Villa 1&2 4. Bedrooms 5. Pool & Water Slide
  6. Facilities 7. Pricing & Booking 8. Gallery 9. Reviews (ลิงก์รีวิวจริง) 10. Location & Maps
  11. FAQ `<details>` 12. Final Booking CTA
- Component แยกใน `components/`: SiteHeader, StickyBookBar, SiteFooter, BookingCta (ปุ่ม LINE/โทร ใช้ซ้ำได้), SectionHeading
- Font: Noto Sans Thai (next/font, subsets thai+latin)

### Phase 3: Development — ✅ เสร็จ (Redesign 2026-11-08)
- ✅ `lib/business.ts` — ข้อมูลธุรกิจ + รูป + ราคา + FAQ (แหล่งเดียว)
- ✅ หน้า `app/page.tsx` 12 sections ครบ ใช้ข้อมูลจาก lib
- ✅ SEO ครบ: layout metadata (title/desc/OG/Twitter/canonical), `app/sitemap.ts`, `app/robots.ts`, JSON-LD (LodgingBusiness + FAQPage)
- ✅ Sticky mobile booking bar (LINE + โทร) · รูปใหม่ชุด img6xxx นำมาใช้ (ห้องนอนวิวสระ, ลาน BBQ, โต๊ะพูลวิวทะเล)

### Phase 4: Testing — ✅ เสร็จ
- `npm run build` ผ่าน (static prerender, First Load JS ~117 kB ≤ 120 เป้า)
- Browser ทดสอบจริง + Lighthouse (prod, หลัง Premium Overhaul 2026-11-10): **Accessibility 100 / Best Practices 100 / SEO 100**
- แก้ contrast ครบ: eyebrow สี stonewash-600, ปุ่ม LINE เขียวเข้ม #0A5C33
- ⚠️ เกร็ด: ห้ามรัน `npm run build` ขณะ `npm run dev` เปิดอยู่ — cache .next พัง (ต้องลบ .next + restart)

### Phase 5: Deployment — ✅ เสร็จ
- Live: https://puyabeachvilla.com (Cloudflare Pages, static export จาก `main` — 2026-12-01)
- เดิมอยู่บน Vercel (`puya-web-three.vercel.app`) — ย้ายออกเพราะ Hobby plan ห้ามใช้เชิงพาณิชย์; ตอนนี้ Vercel ยังเก็บไว้ทำ **301 → puyabeachvilla.com** (ผ่าน `vercel.json` — ลบโปรเจกต์ได้หลัง 1–2 เดือน)
- `www.puyabeachvilla.com` → 301 → apex (Bulk Redirects เพราะ Redirect Rule ไม่ยิงกับ Pages custom domain)
- ตรวจ invariant: `npm run verify:hosting` (source) / `... dist` (หลัง build) · `scripts/verify-redesign.mjs` (ของเดิม)

### รอบ Premium Overhaul — ✅ เสร็จ (2026-11-10)
- แผน: `docs/superpowers/plans/2026-11-10-puya-premium-overhaul.md` (design doc อนุมัติแล้วใน `docs/superpowers/specs/`)
- og:image 1200×630 · `lib/pricing.ts` (คิดราคาทีละคืน ศ./ส. 7,990 · อา.-พฤ. 6,990 + มัดจำ 3,000/หลัง)
- `BookingPlanner` (section 12) — ฟอร์มวางแผนเข้าพัก → คัดลอกข้อความ + เปิด LINE (flow A)
- แกลลอรี่หมวด (pool/bedroom/interior/seaview) + collage รูปแรก 2×2 + lightbox preload
- Restyle editorial luxury: Playfair Display + boutique pricing table (แชร์ขอบ ขาว/charcoal) + eyebrow เส้นคู่ — **hero เดิมไม่แตะ**
- ScrollReveal (22 block, no-JS safe) · เมนู hamburger มือถือ (<lg) — ปิดครบทุกวิธี
- QA สุดท้าย: Lighthouse 100/100/100 · static HTML checklist ครบ (H1/SEO/JSON-LD/ราคา/รูป 16)

### Phase 6: Maintenance — 🔵 ทำต่อเนื่อง
- ✅ Custom domain `puyabeachvilla.com` + GSC Domain property verified + ยื่น sitemap สำเร็จ (2026-12-01)
- เหลือ: Bing Webmaster Tools, Analytics, ข้อมูล check-in/เงื่อนไขมัดจำ, รีวิว Maps เพิ่ม, ลบโปรเจกต์ Vercel (หลัง 1–2 เดือน — 301 ทำงานแล้ว)

---

## 4. โครงสร้างไฟล์ที่วางไว้

```
puya-web/
├── agent.md            ← ไฟล์นี้ (คู่มือ)
├── last-process.md     ← บันทึกความคืบหน้าล่าสุด (อัปเดตทุกครั้ง)
├── README.md
├── .gitignore          ← ปิดไม่ให้ commit: HEIC/JPG ต้นฉบับ, node_modules, .next
├── images/             ← รูปต้นฉบับ 38 รูป (25 HEIC + 13 JPG) — ไม่ commit
├── scripts/            ← สคริปต์แปลงรูป (Node)
├── app/                ← Next.js App Router
├── public/images/      ← รูป .webp ที่แปลงแล้ว (commit ได้)
└── package.json
```

---

## 5. กติกาการทำงานของ agent

1. **อ่าน `last-process.md` ก่อนเริ่มทุกครั้ง**
2. เมื่อทำงานสำเร็จแต่ละชิ้น:
   - อัปเดต `last-process.md` (เพิ่มขั้นตอนใหม่ + วันที่ + สิ่งที่ทำ + ขั้นถัดไป)
   - `git add .` + `git commit` ข้อความภาษาอังกฤษสั้น กระชับ + `git push`
3. หากติดปัญหาที่ต้องถามเจ้าของ (เช่น ราคา, เบอร์โทร) ให้จดไว้ใน `last-process.md` ส่วน "รอข้อมูล"
4. ทุกครั้งเปลี่ยนสถานะ Phase ให้แก้ทั้ง `agent.md` (หัวข้อ 3) และ `last-process.md` ให้ตรงกัน
5. คอมมิตเป็นก้อนเล็ก ๆ ตามหน้างาน ไม่รวมทีเดียวหลายเรื่อง
