# last-process.md — บันทึกความคืบหน้าล่าสุด

> 📌 agent ต้องอ่านไฟล์นี้ก่อนเริ่มทำงานทุกครั้ง
> รายการใหม่เพิ่มไว้ด้านบนสุดของส่วน "บันทึกการทำงาน"

## สถานะปัจจุบัน (อ่านก่อน)
- **Phase ปัจจุบัน:** Phase 6 — Maintenance 🔵 (ย้าย hosting เสร็จ เว็บ live บนโดเมนจริง)
- **เว็บออนไลน์:** https://puyabeachvilla.com — Cloudflare Pages (static export) auto-deploy จาก `main`
- **Migration (2026-12-01) เสร็จ:** Vercel → Cloudflare Pages เพราะ Hobby ห้ามใช้เชิงพาณิชย์ · โดเมน `puyabeachvilla.com` (Cloudflare Registrar) · `www` → 301 · GSC verified + sitemap **Success**
- **เสร็จแล้ว:** Planning ✅ · Design ✅ (Modern Tropical) · Development ✅ · Testing ✅ · Deploy ✅ · Migration ✅
- **ขั้นถัดไป:** ลบโปรเจกต์ Vercel (หลัง 1–2 เดือน — ตอนนี้ทำ 301 แล้ว) · Bing Webmaster + Analytics · เงื่อนไขมัดจำ/การชำระเงิน (เวลาเช็คอิน-เอาท์ใส่ FAQ แล้ว 2026-12-02) · รีวิว Maps เพิ่ม · Phase 2–3 ของ redesign (SVG icons + page restructure)

---

## บันทึกการทำงาน

### [2026-12-02] (38) FAQ: เวลาเช็คอิน/เช็คเอาท์
- **`lib/business.ts`:** `FAQ_ITEMS` เพิ่มข้อ "เช็คอินและเช็คเอาท์กี่โมง?" → **เช็คอิน 14:00 น. และเช็คเอาท์ 11:00 น.(ของวันถัดไป)** (ข้อมูลจริง D4 · ถ้อยคำตามเจ้าของ) วางต่อจากข้อราคา
- **อัตโนมัติ:** FAQ บนหน้าเว็บ + JSON-LD FAQPage map จาก `FAQ_ITEMS` ทั้งคู่ — ไม่ต้องแก้ `app/page.tsx` · LodgingBusiness มี `checkinTime`/`checkoutTime` อยู่แล้ว
- **Gate:** build ผ่าน (First Load JS 118 kB) · static HTML มีคำถาม+คำตอบ · FAQPage 1 ชุด · `verify:hosting dist` 7/7 · `verify-redesign` 9/9
- **เกร็ด:** เพิ่ม `verify:redesign` ใน `package.json` scripts แล้ว (เดิมต้องรัน `node scripts/verify-redesign.mjs` ตรง ๆ)
- **เจอปัญหา:** Cloudflare Pages build ของ commit `0885b91` ล้มเหลว (check-run failure, ไม่มี annotation) — build local สะอาดผ่าน จึง retrigger ด้วย commit ใหม่
- **ค้าง:** ยืนยัน live ว่าข้อความใหม่ขึ้นจริง

### [2026-12-01] (37) Vercel → โดเมนใหม่ 301 redirect
- **`vercel.json`:** catch-all `/(.*)` → `https://puyabeachvilla.com/$1` ด้วย `statusCode: 301` (ไม่ใช้ `permanent: true` เพราะได้ 308)
- **ผลจริง (curl):** `/` → 301 apex · `/gallery?x=1` → 301 `.../gallery?x=1` (path + query ครบ) · asset ทุก path → 301
- **http → https** บน vercel.app เป็น 308 ของ Vercel edge ก่อน แล้วต่อด้วย 301 → apex (Google ปฏิบัติเหมือน 301)
- **Gate:** `verify:hosting source` เพิ่มเทสต์กัน rule หลุด → 7/7
- **ค้าง:** ลบโปรเจกต์ Vercel หลัง 1–2 เดือน (เมื่อแน่ใจว่าไม่มี traffic/backlink สำคัญชี้มา) · ถ้า property `puya-web-three.vercel.app` ถูก index ให้ทำ Change of Address ใน GSC

### [2026-12-01] (36) แก้คำผิด + SEO/JSON-LD + UI stepper (ตามรีวิวเจ้าของ)
- **คำผิด/alt:** `พุลวิลล่า` → `พูลวิลล่า` (2 จุด) · `ยางยางยักษ์` → `ห่วงยางยักษ์` · `วงยางรูปเป็ดคน` → `ห่วงยางรูปเป็ด` (2 จุด) · `แก้วเก็บได้` → `แก้วเก็บความเย็น` · `พลิกวิวบ้านขาว` → `พร้อมวิวบ้านสีขาว`
- **SEO:** title ใหม่ ≤60 ตัวอักษร ("พูลวิลล่าเทพา ติดทะเล สงขลา | PUYA Beach Villa สระ+สไลเดอร์") · description ใหม่ 121 ตัวอักษร · keywords เพิ่มชุดรอง (ที่พักเทพา ติดทะเล / บ้านพักริมทะเล สงขลา / พูลวิลล่า 24 คน / บ้านพักกลุ่มใหญ่ เทพา / จองตรงกับเจ้าของ)
- **เนื้อหา:** ใส่คีย์เวิร์ดรองแบบธรรมชาติใน About + Villa sections · `BUSINESS.description` ใช้ร่วม metadata/JSON-LD
- **แบรนด์:** มาตรฐานเดียว "PUYA Beach Villa" ทุกจุดบนเว็บ (metadata, manifest, About)
- **JSON-LD LodgingBusiness:** เพิ่ม description, image array, checkin 14:00/checkout 11:00, numberOfRooms, maximumAttendeeCapacity 24, priceRange 6,990–7,990, LINE ID `puyabeach` (additionalProperty), Halal-friendly Kitchen, Air Conditioning · คง FAQPage
- **UI:** stepper จำนวนผู้เข้าพัก — ปุ่ม − / + มีกรอบแยก มีระยะห่างชัด, ตัวเลข `tabular-nums`, disabled ที่ขอบ 1/24, `aria-live`, คำใบ้ "สูงสุด 24 คน"
- **Gate:** tsc 0 · build 0 · `verify:hosting` 13/13 · `verify-redesign` 9/9

### [2026-12-01] (35) แก้คำผิด alt text: ยางยางยักษ์ → ห่วงยางยักษ์
- `lib/business.ts` poolImages (img1225) — ตรวจแล้วไม่เหลือคำว่า "ยางยาง" ในโค้ด/artifact · build ผ่าน · push → Pages redeploy

