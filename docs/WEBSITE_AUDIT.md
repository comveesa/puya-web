# PUYA Beach Villa — Website Audit Report

> วันที่ตรวจ: 2026-11-11 · ผู้ตรวจ: Senior Web Designer / UI-UX / Frontend Architect
> ขอบเขต: **ตรวจสอบอย่างเดียว — ไม่มีการแก้ไขโค้ดใด ๆ ในรอบนี้**
> เป้าหมายของรอบถัดไป: รีดีไซน์สู่ **Modern Tropical / Modern Minimal** — พรีเมียม อบอุ่น สะอาดตา เพิ่ม Conversion การจอง
>
> **อัปเดต 2026-12-01:** ย้าย hosting → **Cloudflare Pages** (static export) + โดเมนจริง **https://puyabeachvilla.com** — ปิด P0 ข้อ 2–3 และ P3 "custom domain" แล้ว (GSC Domain property verified, sitemap **Success**) · รายละเอียดใน `last-process.md`

---

## 1. Current Architecture

| รายการ | รายละเอียด |
|---|---|
| Framework | **Next.js 15 (App Router)** — static prerender, React 19, TypeScript 5 |
| Styling | **Tailwind CSS v4** (ผ่าน `@tailwindcss/postcss`, token ใน `@theme` ของ `app/globals.css`) |
| Fonts | `next/font` — **Prompt** (ไทย+ละติน, 300–700) เป็นฟอนต์หลัก + **Playfair Display** (400, `preload:false`) ใช้เฉพาะตัวเลข/วลีอังกฤษประดับ |
| Routing | **หน้าเดียว (one-page)** — `app/page.tsx` (541 บรรทัด, 12 sections) + `app/layout.tsx` (metadata) + `app/robots.ts` + `app/sitemap.ts` |
| Components | 8 ไฟล์ใน `components/` — client components เฉพาะที่จำเป็น: `SiteHeader`, `GalleryLightbox`, `BookingPlanner`, `ScrollReveal` · server: `BookingCta`, `SectionHeading`, `StickyBookBar`, `SiteFooter` |
| Data layer | `lib/business.ts` = **Single source of truth** (ข้อมูลธุรกิจ/ราคา/รูป/FAQ) · `lib/pricing.ts` = pure functions คิดราคาประมาณการ |
| Backend | **ไม่มี** — การจองจบที่ LINE (`~puyabeach` บัญชีบุคคล) / โทรศัพท์ (Flow A ตามที่เจ้าของเลือก) |
| Deploy | **Cloudflare Pages** — static export (`out/`) auto-deploy จาก `main` → https://puyabeachvilla.com (`www` → 301 ไป apex) |
| Dependencies | รันไทม์มีแค่ next/react/react-dom — **ไม่มีไลบรารีภายนอกเพิ่มเติม** (animation ทำด้วย IntersectionObserver + CSS เอง) |
| Tooling | `scripts/convert-images.mjs` (HEIC→WebP), `scripts/make-og.mjs` (og:image 1200×630) · sharp/heic-convert เป็น devDependency |
| เอกสารประกอบ | `agent.md` (คู่มือโปรเจกต์), `last-process.md` (สถานะล่าสุด), `docs/superpowers/` (spec + plan รอบ Premium Overhaul 2026-11-10) |

**ประเมินภาพรวมสถาปัตยกรรม: ดีมาก** — โครงสร้างเรียบง่าย แยก data/logic/UI ชัดเจน ไม่มี dependency หนัก ๆ พร้อมยกระดับต่อ โดยไม่ต้อง refactoring ใหญ่

---

## 2. Existing Page Structure (12 sections)

