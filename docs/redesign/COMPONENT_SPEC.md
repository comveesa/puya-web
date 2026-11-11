# PUYA Beach Villa — Component Spec (Modern Tropical)

> ตัวอย่างจริงใน `design-preview/variant-*.html` — ทุก component ใช้ token จาก DESIGN_SYSTEM.md

---

## 1. Desktop Navigation (≥1024px)

- Fixed top, สูง 68px, พื้น warm-white โปร่ง 88% + blur, เส้นล่าง hairline
- ซ้าย: wordmark "PUYA **Beach Villa**" (Playfair สำหรับ PUYA / ไทย variant สำหรับส่วนอื่น)
- กลาง-ขวา: ลิงก์ 6 อัน (เกี่ยวกับเรา · พูลวิลล่า · สระว่ายน้ำ · ราคา · แกลลอรี่ · ที่ตั้ง) hover = underline gold 1.5px
- ขวาสุด: ปุ่ม Primary (จองผ่าน LINE, md)
- Active section: จุด gold ใต้ลิงก์ (จาก IntersectionObserver — implement ภายหลัง)

## 2. Mobile Navigation (<1024px)

- ปุ่ม hamburger 44×44px (2 เส้น, ไม่ใช่ 3 — modern minimal), aria-expanded ครบ
- Panel: สไลด์ลงจากใต้ header, พื้น warm-white, ลิงก์ 44px สูง, แตะง่าย, ปิดทุกวิธี (กดลิงก์/X/นอก panel/ESC) — คงพฤติกรรมเดิมที่ทำไว้
- ล่าง panel: ปุ่มจองเต็มความกว้าง

## 3. Hero CTA Buttons

```
[ จองผ่าน LINE ▸ ]   (Primary — พื้น Deep Teal, ไอคอน LINE ขาว, สูง 52px, pill)
[ โทร 092-861-3745 ]  (Ghost — ring ขาวโปร่ง, บนภาพมืด)
```
- ระยะห่าง 12px, มือถือเต็มความกว้าง 2 ปุ่มซ้อน
- hover: ยก 2px + เงา teal จาง (desktop เท่านั้น)

## 4. Villa Cards ("จองหลังเดียว / ทั้งสองหลัง")

- โครง: ภาพ 4:3 ด้านบน (hover zoom) + เนื้อหาล่างบนพื้น warm-white + กรอบ hairline
- หัวการ์ด: eyebrow gold `จองหลังเดียว` / `จองคู่` + H3
- Spec chips: `3 ห้องนอน · 3 ห้องน้ำ · รับ 12 คน` / `รับ 24 คน ทั้งรีสอร์ต`
- ล่าง: `เริ่มต้น ฿6,990 /คืน` (ตัวเลข Playfair 24px) + ลิงก์ "ดูราคาทั้งหมด →"
- เงื่อนไขการจองทั้งสองหลัง: ราคา/มัดจำคูณตามจำนวนหลัง (BookingPlanner คิดให้อัตโนมัติ)

## 5. Feature Cards (Signature Experiences)

- Grid 4 คอลัมน์ (desktop) / 2 (mobile), การ์ดพื้น `rgba(255,255,255,.06)` บนพื้น Deep Teal, ring ขาวโปร่ง 12%
- ไอคอน SVG stroke 32px สี sand ทองจางที่ขีดเส้นใต้
- H3 ขาว 16px + detail ขาวโปร่ง 80% 14px
- คอนเทนต์เดิมครบ 8 อย่าง (สระ/สไลเดอร์/คาราโอเกะ/โต๊ะพูล/ครัว/BBQ/แอร์/จอดรถ) + แถบของฟรีแยกบล็อก

## 6. Pricing Cards (Boutique)

- การ์ดคู่ชนกันแชร์ขอบ (คง pattern เดิม): ซ้ายพื้นขาว / ขวาพื้น **Deep Teal** (แทน charcoal เดิม — ยกระดับโทนทะเล)
- Eyebrow วัน, ราคา Playfair 52px, "ต่อหลัง/ต่อคืน"
- รายการรวมในราคา: capacity + freebies เดิม, ติ๊ก gold
- หมายเหตุใต้ตาราง: `การจองมีค่ามัดจำ 3,000 บาท — สอบถามเจ้าของตรงผ่าน LINE หรือโทร` (คงเดิม)

## 7. Gallery + Lightbox

- คงกลไกเดิมทั้งหมด (หมวด 5 pills, collage 2×2 นำ, keyboard/swipe, preload, ARIA)
- อัปเดตด้านสี: pill active = Deep Teal, caption gradient โทน teal-charcoal
- Thumb hover: ring gold 1.5px

## 8. Booking CTA Set

- `BookingCta`: ปุ่ม Primary (teal) + โทร (outline) — ใช้ซ้ำได้ตาม tone พื้นหลัง
- ตำแหน่ง: Hero, Seaview, หลังตารางราคา, Final CTA

## 9. BookingPlanner (คงพฤติกรรมเดิม 100%, เปลี่ยนผิว)

- แผงซ้าย: วิลล่า 3 pills (active = teal), date inputs native, stepper (ปุ่ม 44px, ขอบเขต 1–24 พร้อม hint "จุดได้ 12 คน/หลัง" ตามบริบท)
- แผงขวา: พื้น Deep Teal (แทน charcoal), สรุปราคา/มัดจำ + ปุ่ม **LINE Green** "คัดลอกข้อความ & เปิด LINE" + fallback textarea คงเดิม
- Logic เดิมจาก `lib/pricing.ts` — ไม่แก้สูตร/ข้อความส่ง LINE

## 10. Sticky Mobile Booking Bar

- สูง 56px + safe-area, 2 ปุ่มชนกัน: **LINE Green** (จองผ่าน LINE) | **Charcoal** (โทร)
- แสดง <768px เท่านั้น, z-index สูงกว่าเนื้อหา, main ชดเชย padding ล่าง 64px+

## 11. FAQ Accordion

- `<details>` เดิม (no-JS ทำงานได้), สรุปสัญลักษณ์ + เปลี่ยนเป็น SVG chevron เอียงเมื่อเปิด
- เส้นคั่น hairline, หัวข้อเปิดสี Deep Teal

## 12. Footer

- พื้น Charcoal, 3 คอลัมน์ (แบรนด์ · ติดต่อ · ลิงก์) — คงเนื้อหาเดิมทุกช่องทาง
- โซเชียลเป็นไอคอน SVG (FB/TT/LINE) วงกลม ring โปร่ง
- ล่างสุด: © + ที่อยู่ (เดิม)

## 13. SVG Icon Set (12 ชิ้น — stroke 1.5, round cap)

| ไอคอน | โครงเส้น (อธิบาย) |
|---|---|
| pool | เส้นน้ำ 2 เส้นโค้ง + บันไดสระ |
| slide | โค้งท่อลงสู่เส้นน้ำ |
| mic | ไมค์ + ขาตั้ง |
| pool-table | สี่เหลี่ยม + ลูกบิลเลียด 2 จุด |
| kitchen | กระทะ + ไอน้ำ |
| bbq | ตะแกรง + ไฟ 2 เปลว |
| ac | กล่อง + เส้นลม 3 เส้น |
| parking | กล่อง + ตัว P |
| wifi | โค้ง 3 ชั้น + จุด |
| gift | กล่อง + ริบบิ้น |
| phone / line / map-pin / chevron / arrow | มาตรฐาน |

> ไอคอนชุดนี้เขียน inline เป็น SVG ในโปรโตไทป์แล้ว — copy ไปใช้เป็น component `<Icon>` ตอน implement ได้ทันที