### [2026-12-01] (34) ย้าย hosting → Cloudflare Pages + โดเมน puyabeachvilla.com
- **เหตุผล:** Vercel Hobby ห้ามใช้เชิงพาณิชย์ (ต้อง Pro $20/เดือน) — งบเจ้าของ ≤ 200 บาท/เดือน → Cloudflare Pages ฟรี, ใช้เชิงพาณิชย์ได้, edge กรุงเทพ
- **สถาปัตยกรรมใหม่:** `output: "export"` + `images.unoptimized` → build เป็น `out/` แล้วอัปขึ้น Cloudflare Pages (ไม่มี Node runtime)
- **โดเมนจุดเดียว:** `NEXT_PUBLIC_SITE_URL` ใช้ทั้ง `app/layout.tsx` / `app/robots.ts` / `app/sitemap.ts` / `lib/business.ts` — fallback = `https://puyabeachvilla.com`; ไม่มี `vercel.app` เหลือในโค้ด/artifact
- **Next 15.5 บังคับ:** metadata routes (`robots`/`sitemap`/`manifest`) ต้องมี `export const dynamic = "force-static"` ไม่งั้น build fail
- **Gate ใหม่:** `scripts/verify-hosting.mjs` (`npm run verify:hosting`) — source RED 5/5 → GREEN 6/6 · dist 7/7 · `verify-redesign` 9/9 ยังผ่าน
- **Cloudflare:** Pages project `puya-web`, production branch `main` (merge fast-forward จาก `design/puya-modern-tropical` 12 commits), env `NODE_VERSION=22` + `NEXT_PUBLIC_SITE_URL`
- **โดเมน/DNS:** จดที่ Cloudflare Registrar (~$11.17/ปี ≈ 390 บาท/ปี); GSC Domain property verify ด้วย TXT record; `http → https` (Always Use HTTPS) + `www → apex` 301 (Bulk Redirects — Redirect Rule ไม่ยิงกับ Pages custom domain)
- **`public/_headers`:** cache `/_next/static/*` 1 ปี immutable + `/images/*` 7 วัน + nosniff/Referrer-Policy/Permissions-Policy (แก้ default `max-age=0` ของ Pages)
- **GSC:** ยื่น `https://puyabeachvilla.com/sitemap.xml` → สถานะ **Success** (2026-12-01)
- **ตรวจ live (curl + fetch):** apex 200 (BKK), www 301, canonical/og:url/og:image ถูก, sitemap/robots ถูก, 404 ถูก, asset 200 ครบ
- **ค้าง:** 301 redirect ที่ Vercel + ลบโปรเจกต์ (หลัง 1–2 เดือน) · Bing Webmaster/Analytics · เปิด Subpath matching + Preserve path suffix ใน Bulk Redirect list

### [2026-11-10] (33) Premium Overhaul #9: รีวิวทั้ง branch + แก้ตามผลรีวิว + วัด Performance
- **รีวิวโดย subagent (84d1b5a..1d05625):** With fixes — ข้อจำกัดถากผ่านครบ (H1/meta/JSON-LD/ราคา/hero ไม่แตะ/ไม่เพิ่ม dependency) · ไม่มี Critical
- แก้ Important 3 ข้อ:
  1. **preload แกลลอรี่** — เดิม `createElement('img')` โหลดไฟล์ดิบที่ไม่เคยแสดง (ทุกรูป render ผ่าน `/_next/image`) → เปลี่ยนเป็น `<Image>` ซ่อน (`hidden` + `loading="eager"`, sizes ตรงกับภาพใหญ่) ใน dialog — ตรวจ network: preload ตี `/_next/image?...w=640` ตรงกับที่แสดง, raw 0 request
  2. **clipboard ล้มเหลวเงียบ** — `handleSend` catch แล้วเดิมไม่บอกผู้ใช้ → เพิ่ม `copyState` (ok/fail) ถ้า fail: hint "กดค้างเพื่อคัดลอก" + กล่อง textarea ข้อความเต็มให้คัดลอกเอง + LINE ยังเปิด (ทดสอบจำลอง writeText throw แล้วครบ) · พ่วง: timer รีเซ็ต cleared ตอน unmount + `min` ช่องเช็คเอาท์ = วันเช็คอิน
  3. **Performance ยังไม่วัด** — วัดจริงด้วย lighthouse CLI (headless Edge): baseline เก่า live (Vercel) 96 · เทียบแฟร์บน localhost: โค้ดเก่า 92/95 vs โค้ดใหม่ 88 → ตัด Playfair เหลือ weight 400 + `preload:false` (ใช้เฉพาะใต้ fold) → **90–91** (LCP +0.4–0.6s จากฟอนต์ display ตามดีไซน์, FCP/SI/TBT/CLS ที่พาริตี้) — ยอมรับ delta นี้พร้อมเอกสาร (ทุกคะแนนยังเขียว)
- Lighthouse ในแอป รอบสุดท้าย (build สุดท้าย): **A11y 100 · BP 100 · SEO 100** · Playfair ยัง render ทุกจุด (การ์ดราคา bold 700 จาก synthetic) · ปุ่มเขียว 6 · reveal 22 block · First Load JS 117 kB
- push รอบแรก `84d1b5a..1d05625` (GCM ต้องยืนยันตัวตนบนหน้าจอผู้ใช้ — จดเกร็ด) แล้ว push รอบแก้รีวิวตาม → Vercel deploy → ตรวจ live

### [2026-11-10] (32) Premium Overhaul #8: QA รวบยอด + push (จบแผน)
- QA บน prod build (`npm run build` 117 kB → `npm start`): **Lighthouse Accessibility 100 · Best Practices 100 · SEO 100** (เครื่องมือในแอปไม่วัด Performance) · static HTML ครบ: H1 ×1, title/desc เดิม, JSON-LD LodgingBusiness+FAQPage, โทร 092-861-3745, LINE ~puyabeach, ราคา 6,990/7,990, รูปแกลลอรี่ครบ 16 ใบ · ปุ่ม LINE เขียว #0A5C33 ครบ 6 จุด · ฟอร์มจองตรวจครบทุก case (Task 3)
- เอกสาร: `.gitignore` เพิ่ม `.superpowers/` · `agent.md` หัวข้อ 1 (ธีม editorial luxury + Playfair + flow A BookingPlanner) และหัวข้อ 3 (Phase 4 คะแนนใหม่ + สรุปรอบ Premium Overhaul)
- Push origin main (BASE 84d1b5a) → Vercel auto-deploy → ตรวจหน้าเว็บจริง 1 รอบ