| # | Anchor | เนื้อหา | พื้นหลัง | สถานะ |
|---|---|---|---|---|
| 1 | `#home` | Hero เต็มจอ (100svh) + H1 + CTA + badges | มืด (ภาพจริง + overlay) | ✅ แข็งแรง |
| 2 | `#about` | เกี่ยวกับ + สถิติ 4 ช่อง (font-display) | สว่าง | ✅ |
| 3 | `#villas` | การ์ดวิลล่า 1 / วิลล่า 2 + ราคาเริ่มต้น | Sand | ✅ |
| 4 | `#bedrooms` | 3 ห้องนอน (รูปจริง + รายละเอียดเตียง) | สว่าง | ✅ |
| 5 | `#pool` | สระ + สไลเดอร์ (2 รูป) + CTA | มืด (charcoal) | ✅ |
| 6 | `#facilities` | การ์ด 8 อำนวยความสะดวก (ไอคอน emoji) + ของฟรี | Sand | ⚠️ ดูปลาดิบ |
| 7 | `#pricing` | ตารางราคา boutique (อา.-พฤ. 6,990 / ศ.-ส. 7,990) + มัดจำ | สว่าง | ✅ จุดเด่น |
| 8 | `#gallery` | Collage + หมวด 5 ปุ่ม + Lightbox (16 รูปจริง) | Sand | ✅ จุดเด่น |
| 9 | `#reviews` | ลิงก์รีวิวจริง Google Maps / Facebook (ไม่แต่งรีวิว) | สว่าง | ⚠️ โครงบาง |
| 10 | `#location` | ที่อยู่ + พิกัด + Google Maps embed (lazy) | Sand | ✅ |
| 11 | `#faq` | FAQ `<details>` 6 ข้อ (ตรงกับ FAQPage Schema) | สว่าง | ✅ |
| 12 | `#booking` | **BookingPlanner** — เลือกวิลล่า/วันที่/จำนวนคน → คิดราคา → คัดลอกข้อความ + เปิด LINE | มืด (ภาพจริง + overlay) | ✅ จุดขายหลัก |
| — | Sticky | `StickyBookBar` (มือถือ): LINE + โทร ติดล่างจอ | เขียว/charcoal | ✅ |
| — | Header/Footer | Hamburger มือถือ (<lg) · เมนู 6 ลิงก์ · footer ครบช่องทาง | ขาวโปร่ง/charcoal | ✅ |

---

## 3. UI/UX Problems

### 3.1 ปัญหาด้าน Visual Identity (สำคัญสุดของรอบนี้)
1. **พาเลตต์ขาด "Modern Tropical"** — ปัจจุบันมี Warm White/Sand/Beige/Charcoal/Ink ซึ่งเป็น editorial luxury แต่**ไม่มี Deep Teal และ Soft Gold** ตามทิศทางใหม่ ไซต์ยังไม่สื่อความเป็น "ริมทะเล" ด้วยสี ผู้ใช้ต้องอ่านข้อความเอง
2. **สีเขียวชนกันในระบบ** — ปุ่ม LINE ใช้ `#0A5C33` (เขียวเข้มเพื่อ AA contrast) ปรากฏ 6 จุดทั่วหน้า ปะทะกับ charcoal ที่เป็นสีปุ่มรอง ทำให้ hierarchy ของ CTA ไม่ชัดว่า "ปุ่มหลักของหน้านี้คืออะไร"
3. **ไอคอนเป็น emoji** (🏊🛝🎤🎱🍳🔥❄️🚗🎁✅📍📞💬🗺️) — แต่ละแพลตฟอร์มเรนเดอร์ไม่เหมือนกัน สีสันไม่อยู่ในพาเลตต์ ขัดกับความพรีเมียม
4. **ไม่มีโลโก้/brand mark** — โลโก้เป็นข้อความล้วน และ **ไม่มี favicon เลย** (ตรวจ HTML จริง: ไม่มี `<link rel="icon">` ทุกชนิด) แท็บเบราว์เซอร์และผลการค้นหาไม่มีสัญลักษณ์แบรนด์
5. **Typography ไทยขาดคู่ display** — ข้อความไทยทั้งหมดใช้ Prompt (ทั้ง heading และ body) ส่วน Playfair ใช้เฉพาะตัวเลข ทำให้หัวข้อไทยขนาดใหญ่ไม่มีบุคลิกเฉพาะตัว

