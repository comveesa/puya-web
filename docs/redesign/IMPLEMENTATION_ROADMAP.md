# PUYA Beach Villa — Implementation Roadmap (หลังอนุมัติ design)

> หลักการ: ทำตามลำดับความเสี่ยงต่ำ→สูง · แต่ละ phase ทำงานบน `design/puya-modern-tropical` · commit ก้อนเล็กตามหน้างาน · push = deploy (จะ push เฉพาะเมื่อเจ้าของสั่ง)

---

## Phase 0 — Decisions (ต้องได้ก่อนเขียนโค้ดแรก)

| # | การตัดสิน | ตัวเลือก | เสนอแนะ |
|---|---|---|---|
| D1 | ฟอนต์ไทย | Prompt (A) / Noto Sans Thai (B) | **✅ ตัดสินแล้ว 2026-11-11: Noto Sans Thai (B)** — ดู FONT_COMPARISON.md |
| D2 | สีปุ่ม CTA หลัก | Deep Teal / LINE Green เดิม | **✅ ตัดสินแล้ว 2026-11-11: Deep Teal + ไอคอน LINE** (LINE Green คงที่ BookingPlanner/StickyBar) |
| D3 | Hero | ปรับ overlay+typography ใหม่ / คงเดิมทุกบรรทัด | **✅ ตัดสินแล้ว 2026-11-11: ปรับตามแบบที่เสนอ** (คงรูปจริงเดิม + H1 เดิม) |
| D4 | ข้อมูลเช็คอิน/เอาท์ | ให้เจ้าของระบุเพื่อเติม FAQ + JSON-LD | **✅ ได้ข้อมูลจริง 2026-11-11: เช็คอิน 14:00 · เช็คเอาท์ 11:00** |

## Phase 1 — Foundations (P0 จาก audit + tokens ใหม่)

- [ ] `app/icon.svg` + `app/apple-icon.png` + `theme-color` + manifest (แก้ favicon ทั้งชุด)
- [ ] `robots.ts`/`sitemap.ts` อ่าน `NEXT_PUBLIC_SITE_URL`
- [ ] AVIF: `formats: ["image/webp","image/avif"]`
- [ ] Tokens ใน `@theme`: warm-white, deep-teal, soft-gold (เก็บสีเดิมทั้งหมด)
- [ ] ฟอนต์ตาม D1 (next/font) + fallback stack
- [ ] Dynamic import BookingPlanner + touch targets 44px + `min` วันเช็คอิน

**QA gate:** build ผ่าน · Lighthouse ≥ เดิม · static HTML checklist ครบ

## Phase 2 — Components (ผิวใหม่ ไม่แตะ logic)

- [ ] SVG Icon component ชุด 12 ชิ้น (แทน emoji ทุกจุด)
- [ ] ระบบปุ่มตาม D2 (primary teal / LINE green / outline / ghost)
- [ ] SiteHeader + hamburger ผิวใหม่ (พฤติกรรมเดิมครบ)
- [ ] Footer + StickyBar ผิวใหม่
- [ ] GalleryLightbox: pill teal + caption gradient (logic เดิมทั้งหมด)

**QA gate:** ปิด JS เนื้อหาเห็นครบ · reduced-motion ผ่าน · contrast AA ทุกคู่ใหม่

## Phase 3 — Page Restructure (ตาม HOMEPAGE_WIREFRAME.md)

- [ ] Hero (ตาม D3): overlay gradient teal, eyebrow gold, CTA hierarchy, badges
- [ ] Highlight Strip (section ใหม่)
- [ ] Seaview Feature (img6757 full-bleed)
- [ ] About + collage 2 ภาพ
- [ ] Villas "หลังเดียว/ทั้งสองหลัง" + spec chips
- [ ] Signature Experiences (พื้น Deep Teal + icons)
- [ ] Bedrooms คงโครง + ผิวใหม่
- [ ] Pricing: แผงขวาเปลี่ยน charcoal → Deep Teal
- [ ] BookingPlanner ผิวใหม่ (logic `lib/pricing.ts` ไม่แตะ)
- [ ] Location / Reviews / FAQ / Final CTA ผิวใหม่
- [ ] เช็ค anchor ทุกตัวยังตรง, data-reveal ครบ, JSON-LD sync กับ FAQ

**QA gate (สุดท้าย):**
- `npm run build` (ปิด dev ก่อน!) · First Load JS ≤ 120 kB
- Lighthouse: A11y/BP/SEO 100, Perf ≥ 90
- Static HTML: H1 ×1, ราคา 6,990/7,990, มัดจำ 3,000, เบอร์ 092-861-3745, `~puyabeach`, JSON-LD ×2, gallery 16 รูป
- มือถือ 390px + tablet 768px + desktop 1440px ตาม RESPONSIVE_SPEC.md ทุกข้อ
- ฟอร์มจอง: case ธรรมดา/สุดสัปดาห์/คละวัน/สองหลัง (มัดจำ 6,000) ถูกต้องเหมือนเดิม
- og:image ยัง 1200×630 JPEG

## Phase 4 — Growth (ตาม audit P3, ทำหลังไซต์ใหม่ขึ้นแล้ว)

- [ ] Custom domain + env ที่เดียวจบ (หลัง Phase 1 แก้ robots/sitemap แล้ว)
- [ ] Google Search Console + Bing + Analytics
- [ ] เก็บข้อมูลเช็คอิน/เอาท์จากเจ้าของ → เติม FAQ + JSON-LD
- [ ] รีวิวจริงบน Maps เพิ่ม → อัปเดตโซน Reviews

## ข้อจำกัดที่ยึดทุก phase

- `lib/business.ts` = แหล่งข้อมูลเดียว · ห้ามแต่งรีวิว/ฟีเจอร์/รูปภายนอก
- ราคา/มัดจำ/เบอร์/LINE ห้ามแก้ค่า
- ห้ามเพิ่ม runtime dependency (animation = IntersectionObserver + CSS เท่านั้น)
- ห้ามรัน `npm run build` ขณะ dev เปิด
- อัปเดต `last-process.md` ทุกชิ้นงาน + commit ข้อความอังกฤษสั้น