### [2026-11-10] (31) Premium Overhaul #7: เมนูมือถือ hamburger
- `components/SiteHeader.tsx` เป็น client component: จอ <lg ปุ่ม hamburger (inline SVG สลับ burger/X) แทนปุ่ม "ดูราคา" → เปิด panel ใต้ header (bg white, ขอบ beige, เงา): NAV ครบ 6 + ปุ่มจองผ่าน LINE · จอ ≥lg คงเมนูแนวนอนเดิมทุกอย่าง
- ปิดเมื่อ: กดลิงก์ / กด X / คลิกนอก panel / กด ESC / ย่อ-ขยายจอข้าม lg (matchMedia) · ล็อก scroll ตอนเปิด คืนเมื่อปิด · `aria-expanded`/`aria-controls`/`aria-label` ครบ
- ตรวจ browser (<lg 606px): เปิด/ปิดทุกวิธี ✅ ลิงก์พาไป anchor ถูกที่ (scroll-padding-top กัน header บัง) ✅ · Build ผ่าน 117 kB (First Load เพิ่มจาก header เป็น client — ยัง ≤ 120) · ขั้นถัดไป: Task 8 QA รวบยอด + push

### [2026-11-10] (30) Premium Overhaul #6: scroll reveal (ไม่เพิ่ม dependency)
- `components/ScrollReveal.tsx` ใหม่ (client): เพิ่ม `has-reveal` บน `<html>` ตอน hydrate → IntersectionObserver (threshold 0.15) ใส่ `is-visible` ทีละ block แล้ว unobserve · cleanup ครบ
- `app/globals.css`: CSS reveal (fade-up 24px, 0.7s) — **opacity:0 ถูก scope ใต้ `.has-reveal` เท่านั้น** (server HTML ไม่มี class นี้ = ปิด JS เนื้อหาโชว์ปกติ) + `@media prefers-reduced-motion` ปิดทรานสิชัน
- `app/page.tsx` + `SectionHeading` (prop `reveal`) + `BookingPlanner`: data-reveal ครบ 22 block ทุก section — **ไม่ใส่บน hero**
- ตรวจ browser: hydrate แล้ว has-reveal + block ในจอโชว์ · scroll ถึง pricing → reveal ทันที opacity 1 · server HTML ไม่มี has-reveal (no-JS safe) · CSS reduced-motion ฝังจริง
- ⚠️ บทเรียน: รัน `npm run build` ขณะ dev server เปิด → `.next` พัง (MODULE_NOT_FOUND ./770.js) ตามที่ agent.md เตือน — แก้โดยปิด dev + ลบ `.next` + เปิดใหม่ · ต่อไป: ปิด dev ทุกครั้งก่อน build
- Build ผ่าน 114 kB · ขั้นถัดไป: Task 7 เมนูมือถือ hamburger

### [2026-11-10] (29) Premium Overhaul #5: restyle แบบ editorial luxury (mockup B)
- `app/layout.tsx`: เพิ่ม Playfair Display (next/font, latin, 400/600, `--font-display`) — ข้อความไทยยัง Prompt ทั้งหมด
- `app/globals.css`: เพิ่ม `.font-display` (fallback Prompt กันตัวอักษรไทย/฿ หล่น)
- `components/SectionHeading.tsx`: eyebrow เส้นบาง 44px สองข้าง (center) / ข้างเดียว (left) · หัว section text-4xl→md:text-5xl
- `app/page.tsx`: การ์ดทุก section เปลี่ยน ring เงา → กรอบ hairline border-beige + rounded-2xl · ตัวเลขสถิติ/ราคาใช้ font-display · **ตารางราคา boutique** ชนกันแชร์ขอบ (อา.-พฤ. พื้นขาว / ศ.-ส. พื้น charcoal ตัว sand) ราคา 52px + รายการ "รวมในราคา" คั่นเส้นบาง (จาก capacity + freebies เดิม) — จังหวะสี section เดิมทุกจุด, **hero ไม่แตะแม้บรรทัดเดียว**
- `components/SiteFooter.tsx`: wordmark ใช้ font-display
- ตรวจ: build ผ่าน 113 kB · static HTML ครบ (H1 ×1, 6,990/7,990, เบอร์, ~puyabeach, JSON-LD 2 ชุด, --font-display ใน CSS) · browser: tier ศ.-ส. bg charcoal, ราคา Playfair จริง, ปุ่มเขียว #0A5C33 ครบ 6 จุด, contrast sand/charcoal + stone-600/ขาว ผ่าน AA · ขั้นถัดไป: Task 6 scroll reveal

### [2026-11-10] (28) Premium Overhaul #4: แกลลอรี่หมวด + collage + preload
- `lib/business.ts`: เพิ่ม field `category` ครบ 16 ใบ (pool 3 · bedroom 5 · interior 5 · seaview 3) — src/alt เดิมไม่แตะ
- `components/GalleryLightbox.tsx`: ปุ่มหมวด 5 pill (active พื้น charcoal ตาม mockup B) · grid collage (mobile 2 คอลัมน์ 120px / desktop 4 คอลัมน์ 150px) รูปแรกของชุด span 2×2 + caption gradient · lightbox เลื่อน/นับเฉพาะชุดที่กรอง · preload ภาพก่อน–หลัง (raw URL) — keyboard/swipe/ESC/scroll-lock/ARIA เดิมคงครบ
- ตรวจ browser: filter ถูกชุดทุกหมวด (pool 1928/1897/1861 · bedroom 6811/6810/6832/0624/1948 · seaview 6757/6742/0617) · รูปแรก 2×2 ทุกชุด · นับ 1/5→2/5→วนครบชุด · ESC ปิด scroll คืน · preload เห็น request จริง · static HTML มีรูปครบ 16 ใบ
- Build ผ่าน · First Load JS 113 kB · ขั้นถัดไป: Task 5 restyle แบบ B (Playfair Display + boutique pricing)