### 3.2 ปัญหาด้าน Hierarchy และ Conversion
6. **จุดเด่น "ติดทะเล" มองไม่เห็นพอ** — ภาพวิวทะเลมีอยู่ในแกลลอรี่ แต่ section เองไม่มีจุดที่ "ขาย" ทัศนียภาพริมหาดแบบตรง ๆ (เช่นภาพ full-bleed พร้อมข้อความสั้น)
7. **การ์ดวิลล่า 1 กับ 2 ซ้ำซาก** — รูป/ข้อความ/ราคาเหมือนกันเกือบทั้งหมด (เหมือนจริงตามข้อมูลธุรกิจ) แต่นำเสนอแบบ 2 การ์ดเท่ากันทำให้ผู้ชมไม่เข้าใจว่า "จะเลือกอย่างไร / จองสองหลังได้ไหม" โดยไม่ต้องอ่านละเอียด
8. **Reviews section โครงบาง** — เป็นแค่ปุ่มลิงก์ 2 อัน ไม่มีภาพ/ตัวเลขช่วยสร้างความเชื่อมั่น (เช่นคะแนนจริงจาก Maps เมื่อเจ้าของยืนยันได้ — **ห้ามแต่ง**)
9. **ข้อมูลเช็คอิน/เช็คเอาท์ ไม่มีบนเว็บ** — FAQ ไม่มีเวลา check-in/out ผู้เสียภาษีการจองต้องถามทุกครั้ง (ต้อง**ถามเจ้าของก่อน** ห้ามเดา)
10. **BookingPlanner อยู่ล่างสุด (section 12)** — เครื่องมือ conversion ที่ดีที่สุดของไซต์ถูกซ่อนอยู่ท้ายหน้า ผู้ใช้ที่ตัดสินใจเร็วจะพลาด
11. **Stepper ผู้เข้าพักไม่ตรวจความจุ** — ปล่อยเพิ่มได้ถึง 24 คนโดยไม่ชี้ว่าหลังเดียวจุดได้ 12 (24 = ต้องจองสองหลัง)
12. **ไม่มี progress/hook กลางหน้า** — ระหว่าง section 5–9 ผู้ใช้เลื่อนผ่านเนื้อหายาวโดยไม่มี CTA ที่ระยะพอดี ๆ (มีแค่ sticky bar มือถือ / จอใหญ่ต้องกลับขึ้นเมนู)

### 3.3 สิ่งที่ทำได้ดีอยู่แล้ว (ห้ามทำให้เสีย)
- Hero, ตารางราคา boutique, แกลลอรี่ collage + lightbox (keyboard/swipe/preload), BookingPlanner flow A, hamburger menu ปิดครบทุกวิธี, ScrollReveal (no-JS safe + reduced-motion), ข้อมูลจาก `lib/business.ts` ที่เดียว

---

## 4. Mobile Usability Issues

| ปัญหา | รายละเอียด | ระดับ |
|---|---|---|
| Touch target เล็ก | ปุ่ม − / + ของ stepper สูง 36px (`h-9`) — Apple/Google แนะนำ ≥44px | 🔸 Minor |
| Sticky bar บังเนื้อหาท้ายหน้า | `main` ชดเชยด้วย `pb-16` แต่ช่องข้อความจองใน BookingPlanner (textarea fallback) อาจโดนบังบางกรณี | 🔸 Minor |
| date input มือถือ | เลือกวันย้อนหลังได้ (ไม่มี `min = วันนี้` ในช่องเช็คอิน) — ทำให้ฟอร์มยอมรับ input ไร้ความหมาย | 🔸 Minor |
| Gallery thumbnail เล็ก | มือถือ fixed height 120px/ช่อง — แต่เปิดใหญ่ใน lightbox ได้ ผ่าน | 🔹 ยอมรับได้ |
| Hamburger, sticky bar, lightbox swipe, scroll-padding | ทำงานถูกต้องครบ (ตาม log QA รอบก่อน) | ✅ |

> หมายเหตุ: รอบ Premium Overhaul วัด Lighthouse **Accessibility 100 / Best Practices 100 / SEO 100** แล้ว — ปัญหา mobile ที่เหลือเป็นเรื่อง polish ไม่ใช่ blocker

