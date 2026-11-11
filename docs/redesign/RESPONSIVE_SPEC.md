# PUYA Beach Villa — Responsive Spec

> ทดสอบได้จริงใน `design-preview/variant-*.html` — ย่อ/ขยายหน้าต่างหรือเปิด DevTools device mode

---

## Breakpoints

| ชื่อ | ความกว้าง | พฤติกรรมหลัก |
|---|---|---|
| Mobile | ≤767px | 1 คอลัมน์ทุก grid, sticky bar แสดง, hamburger, H1 36px |
| Tablet | 768–1023px | grid 2 คอลัมน์, H1 48px, ยังใช้ hamburger (จอ <lg) |
| Desktop | ≥1024px | เมนูแนวนอน, grid เต็ม (4 col), H1 60px |
| Wide | ≥1440px | container จำกัด 1152px — whitespace ขยายทั้งสองข้าง |

## 1440px (Desktop) — จุดตรวจ

- Heading ไม่ wrap ผิดจุด: H1 = 1 บรรทัดไทย + 1 บรรทัด EN ย่อ; H2 ทุก section ≤ 2 บรรทัด
- ภาพ: hero 100vw, การ์ดวิลล่า ~560px กว้าง, gallery 4 col (auto-rows 150px)
- Highlight strip: สถิติ 4 ช่องเรียงแนวนอน คั่นเส้น gold
- BookingPlanner: ฟอร์มซ้าย 55% / สรุปยอดขวา 45%
- Navigation: ลิงก์ 6 + ปุ่มจอง อยู่แถวเดียว ไม่ชน

## 768px (Tablet) — จุดตรวจ

- Villa cards / Bedrooms / Experiences: 2 คอลัมน์
- Pricing: 2 การ์ดซ้อนแนวตั้ง? — **ไม่** คงซ้าย-ขวาชนกันจนถึง 640px
- Seaview feature: สูง 70vh, ข้อความกลางล่าง
- Sticky bar ยังซ่อน (≥768) — CTA พึ่งปุ่มในหน้า (จุดเสี่ยงที่ตรวจ: ต้องมี CTA ใน hero + seaview + pricing + planner ครบ)

## 390px (Mobile) — จุดตรวจพิเศษ

| หัวข้อ | ข้อกำหนด |
|---|---|
| Heading wrapping | H1 ไทยต้องไม่ตัดสระบน/ล่าง (line-height ≥ 1.35); คำ "พูลวิลล่าเทพา" ไม่แบ่งกลางคำ |
| ภาพ | hero 100svh, การ์ด aspect 4:3, gallery 2 คอลัมน์ (แถวใหญ่ 240px / เล็ก 120px) |
| Touch targets | ปุ่มทุกชนิด ≥44px สูง (stepper +/−, hamburger, X ปิด lightbox, pills) |
| Navigation | hamburger ขวาบน 44px; panel ลิงก์ 44px สูง ช่องไฟ 4px |
| Booking button visibility | sticky bar ติดล่างเสมอ (LINE | โทร) + safe-area iOS; เนื้อหาท้ายหน้าชดเชย padding 64px |
| Sticky bar | ไม่บัง textarea fallback ของ BookingPlanner (ปุ่มหลักห่างขอบล่าง ≥ 72px) |
| Gallery interactions | swipe ซ้าย-ขวา lightbox (dx>48px), ปุ่ม X/ลูกศร 44px ทุกปุ่ม, ปิดด้วยแตะพื้นนอกภาพ |
| BookingPlanner | pills wrap ได้ 3 แถว, date input สูง 48px, แผงสรุปยอดซ้อนใต้ฟอร์ม |
| ฟอนต์ | body 16px, fine print 13px, ราคา Playfair 40px |

## เงื่อนไขพิเศษ

- `100svh` hero (กันแถบ address bar iOS/Android กระโดด)
- `scroll-padding-top: 68px` กัน header fixed บัง anchor
- `prefers-reduced-motion`: ปิด reveal/parallax/hover-zoom ทั้งหมด
- ทดสอบทั้ง Safari iOS (backdrop-blur, 100svh, safe-area) และ Chrome Android
- ปิด JS = เนื้อหาทุก section + gallery 16 รูปมองเห็นครบ (no-JS safe ตามหลักเดิม)