### [2026-11-10] (27) Premium Overhaul #3: ฟอร์มวางแผนการเข้าพัก (BookingPlanner)
- `components/BookingPlanner.tsx` ใหม่ (client): เลือกวิลล่า 3 pill · date input 2 ช่อง · stepper ผู้เข้าพัก 1–24 · แผงสรุปพื้นมืด (คืน/ราคาประมาณการ/มัดจำ) · ปุ่มเขียว LINE คัดลอกข้อความ+เปิด LINE · ปุ่มโทรสำรอง · ปุ่มปิดเมื่อวันยังไม่ถูกต้อง
- `app/page.tsx` section 12 (`#booking`): แทน CTA เดิมด้วย `<BookingPlanner />` — คงรูป bg + overlay charcoal + anchor เดิม, H2 เดิมย้ายเข้า component
- ตรวจบน dev (browser จริง) วันอ้างอิง พ.ย. 2026: ศ.13→อา.15 วิลล่าเดียว = **2 คืน ฿15,980 มัดจำ ฿3,000** ✅ · ศ.13→จ.16 = **3 คืน ฿22,970** (คิดทีละคืน 7,990+7,990+6,990) ✅ · สองหลัง 2 คืน = **฿31,960 มัดจำ ฿6,000** ✅ · clipboard ข้อความครบ (วิลล่า/วันที่ 13/11–16/11/2569/คืน/คน/ราคา/มัดจำ) ✅ · ปุ่มเปิด `line.me/R/ti/p/~puyabeach` ✅
- Build ผ่าน · First Load JS 113 kB (≤ 120) · ขั้นถัดไป: Task 4 แกลลอรี่ (หมวด + collage + preload)

### [2026-11-10] (26) Premium Overhaul #2: logic คิดราคาจอง (`lib/pricing.ts`)
- เพิ่ม `BUSINESS.depositPerVilla = 3000` (ยืนยันเจ้าของ: มัดจำต่อหลัง สองหลัง = 6,000)
- `lib/pricing.ts`: `VillaChoice` (villa1/villa2/both) · `calcEstimate` นับราคาทีละคืน (ศ.-ส. 7,990 / อื่น ๆ 6,990 × จำนวนหลัง, อ่านจาก BUSINESS.pricing) คืน null ถ้าวันไม่ถูก · `composeLineMessage` เรียบเรียงข้อความไทยสำหรับวางใน LINE (สำนวนกลาง ไม่มีคำลงท้ายเพศ)
- Parse วันที่แบบเวลาท้องถิ่น (กัน UTC shift) · Build ผ่าน (110 kB) · ขั้นถัดไป: BookingPlanner

### [2026-11-10] (25) Premium Overhaul #1: og:image JPEG 1200×630 จริง
- Script ใหม่ `scripts/make-og.mjs` (sharp) — crop cover จาก img1928.webp → `public/images/og-puya.jpg` (ยืนยัน metadata: jpeg 1200×630)
- `app/layout.tsx`: OG + Twitter ชี้ `/images/og-puya.jpg` (เดิมชี้ webp สัดส่วน 4:3 ที่ประกาศ 1200×630 ไม่ตรงจริง — บางแพลตฟอร์มแชร์แล้วรูปไม่โชว์)
- Build ผ่าน (First Load JS 110 kB) · ขั้นถัดไป: lib/pricing.ts ตามแผน `docs/superpowers/plans/2026-11-10-puya-premium-overhaul.md`

### [2026-11-10] (24) Gallery: 4 คอลัมน์บน desktop
- เดิม mobile 2 · md:3 คอลัมน์ → **mobile 2 · md:4 คอลัมน์** (`columns-2 md:columns-4`) — 16 รูปเรียงเป็น 4 แถวพอดี ถ้าต้องการ 4 คอลัมน์ตั้งแต่มือถือแจ้งได้

### [2026-11-09] (23) Gallery Lightbox + Image Viewer
- เพิ่ม `components/GalleryLightbox.tsx` (client component, ไม่เพิ่ม dependency — ปุ่มใช้ inline SVG)
- คลิก thumbnail → ภาพใหญ่กลางจอบน overlay ดำโปร่ง `bg-black/90` + blur; ปุ่ม X มุมขวาบน, ลูกศร prev/next, นับลำดับ "n / 16", caption = alt ของรูป
- ควบคุม: ← → เลื่อนภาพ (วนกลับจนสุด), ESC ปิด, คลิกพื้นนอกภาพปิด, คลิกตัวภาพไม่ปิด, swipe ซ้าย/ขวาบนมือถือ
- Animation: `lb-fade` (overlay เข้า–ออก) + `lb-zoom` (ภาพ zoom–fade ตอนเปิดและเปลี่ยนภาพ) — เพิ่มใน `app/globals.css`
- ล็อก body scroll ขณะเปิด · `role="dialog" aria-modal` + focus ปุ่มปิดทันที · `object-contain` คงสัดส่วนจริง
- ภาพชุดเดิม 16 รูปใน `BUSINESS.gallery` — ไม่แตะไฟล์/URL; grid เดิม (masonry, lazy) ห่อด้วย `<button>` แทน div เดิม
- `app/page.tsx`: แทนก้อน grid ด้วย `<GalleryLightbox images={BUSINESS.gallery} />` + import
- Static HTML ยังมีรูป+alt ครบ 16 จุด (SEO ไม่กระทบ) — build ผ่าน

### [2026-11-09] (22) แก้หัวเรื่อง+คำโปรย section Gallery
- "แกลลอรี่ภาพจริงจากบ้าน" → **"เก็บภาพความประทับใจจาก PUYA"**
- คำโปรย → **"รวมภาพบรรยากาศจริงของบ้านพัก สระว่ายน้ำ และวิวทะเลเทพา"** (ตามเจ้าของ)

### [2026-11-09] (21) Fine print ราคา: มัดจำ 3,000 บาท
- "*จองโดยตัดมัดจำ — ...ช่องทางการจ่าย...ผ่าน LINE" → "*การจองมีค่ามัดจำ 3,000 บาท — รายละเอียดเช็คอิน/ช่องทางการจอง สอบถามกับเจ้าของโดยตรงผ่าน LINE หรือโทรศัพท์" (ตามเจ้าของ)
- agent.md: เพิ่ม fact "ค่ามัดจำ 3,000 บาท" — เท่ากับคุ้มข้อมูลที่รอจากเจ้าของได้แล้วช่องแรก

### [2026-11-09] (20) เปลี่ยน "อา.–พฤ." → "อาทิตย์-พฤหัสบดี"
- การ์ดราคาหลักใน #pricing + บันทัดราคาในการ์ด Villa + เอกสาร agent.md — อ่านง่ายสำหรับลูกค้าทันที (ส่วน FAQ ใช้ "อาทิตย์–พฤหัสบดี" แบบเต็มอยู่แล้ว · คู่ "ศุกร์–เสาร์" คงเดิม ถ้าจะให้เปลี่ยนเป็น "ศุกร์-เสาร์" หรือ "ศุกร์-เสาร์" ตามรูปย่อ แจ้งได้)

### [2026-11-09] (19) แก้การ์ด "ที่จอดรถ"
- "จอดรถส่วนตัวภายในบริเวณ" → **"ที่จอดรถกว้างรองรับรถได้หลายคัน"** — เด่นกว่า (จุดขายสำหรับกลุ่มที่มา 2-3 คัน)