---

## 5. SEO Issues

### 🔴 ควรแก้เร็ว
1. **ไม่มี favicon / apple-touch-icon / theme-color / web manifest** — ไฟล์ HTML จริงไม่มี `<link rel="icon">` ทั้งหมด กระทบแบรนด์บน SERP, แท็บเบราว์เซอร์, หน้าจอมือถือ, และ Lighthouse Best Practices ในอนาคต
2. **`app/robots.ts` + `app/sitemap.ts` hardcode โดเมน** `https://puya-web-three.vercel.app` ขัดกับ `layout.tsx` ที่อ่านจาก `NEXT_PUBLIC_SITE_URL` — เมื่อขึ้น custom domain วันหนึ่ง sitemap/robots จะชี้ผิดที่ (bug รอเวลา) — ✅ **แก้แล้ว 2026-12-01** (อ่าน env + fallback โดเมนจริง)
3. **ยังอยู่บน subdomain `vercel.app`** — ไม่มี custom domain (จดไว้ในแผน Phase 6 แล้ว) มีผลต่อความน่าเชื่อถือและ authority ระยะยาว — ✅ **แก้แล้ว 2026-12-01** (`puyabeachvilla.com` + GSC verified)

### 🟡 ควรปรับ
4. **JSON-LD LodgingBusiness ยังเติมได้อีกจากข้อมูลจริงที่มี** — เช่น `checkinTime/checkoutTime` (ต้องถามเจ้าของ), ราคาจริงผ่าน `makesOffer`/`Offer` (6,990/7,990 เป็นข้อมูลจริงแล้ว), `numberOfRooms`
5. **Title ยาว ~75 ตัวอักษร** — เสี่ยงถูกตัดบนบาง SERP แต่ภาษาไทยเรนเดอร์แคบกว่า ถือว่ายอมรับได้ หากแก้ให้ระวังไม่เสียคีย์เวิร์ดหลัก
6. **ยังไม่ได้ลงทะเบียน Google Search Console / Bing / Analytics** — เป็นแผน Phase 6 ที่รออยู่แล้ว (งาน off-site ฝั่งเจ้าของ)

### ✅ ที่ทำถูกต้องอยู่แล้ว (ห้ามเสีย)
- H1 เดียว + title/description ใส่คีย์เวิร์ดครบ · canonical · OG/Twitter การ์ด (og:image 1200×630 JPEG จริง) · JSON-LD 2 ชุด (LodgingBusiness + FAQPage ตรงกับ FAQ บนหน้า) · `lang="th"` · alt text ดีทุกรูป · sitemap.xml + robots.txt · **ไม่แต่งรีวิว/คะแนน** (ถูกต้องตามกติกาเจ้าของ)

---

## 6. Performance Issues

| หัวข้อ | สถานะ | รายละเอียด |
|---|---|---|
| First Load JS | ✅ 117 kB | ต่ำกว่าเป้า ~120 kB — ดีต่อ baseline Next.js |
| Lighthouse Perf | 🟡 ~90–91 | วัดจริงรอบก่อน — LCP ช้าขึ้น +0.4–0.6s จาก Playfair ที่โหลดช้ากว่า fold (เอกสารรับทราบแล้ว) |
| Hero image | 🟡 | ต้นฉบับ 266 KB (serve ผ่าน optimizer แล้ว) แต่ `sizes="100vw"` ทำให้จอใหญ่ดึงเวอร์ชัน 1920px |
| รูปแฟลต | 🟡 | `next.config.mjs` รองรับแค่ `image/webp` — **ยังไม่เปิด AVIF** (หลายรูปจะเล็กลง 20–35%) |
| ฟอนต์ Prompt 5 น้ำหนัก | 🔹 | ทุกน้ำหนักถูกใช้จริง (300/500/600/700/400) — หักลบแล้วโอเค แต่เป็นตัวแปรหลักของ LCP |
| รูปไม่ถูกใช้ 19 ไฟล์ | 🔹 | ใน `public/images` มี ~19 webp (~3 MB) ที่ไม่ถูกอ้างอิงใน `business.ts` — ไม่กระทบหน้าเว็บ แค่ขนาด repo |
| Maps iframe | ✅ | `loading="lazy"` แล้ว |
| สคริปต์บุคคลที่สาม | ✅ | ไม่มี — สะอาด |