### [2026-11-09] (18) แก้การ์ด "โซน BBQ"
- "ชุดโต๊ะปิ้งย่างเตา BBQ ริมวิวทะเล" → **"ชุดเตาปิ้งย่าง BBQ ริมสระว่ายน้ำ"** — เข้าชุดกับคำโปรย Facilities ที่ใช้ "ปิ้งย่าง BBQ ริมสระ" (รอบก่อนหน้า)

### [2026-11-09] (17) เรียบเรียงประโยคการ์ด "ห้องครัวครบอุปกรณ์"
- "แยกชุดพุทธและมุสลิม เตาแก๊ส..." → **"เตาแก๊ส ไมโครเวฟ หม้อ กระทะ แยกอุปกรณ์ครัวพุทธและมุสลิม"** — นอกจากตามเจ้าของแล้ว ยังให้อ่านตามลำดับของแน่นอนก่อนทำระบบง่ายขึ้น

### [2026-11-09] (16) แก้คำโปรย section Facilities
- "เล่น**บิลเลียด**...ย่าง BBQ **ริมทะเล**" → "เล่น**โต๊ะพูล**...ปิ้งย่าง BBQ **ริมสระ**" (ให้ใช้คำ "โต๊ะพูล" สม่ำเสมอตามคำขอก่อนหน้า + ตำแหน่งจริงคือริมสระ)

### [2026-11-09] (15) แก้คำโปรย section สระ: "ด้านหน้า"
- "ผู้ใหญ่ผ่อนคลายกับวิวทะเลด้าน**หลัง**บ้าน" → "ด้าน**หน้า**" — ให้ตรงวิวจริง (ทะเลอยู่หน้าบ้าน) ตามเจ้าของ

### [2026-11-09] (14) เปลี่ยนรูปซ้าย section สระว่ายน้ำ → IMG_1225
- แปลง `IMG_1225.HEIC` → `public/images/img1225.webp` — มุมสไลเดอร์เขียวมินต์พุ่งลงสระ + เป็ดยางยักษ์ + วงยาง
- `poolImages[0]` (ตำแหน่งซ้าย) — รูปเดิม img0624 (มุมยามเย็น) ยังใช้อยู่ในแกลลอรี่

### [2026-11-09] (13) เปลี่ยนรูปห้องนอน 3 → IMG_6859
- ไฟล์ใหม่เจ้าของเพิ่มมา (`IMG_6859.HEIC` 4032×3024) — แปลง → `public/images/img6859.webp` (สคริปต์ `convert-one.mjs`)
- `rooms[2]` รูป + alt ใหม่ (หน้าต่างกลม / ราวแขวนผ้าไม้ / โทนครีม) — รูปเดิม img6810 ยังอยู่ในแกลลอรี่

### [2026-11-09] (12) ไทล์การ์ดห้องนอน 2
- ตัดท้าย "พร้อมตู้แขวนเสื้อไม้" ออก — เหลือ "เตียง 5 ฟุต 2 เตียง (4 คน) โทนครีมอบอุ่น" (ตามเจ้าของ)

### [2026-11-09] (11) แก้คำโปรย section Bedrooms
- "ผ้าปู–ผ้าห่ม–ผ้าขนหนูพร้อมใช้" → **"ราวแขวนผ้า-ไดร์เป่าผมพร้อมใช้"** (ตามเจ้าของ)

### [2026-11-09] (10) เขียนใหม่คำโปรย section Villas
- "หรือจองทั้งสองหลังพักกันใหญ่ได้ในครั้งเดียว" → **"เลือกจองหลังเดียว 12 ท่าน หรือจองทั้งสองหลังสำหรับ 24 ท่าน หน่วยงาน หรือครอบครัวใหญ่สนุกได้เต็มที่กับพูลวิลล่าติดทะเลเทพาแห่งนี้ได้"** — เจาะกลุ่มลูกค้า (หน่วยงาน/ครอบครัวใหญ่) + ระบุจำนวนชัด + เพิ่มคีย์เวิร์ด "พูลวิลล่าติดทะเลเทพา"

### [2026-11-09] (9) ปรับคำโปรย About รอบ 2 ตามเจ้าของ
- ย่อหน้า 1: "ริมหาดทราย" → **"ริมชายหาด"** · "สระว่ายน้ำสไลเดอร์" → **"สระว่ายน้ำพร้อมสไลเดอร์"** · ตัด "ครบครัน" ออก
- ย่อหน้า 2: ตัดท้าย "ห่วงยางแฟนซี และของฟรีทุกการเข้าพัก" ออก (จบที่ "พร้อมของใช้และอุปกรณ์ครบ")
- หมายเหตุ: เจ้าของพิมพ์ "ริมชาดหาด" — ใช้สะกดถูก "ชาย" ให้แทน

### [2026-11-09] (8) เรียก "สไลเดอร์" แทน "สไลเดอร์น้ำ"
- เจ้าของขอใช้คำ **"สไลเดอร์"** ทั้งเว็บ — replace ครบ 13 จุดใน 3 ไฟล์ (`lib/business.ts` 6, `app/page.tsx` 6, `app/layout.tsx` 1 ลง OG alt) ครอบคลุม: badge Hero, hero copy, หัวข้อ section Pool, การ์ด Facilities, FAQ, JSON-LD amenity (ชื่ออังกฤษ "Water Slide" คงเดิมตาม schema), alt รูป และ OG alt

### [2026-11-09] (7) สะกด "แกลลอรี่"
- เจ้าของขอใช้สะกด **แกลลอรี่** (ไม่ใช่ "แกลเลอรี" ตามราชบัณฑิตฯ) — แก้ครบ: หัวข้อ section Gallery (H2), เมนู Header + Footer nav, คอมเมนต์ใน lib

### [2026-11-09] (6) เรียก "โต๊ะพูล" แทน "บิลเลียด" ในการ์ด Facilities
- เจ้าของขอใช้คำ **"โต๊ะพูล 7 ฟุต ในห้องนั่งเล่นวิวสระ"** — แก้ detail การ์ด 🎱 (แกลเลอรี/หัวข้อ section ยังใช้ "โต๊ะพูล" หรือพรรณนา "ลูกบิลเลียด" ที่หมายถึงลูกบอลอยู่แล้ว ต่างบริบทกัน)

### [2026-11-09] (5) ปรับของฟรี: น้ำดื่ม 2 โหล
- เจ้าของยืนยันของฟรีเป็น **น้ำดื่ม 2 โหล** (เดิม 1 โหล) — แก้ครบทั้ง `freebies` (กล่อง "ฟรีทุกการเข้าพัก") และ FAQ "เข้าพักได้อะไรฟรีบ้าง?" (JSON-LD FAQPage อัปเดตเองตาม `FAQ_ITEMS`)

### [2026-11-09] (4) เขียนใหม่คำโปรย section About
- เจ้าของให้ข้อความใหม่: "พักผ่อนสุดชิลที่ Puya Beach Villa พูลวิลล่าสงขลาติดทะเล อำเภอเทพา..." แทนคำโปรย Modern Mediterranean เดิม — ครบคีย์เวิร์ด พูลวิลล่าสงขลาติดทะเล / บ้านพักติดทะเลสงขลา + จุดเด่น (สระสไลเดอร์ ปิ้งย่างซีฟู้ด คาราโอเกะ โต๊ะพูล) + CTA ปิดท้าย

### [2026-11-09] (3) ใช้ชื่อ "พูลวิลล่า 1 / พูลวิลล่า 2" ทั้งเว็บ
- เจ้าของขอใช้ชื่อเต็ม **พูลวิลล่า 1 / พูลวิลล่า 2** (เดิมใช้ "วิลล่า 1/2")
- แก้ครบ: การ์ด VillaCard (หัวหัว H3), SectionHeading "พูลวิลล่าของเรา 2 หลัง ริมทะเล", สถิติ About, เมนู header + footer nav, ข้อความ footer — เข้าช่วย keyword "พูลวิลล่า" ที่เป็นคำค้นของจริงด้วย

### [2026-11-09] (2) SEO Deep-pass ตามเช็กลิสต์บรีฟรอบ 2
- **`generateMetadata`** แทน static `metadata` (App Router ถูกต้อง — next/head เป็นของ Pages Router) · โดเมนอ่านจาก **env `NEXT_PUBLIC_SITE_URL`** พร้อมสลับ custom domain จุดเดียว
- **Title ใหม่** (ตามบรีฟ): "Puya Beach Villa พูลวิลล่าเทพา ติดทะเล สงขลา พูลวิลล่า 2 หลังริมหาดส่วนตัว"
- **Meta description** ตัดใหม่เหลือ **131 ตัวอักษร** (เกณฑ์ ≤160) ครบ keyword หลัก + ราคา/จองตรง
- เพิ่มคีย์เวิร์ด target ใหม่: **พูลวิลล่าสงขลา / พูลวิลล่าสงขลาติดทะเล** (keywords meta + ย่อหน้า About)
- **JSON-LD เพิ่ม `hasMap`** ชี้ Google Maps place (ยืนยันพิกัดต่อ Local Pack)
- คำสะกดผิดดักทราฟฟิก "พุลวิลล่าเทพา / พุลวิลล่าสงขลา": ใส่ใน **alt รูป 2 จุด** (ไม่ลง visible copy เพื่อไม่ให้ลูกค้าเห็น typo จริง — ถ้าเจ้าของอยากได้ในเนื้อหา แจ้งแล้วเปลี่ยนได้)
- Google Maps iframe มีอยู่แล้วใน section Location (ยืนยันครบเกณฑ์แผนที่ฝัง)
- Build ผ่าน → ยืนยัน static HTML มี title/keyword/hasMap/misspell ครบ → push main

### [2026-11-09] เปลี่ยนรูป Villa 1 → IMG_0608
- เจ้าของขอใช้รูป **IMG_0608** (สระ + สไลเดอร์สีส้มหน้าตึกวิลล่าขาว วิวทะเลชัด) แทนที่ในการ์ด Villa 1
- แปลง `IMG_0608.HEIC` → `public/images/img0608.webp` (4032×3024 → กว้าง 1600, quality 78) ด้วยสคริปต์ใหม่ `scripts/convert-one.mjs` (แปลงรายไฟล์ ไม่ต้องรัน convert ทั้งชุด)
- อัปเดต `lib/business.ts` → `villaImages[0]` (รูปเดิม img6708 ยังใช้อยู่ในแกลเลอรี ไม่หายไปไหน)
- Build ผ่าน (static ยืนยัน img0608 ใน HTML แล้ว) → commit `ec0cbd5` push main → Vercel auto-deploy

### [2026-11-08] 🔥 Redesign ใหญ่: 12-section Minimal Luxury + SEO suite ครบชุด
- **ธีมใหม่:** Minimal Luxury / Modern Mediterranean — Clean White / Warm Beige `#e8dfcf` / Sand `#f6f2ea` / Dark Charcoal `#26292e` (token ใน `app/globals.css` @theme)
- **โครงหน้าใหม่ 12 sections** (`app/page.tsx`): Hero (H1 เดียว "พูลวิลล่าเทพา ติดทะเล สงขลา – PUYA Beach Villa") → About → Villa 1&2 → Bedrooms 3 ห้อง → Pool & Water Slide → Facilities → Pricing & Booking (ราคาจริง 6,990/7,990) → Gallery 16 รูป → Reviews (ลิงก์รีวิวจริง Google Maps + FB ไม่แต่งรีวิว) → Location & Maps (iframe + ปุ่มเปิดแผนที่) → FAQ `<details>` → Final CTA
- **Components ใหม่:** `SiteHeader` (fixed + nav), `StickyBookBar` (mobile ล่างจอ: LINE + โทร), `SiteFooter`, `BookingCta` (ปุ่มจอง LINE/โทร ใช้ซ้ำใน 5 sections), `SectionHeading`
- **SEO suite:** metadata ใหม่ (title/description ใส่ keyword หลักครบ 4 ชุด), canonical, OG 1200×630, Twitter card, `app/sitemap.ts` + `app/robots.ts` (200 จริง), JSON-LD **LodgingBusiness** (ที่อยู่จริง 238 หมู่ 7 / พิกัด 6.8772047,100.9557731 / sameAs) + **FAQPage** (ใช้ `FAQ_ITEMS` ตรงกับ FAQ ที่แสดงบนหน้า)
- **`lib/business.ts`** = แหล่งข้อมูลเดียว (ที่อยู่, โทร, LINE ~puyabeach, FB/TikTok, Maps `GgQNT7SHbMB6YrKZA`, ราคา, ของฟรี, ห้องนอน, สิ่งอำนวยความสะดวก 8 ชุด, แกลเลอรี, FAQ)
- ใช้รูปชุดใหม่ img6xxx (ห้องนอนติดสระ img6811, ห้องวิวทะเล img6810, โต๊ะพูลวิวทะเล img6708, ลาน BBQ ริมทะเล img6757, ห้องอาบน้ำกลางแจ้ง img6742) — ทุกภาพเป็นภาพจริงจากเจ้าของ
- **QA:** `npm run build` ผ่าน (static, First Load JS ~108 kB) · ทุกข้อความสำคัญยืนยันใน HTML ที่ serve จริง (H1, ~puyabeach, 092-861-3745, 6,990/7,990, JSON-LD สองชุด) · Browser ทดสอบ: ไม่มี console error · **Lighthouse: Accessibility 100 / Best Practices 100 / SEO 83** (SEO ติดแค่ "ไม่มี meta description" ซึ่งเป็น **false alarm ของ dev mode** — ยืนยัน HTML จริงมี meta description สองรอบ)
- **แก้ contrast ตาม Lighthouse:** eyebrow `text-stone-500`→`text-stone-600`, ปุ่ม LINE `#06C755`→เขียวเข้ม **`#0A5C33`** (เขียว LINE สด+ตัวอักษรขาวผ่าน contrast ไม่ได้), ครบทุกจุดแล้ว
- **ลิงก์ Maps เปลี่ยน** `QHRFVZVc4vvrps6d7` → `GgQNT7SHbMB6YrKZA` (ชี้ place เดียวกัน แต่ใช้ลิงก์หลักตาม Master Task)
- ⚠️ เกร็ดเทคนิค: **ห้ามรัน `npm run build` ขณะ `npm run dev` เปิดอยู่** — cache `.next` พัง ("Cannot find module './770.js'"), วิธีแก้ = kill โปรเซส port 3000 → ลบ `.next` → restart
- commit `ee41dfd` push สู่ main → Vercel auto-deploy
- **ต่อไป:** ลงทะเบียน Google Search Console + Bing · custom domain · ข้อมูลเช็คอิน/เงื่อนไขมัดจำ (FAQ + fine print) · รีวิว Maps เพิ่ม