---

## 7. Recommended New Homepage Structure

> หลักการ: **คงข้อมูลธุรกิจ/SEO/ฟังก์ชันเดิมทั้งหมด** — จัดลำดับใหม่ให้ "ติดทะเล" และ "จองง่าย" ขึ้นหน้า โดยไหลตามเรื่องราว Modern Tropical

| ลำดับ | Section | เปลี่ยนอะไร |
|---|---|---|
| 1 | **Hero** (H1 เดิม) | ปรับ overlay เป็น gradient เทา-เขียวทะเลลึก + ขีด eyebrow สี Soft Gold + CTA ลำดับชัด (จองผ่าน LINE = primary) |
| 2 | **Highlight Strip** | แถบสถิติ 4 ช่อง (2 หลัง · 12 คน · สระ 3×6 + สไลเดอร์ · ติดทะเล) คั่นด้วยเส้นทอง — ดึงจากข้อมูลจริงเดิม |
| 3 | **Seaview Feature** (ใหม่) | ภาพ full-bleed วิวทะเลจริง + ข้อความสั้น 1 ประโยค — ใช้รูปที่มีอยู่แล้ว (img6757 / img0617) |
| 4 | About | คงโครงเดิม จัด collage 2 ภาพ + สตอรีสั้น |
| 5 | **Villas** | จัดใหม่เป็น "หลังเดียว / ทั้งสองหลัง" — ชี้ให้เห็นตัวเลือกการจอง 12 หรือ 24 คน พร้อม spec chips |
| 6 | Signature Experiences | รวม Pool+Slide, Karaoke, Pool Table, Kitchen, BBQ เป็นการ์ดไอคอน SVG ชุดเดียว (แทน emoji) |
| 7 | Bedrooms | คงโครง 3 ห้อง |
| 8 | Gallery | คง collage + หมวด + lightbox (จุดเด่นเดิม) |
| 9 | Pricing | คงตาราง boutique + มัดจำ + ของฟรี |
| 10 | **BookingPlanner** | **ยกขึ้นมากลางหน้าได้ (ซ้ำอีกจุด)** + คงที่ `#booking` ท้ายหน้า — ใส่ CTA hook ระหว่างทาง |
| 11 | Location & Map | คงเดิม |
| 12 | Reviews | เสริมบล็อก "รีวิวจริงอยู่ที่นี่" + ลิงก์ Maps/FB (ยังไม่แต่งคะแนน) |
| 13 | FAQ | คงเดิม (คู่กับ FAQPage Schema) |
| 14 | Final CTA + Footer | คง StickyBookBar + footer ครบช่องทาง + เพิ่ม favicon/theme-color |

---

## 8. Proposed Design System (Modern Tropical / Modern Minimal)

### 8.1 สี (Color Tokens)

| Token | ค่าที่เสนอ | บทบาท |
|---|---|---|
| Warm White | `#FDFBF7` | พื้นหลัก (แทนขาวบริสุทธิ์ ให้อบอุ่นขึ้น) |
| Sand Beige | `#F1E8D8` / `#E8DFCF` (เดิม) | พื้นสลับ / การ์ด |
| **Deep Teal** | `#0F4C4C` | **สีแบรนด์หลักใหม่** — หัวข้อ, ไอคอน, primary CTA |
| Charcoal | `#26292E` (เดิม) | ข้อความ / พื้นมืด |
| **Soft Gold** | `#C7A252` | เส้น eyebrow, ตัวเลขเน้น, รายละเอียดประดับ — ใช้น้อยแต่ชัด |
| LINE Green | `#0A5C33` (เดิม) | เก็บไว้เฉพาะปุ่มที่ "ต่อเนื่องสู่ LINE" เพื่อ recognition — หรือเปลี่ยนเป็น Deep Teal (ต้องตัดสินใจ ดู 8.4) |