### [2026-11-08] ใส่ข้อมูลจริงครบรอบ: เบอร์โทร + รายละเอียดวิลล่า 3 ห้องนอน
- เพิ่มปุ่มโทร **092-861-3745** (tel:+66928613745) ในหน้าติดต่อ + ลิงก์เปิด Google Maps
- หน้า **ที่พัก** แทนข้อความ generic ด้วยข้อมูลจริงจากเจ้าของ:
  - หัวเรื่อง: 3 ห้องนอน 3 ห้องน้ำ รับ 12 คน/หลัง (ทั้ง hero, meta description, OG)
  - การ์ด 3 ห้อง: ห้อง 1–3 เตียง 5 ฟุต 2 เตียง (ห้อง 1 ติดสระ / ห้อง 3 ห้องน้ำในตัว ชั้น 2 วิวทะเล)
  - กล่อง "ฟรีทุกการเข้าพัก": Wi-Fi, น้ำแข็ง 40 ล., น้ำดื่ม 1 โหล, กาแฟ 12 ซอง, ถ่าน 2 กก.
  - กล่อง "ภายในและอุปกรณ์ครบ": ครัวแยกชุดพุทธ/มุสลิม, ห้องปาร์ตี้+TV 55", BBQ, โต๊ะพูล 7 ฟุต, สระ 3×6 ม.+ห่วงยาง, แอร์เว้นครัว, เครื่องครัวครบ, ครกตำ
- อัปเดต hero (12 คนต่อหลัง) + สระว่ายน้ำ (ขนาด 3×6 ม.)
- อัปเดต `agent.md`: ข้อมูลที่ได้แล้ว/ที่ยังขาด (เหลือราคา)
- ⚠️ ยังไม่ได้ใส่ **ราคา** — รอจากเจ้าของ

### [2026-11-08] Deploy ขึ้น Vercel สำเร็จ + แก้แผนที่ใช้ตำแหน่งจริง + proofread ข้อความไทย
- **เว็บขึ้นออนไลน์แล้ว:** https://puya-web-three.vercel.app (เจ้าของสมัคร Vercel + import repo สำเร็จ, auto-deploy จาก GitHub)
- หมายเหตุ: subdomain `puya-web.vercel.app` ถูกโปรเจกต์อื่นยึดก่อน จึงได้ชื่อ `puya-web-three`
- อัปเดต `metadataBase` ใน `app/layout.tsx` เป็นโดเมนจริง (ให้ OG image ตอนแชร์ทำงานถูก)
- **แผนที่หน้าติดต่อ** เปลี่ยนจากพิกัดระดับอำเภอ → ตำแหน่งจริงของที่พัก (Google Maps place "PUYA Beach Villa พูย่า บีช วิลล่า" @ 6.8772047, 100.9557731 — resolve จากลิงก์ maps.app.goo.gl ที่เจ้าของให้)
- Proofread ข้อความไทยใน `page.tsx` แล้วแก้คำผิด/แปลก ๆ หลายจุด: "ของห้องพักทั้ง 2 หลัง"→"ห้องพักทั้ง 2 หลัง", "ขอโทรทัศน์ ที่พักถันสะดวก"→"มีโทรทัศน์ พักผ่อนได้เต็มที่", "คุ้นเคุ้น"→"สนุก", "ชายหาดซิชชันกรรมาร"→"ชายหาดเงียบสงบ", "มองขึ้นน้ำทะเล"→"มองเห็นน้ำทะเล", "ดอกลีลาวัด"→"ดอกลีลาวดี", "ดูภาพจริง ของหลังโครง"→"ดูภาพจริงของที่พัก", "ทีมต้องการข้อมูลด้วยเยี่ยม"→"สอบถามและจองได้เร็วที่สุด", ปรับ alt รูปแกลเลอรีเป็นข้อความสื่อความหมาย
- Build ผ่าน → push → Vercel deploy อัตโนมัติ

### [2026-11-08] แก้ลิงก์ Line ให้ทำงานจริง
- ปัญหา: กดปุ่ม Line ในเว็บแล้วแอป Line ขึ้น "ข้อผิดพลาด — ไม่สามารถเปิดเพื่อนได้"
- สาเหตุ: `puyabeach` เป็น **Line ID แบบบัญชีบุคคล** ต้องใช้รูปแบบ `line.me/R/ti/p/~puyabeach` (รูปแบบ `@puyabeach` ใช้กับ Official Account เท่านั้น)
- ผมทดลอง fetch ลิงก์ `~puyabeach` แล้วจริงสำเร็จ (แสดง QR เพิ่มเพื่อน)
- แก้: `app/page.tsx` (ปุ่ม Line + ข้อความหน้าติดต่อ) และ `agent.md` (บันทึกรูปแบบลิงก์ถูกต้อง)
- ⚠️ ให้เจ้าของทดสอบกดปุ่ม Line อีกครั้งบนมือถือยืนยันว่าเปิดแอป Line ได้จริง