### 8.2 Typography

| บทบาท | ฟอนต์ | หมายเหตุ |
|---|---|---|
| Headings (EN/ตัวเลข) | **Playfair Display** (คงเดิม, พิจารณาเพิ่ม 600 กลับมาถ้า LCP ยอมรับได้) | ตัวเลขราคา/สถิติ ให้บุคลิก boutique |
| ข้อความไทยทั้งหมด | **Noto Sans Thai** (ตาม brief) หรือ **คง Prompt** | ⚠️ **จุดตัดสินใจของเจ้าของ** — brief ระบุ "เช่น Noto Sans Thai" (แปลว่าเสนอแนะ ไม่บังคับ) สลับฟอนต์ไทย = เปลี่ยนหน้าตาไซต์ทั้งหมด แนะนำทำ mockup เทียบสองฟอนต์ก่อนตัดสิน |
| Scale ที่เสนอ | H1 48–64 / H2 36–44 / Body 16–18 / Eyebrow 12–13 tracking กว้าง | Mobile-first: H1 มือถือ 34–40 |

### 8.3 Components & Motion
- การ์ด: พื้น Warm White + hairline `border-beige` + `rounded-2xl` (คง pattern เดิม)
- ปุ่ม: primary = Deep Teal (ขาวบนเทาเขียว contrast ผ่าน AA), secondary = outline charcoal, LINE ปุ่มต่อเนื่อง = สี LINE เดิม
- ไอคอน: **SVG ชุดเดียว stroke-based** (สี teal/gold) แทน emoji ทุกจุด
- Motion: คง ScrollReveal เดิม + เพิ่ม subtle parallax hero (เคารพ `prefers-reduced-motion`, no-JS safe ตามหลักเดิม)
- ภาพ: ใช้**รูปจริงของที่พักทั้งหมด** (ไม่มีสต็อก) — ปรับด้วย overlay โทน teal เท่านั้น

### 8.4 สิ่งที่ต้องตัดสินใจก่อนเริ่มโค้ด
1. ฟอนต์ไทย: Noto Sans Thai vs คง Prompt (แนะนำ mockup เทียบ)
2. สีปุ่มจองหลัก: Deep Teal vs คง LINE green `#0A5C33` (แนะนำ: CTA หลักเป็น Deep Teal, ปุ่มที่เปิด LINE จริงคงเขียวเพื่อ recognition)
3. คง hero เดิมไว้หรือปรับบ้าง (รอบก่อนตกลง "ไม่แตะ hero" — รอบนี้ทิศทางใหม่ อาจยืนยันใหม่)

---

## 9. Prioritized Implementation Roadmap

### P0 — Quick Wins (ความเสี่ยงต่ำ, คุณค่าสูง, ~ครึ่งวัน)
- [ ] เพิ่ม `app/icon.svg` + `app/apple-icon.png` + `theme-color` + manifest (แก้จุด SEO สำคัญสุด)
- [x] แก้ `robots.ts`/`sitemap.ts` อ่านโดเมนจาก `NEXT_PUBLIC_SITE_URL` เช่นเดียวกับ layout
- [ ] เปิด AVIF: `formats: ["image/webp", "image/avif"]`
- [ ] Touch target ≥44px (stepper), `min` วันเช็คอิน = วันนี้, ปรับ padding ท้าย section booking
- [ ] Dynamic import `BookingPlanner` (ลด First Load JS ของ route หลัก)

### P1 — Design System ใหม่ (หัวใจของรีดีไซน์, ~1–2 วัน)
- [ ] ตัดสินใจฟอนต์ไทย (mockup เทียบ Noto Sans Thai / Prompt) + สีปุ่มหลัก (8.4)
- [ ] เพิ่ม tokens: Deep Teal + Soft Gold + Warm White ใน `@theme`
- [ ] ผูกสีใหม่ทั้งไซต์: hero overlay, eyebrow เส้นทอง, การ์ด, footer, sticky bar
- [ ] เปลี่ยน emoji → SVG icon set ชุดเดียว
- [ ] ปรับระบบปุ่ม: primary/secondary/LINE ตาม 8.3

### P2 — Page Restructure (ตามข้อ 7, ~2 วัน)
- [ ] Hero ยกระดับ (ยืนยันขอบเขต "แตะ/ไม่แตะ" ก่อน)
- [ ] Highlight Strip + Seaview Feature section
- [ ] จัดวิลล่าใหม่ (แนวคิด "หลังเดียว / ทั้งสองหลัง")
- [ ] Signature Experiences แทน Facilities เดิม
- [ ] เพิ่ม BookingPlanner จุดกลางหน้า + Reviews ให้เต็มขึ้น
- [ ] QA ทุกจุดเดิม: Lighthouse, static HTML checklist (H1/เบอร์/ราคา/JSON-LD/รูป 16), มือถือ 390px

### P3 — Growth & Content (ต่อเนื่อง)
- [x] Custom domain + อัปเดต canonical/sitemap/OG ผ่าน env (หลังแก้ P0 ข้อ 2) — `puyabeachvilla.com` 2026-12-01
- [ ] Google Search Console + Bing + Analytics
- [ ] เก็บข้อมูลจากเจ้าของเพิ่ม: เวลาเช็คอิน/เอาท์, เงื่อนไขจอง (แล้วเติม FAQ + JSON-LD `checkinTime` ฯลฯ)
- [ ] รีวิวจริงบน Maps เพิ่ม → อัปเดตโซน Reviews (ห้ามแต่ง)
- [ ] พิจารณาหน้าย่อยเพิ่ม (เช่น `/villa-1`, `/gallery`) สำหรับ SEO long-tail

### ข้อจำกัดที่ต้องเคารพทุกขั้นตอน
- `lib/business.ts` คือแหล่งข้อมูลเดียว · ห้ามแต่งรีวิว/ฟีเจอร์/ภาพที่ไม่มีจริง · ราคา 6,990/7,990 + มัดจำ 3,000/หลัง ห้ามแก้ · LINE `~puyabeach` (บัญชีบุคคล prefill ไม่ได้) · ห้ามรัน build ขณะ dev server เปิด · ตรวจ static HTML กัน SEO หล่นทุกครั้ง

---

## 10. สรุปผู้บริหาร (Executive Summary)

**สิ่งที่ไซต์ปัจจุบันทำดีอยู่แล้ว:** สถาปัตยกรรมสะอาด (Next.js 15 + Tailwind 4, dependency น้อยมาก), SEO พื้นฐานครบและถูกหลัก (Lighthouse SEO 100), ระบบจอง Flow A ใช้งานได้จริง (BookingPlanner → LINE), แกลลอรี่/ตารางราคา/เมนูมือถือ/animation ทำตามหลักสากลดี

**ช่องว่างสำคัญ 4 กลุ่ม:**
1. **ตัวตนทางสายตา** — ยังไม่มี Deep Teal/Soft Gold และภาษา Modern Tropical ไม่มี favicon/โลโก้ ไอคอนใช้ emoji
2. **จุดตายของ conversion** — BookingPlanner อยู่ล่างสุด, จุดเด่น "ติดทะเล" ไม่โดด, วิลล่า 1/2 ซ้ำซากจนตัดสินใจไม่ได้
3. **SEO จุดเล็กที่กระทบใหญ่** — favicon หายทั้งชุด, robots/sitemap hardcode โดเมน, ยังไม่มี custom domain (**✅ ทั้งหมดแก้แล้ว 2026-12-01**)
4. **Performance** — 90–91 ยอมรับได้แต่เปิด AVIF และ dynamic import จะดีขึ้นอีกโดยแทบไม่เสียค่าใด

**คำแนะนำ:** เริ่ม P0 ทันที (เสี่ยงต่ำ ได้ผลแน่) → ตัดสินใจ 8.4 ผ่าน mockup → P1/P2 รีดีไซน์ตาม roadmap → P3 ต่อเนื่องหลังขึ้น custom domain

---

*จบรายงาน — รอการอนุมัติก่อนแตะโค้ดทุกไฟล์*