### [2026-11-08] สร้างหน้าเว็บเสร็จ (one-page) + แปลงรูปครบ
- ติดตั้ง Next.js 15.5 + Tailwind v4 (ไม่ใช้ create-next-app เพราะโฟลเดอร์มี `images/` อยู่), ผล build: First Load JS 108 kB (เบามาก)
- สคริปต์ `scripts/convert-images.mjs` (sharp + heic-convert) แปลงรูป **38/38 รูป** HEIC/JPG → `public/images/*.webp` (กว้าง ≤1600px, quality 78)
- ตัดหน้าเว็บ `app/page.tsx` ครบ 4 ส่วน + nav sticky + footer:
  1. **Hero** — รูป img1928 (ลานสระ+สไลเดอร์เต็มหน้าจอ) + ปุ่ม Facebook/TikTok/Line
  2. **ที่พัก** — พูลวิลล่า 1/2 (ตกแต่งเหมือนกัน): รูปห้องนอน img1948, ห้องนั่งเล่น img1866, มุมพัก img1870 + bullet จุดเด่นในบ้าน
  3. **สระว่ายน้ำ** — สไลเดอร์น้ำ (img1897) + จุดเด่น 4 ข้อ
  4. **แกลเลอรี** — 12 รูป (ป้ายไม้, ป้าย PUya, ห้อง, สระ, ป้ายไฟกลางคืน img1319 ฯลฯ)
  5. **ติดต่อเรา** — ปุ่มโซเชียล 3 ช่องทาง + Google Maps ระดับ อ.เทพา (รอพิกัดแม่นจากเจ้าของ)
- ใส่ Open Graph (image = img1928) ให้แชร์บน Facebook/Line สวย + metadataBase ชั่วคราว = https://puya-web.vercel.app (แก้ตอนมีโดเมนจริง)
- Font ไทย: Prompt (next/font) รัน dev server:
- รัน `npm run dev` สำเร็จ → preview ได้ที่ **http://localhost:3000**
- commit สำเร็จและ push ขึ้น `comveesa/puya-web` (รวมรูป webp 38 ไฟล์)
- **ขั้นถัดไป:** รอฟีดแบ็กเจ้าของ → responsive test → Vercel deploy

### [2026-11-08 (เช้า)] เริ่มโปรเจกต์ + จัดระเบียบทุกอย่าง
- สร้าง `agent.md` (คู่มือ SDLC ทั้งหมด) และ `last-process.md` (ไฟล์นี้)
- สร้าง `README.md`, `.gitignore` (ยกเว้น `images/` ต้นฉบับ)
- สร้าง repo GitHub `comveesa/puya-web` (public) + push จสอง commit แรก
- เครื่องมือ: git 2.43, Node v22.18, npm 10.9, gh CLI 2.96 (ล็อกอิน `comveesa` แล้ว)

### ข้อมูลอ้างอิงล่าสุดของโปรเจกต์
- เว็บ one-page ภาษาไทย: Hero → ที่พัก → สระว่ายน้ำ → แกลเลอรี → ติดต่อเรา
- พูลวิลล่า 1 / พูลวิลล่า 2 — ตกแต่งและขนาดเหมือนกัน (วิลล่าจึงนำเสนอรวมหน้าเดียว)
- ป้ายเข้าโครงที่ถูกต้อง: **จอดรถ / พูลวิลล่า 1 / พูลวิลล่า 2** (ใช้รูป img3493)
- เชื่อมโซเชียล: Facebook · TikTok (@puya.beach.villa) · Line (@puyabeach)
- Deploy เป้าหมาย: Vercel (เชื่อม GitHub `comveesa` หลังเจ้าของสมัคร/ยืนยัน)

### รอข้อมูลจากเจ้าของ
- เบอร์โทรศัพท์ติดต่อ (ยังไม่ได้ใส่ในเว็บ)
- พิกัด/ลิงก์ Google Maps แม่นยำ (ตอนนี้ใช้แผนที่ชี้ อ.เทพา คร่าว ๆ)
- รายละเอียดพัก: จำนวนห้องนอน/เตียงต่อหลัง/จำนวนคนสูงสุด/ราคา (ตอนนี้ใช้ข้อความ generic ตามรูป)


---

## อัปเดต 2026-12-14 — Modern Tropical Minimalist Redesign, SEO Blog & Phase 1 Remediation
- โครงสร้างโค้ดปัจจุบันย้ายมาอยู่ที่ `src/app/`, `src/components/`, `src/data/` (`site.ts`, `blog.ts`) บน Next.js 15 + Tailwind CSS v4 (static export → `out/` ขึ้น Cloudflare Pages)
- โทนสีหลัก: Modern Tropical Minimalist — Warm White (`#FCFBF8`), Light Sand (`#F4EFE6`), Deep Ocean Blue (`#0D3B59`), Sun Gold (`#C89B54`), LINE (`#07853E`)
- เพิ่มส่วน Blog SEO (`/blog` และ 4 บทความ `/blog/[slug]`) พร้อม Image Sitemap (`sitemap.ts`), `WebPage` (`primaryImageOfPage`), `LodgingBusiness`, `FAQPage`, `BlogPosting`, `BreadcrumbList` JSON-LD
- Phase 1 Remediation (2026-12-14):
  - ยืนยันข้อมูลจริงกับเจ้าของ: 2 หลังติดกันห่าง ~3 เมตร (เพิ่มภาพมุมสูงและภาพหน้าบ้านคู่), คงคำว่า `Wi-Fi` / `ตู้เย็น`, ลบตัวเลขงบที่ไม่มีแหล่งอ้างอิง, แก้ป้าย `รีวิวจริงจากผู้เข้าพัก`, แก้วันที่บทความเป็น `2026-12-04`, ระบุเรทคืนก่อนวันหยุดนักขัตฤกษ์ ฿7,990
  - กู้คืน `agent.md`, `last-process.md`, `docs/`, `scripts/convert-images.mjs`
  - แก้ปุ่มเปิด LINE ใน `BookingPlanner.tsx` เป็น `<a href>` ตรงเพื่อไม่ให้ถูกบล็อกบน iPhone Safari + ปุ่มคัดลอกแยก
  - สร้างรูปย่อ `480w`/`960w` ใน `public/images/thumbs/` และใช้ `srcSet` ใน `GalleryLightbox.tsx` (ลดขนาดแกลลอรี่ลง ~88% บนมือถือ)
  - เพิ่มหน้า `404` (`src/app/not-found.tsx`), ทางลัดดูรูปจาก Hero, ลดน้ำหนักฟอนต์ `Noto Sans Thai` เหลือ 3 น้ำหนัก, และเพิ่ม `:focus-visible`
