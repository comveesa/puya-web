# PUYA Beach Villa — Design System (Modern Tropical)

> ใช้ร่วมกับโปรโตไทป์ `design-preview/variant-a.html` / `variant-b.html` (ดูของจริงได้ทันที)

---

## 1. Color Tokens

| Token | Hex | บทบาท | โน้ต contrast |
|---|---|---|---|
| `--warm-white` | `#FDFBF7` | พื้นหลักทุก section สว่าง | รับกับ ink/charcoal ผ่าน AAA |
| `--sand` | `#F1E8D8` | พื้นสลับ (secondary section) | รับกับ ink ผ่าน AA+ |
| `--deep-teal` | `#0F4C4C` | **แบรนด์หลัก** — หัวข้อเน้น, ไอคอน, ปุ่ม primary, พื้น section มืดโทนทะเล | ขาวบน teal: 7.8:1 ✅ AA |
| `--charcoal` | `#26292E` | ข้อความหลัก / พื้นมืด | — |
| `--ink` | `#1D2126` | ข้อความ body | — |
| `--soft-gold` | `#C7A252` | เส้น eyebrow, ตัวเลขเน้น, รายละเอียดประดับ — **ใช้น้อย ไม่ใช้เป็นพื้นปุ่ม/พื้นใหญ่** | ตัวอักษรบน warm-white 5.9:1 ✅ |
| `--line-green` | `#0A5C33` | เฉพาะปุ่ม/ลิงก์ที่ "เปิดแอป LINE" (recognition สี LINE) | ขาวบนเขียว: 6.6:1 ✅ AA |
| `--line` | `#E8DFCF` (คงเดิม) | เส้น hairline ของการ์ด/ตาราง | — |

**กติกาสี:**
- Deep Teal = primary booking CTA (ปุ่ม "จองผ่าน LINE" บน hero/section หลัก — รายละเอียดจุดชนในข้อนี้: ปุ่มดังกล่าวเปิดแอป LINE จริง จึงเป็น**จุดตัดสินของเจ้าของ** ดู FONT_COMPARISON.md §4 และรายงานท้ายงาน)
- LINE Green คงอยู่ที่: ปุ่มใน BookingPlanner ("คัดลอกข้อความ & เปิด LINE"), StickyBookBar, ลิงก์ LINE ใน footer
- Soft Gold ห้ามใช้เป็นพื้นการ์ด/พื้นปุ่ม — ใช้เป็นเส้น 1px, ตัวเลข, จุดประดับเท่านั้น
- รูปภาพทุกใบเป็นรูปจริง — overlay โทน teal ใช้บาง ๆ (เพื่อความสม่ำเสมอ ไม่ใช่การปกปิดภาพ)

## 2. Typography

| บทบาท | Variant A | Variant B | ขนาด (desktop / mobile) |
|---|---|---|---|
| หัวข้ออังกฤษ/ตัวเลข | Playfair Display 400–600 | Playfair Display 400–600 | — |
| ไทยทั้งหมด | **Prompt** 300–700 | **Noto Sans Thai** 300–700 | — |
| H1 | `3.75rem / 2.25rem` (60/36px) | เดียวกัน | ทั้งสอง variant ใช้ markup/sizes ตรงกัน 100% |
| H2 | `2.75rem / 1.75rem` (44/28px) | เดียวกัน | |
| H3 | `1.25rem / 1.125rem` | เดียวกัน | |
| Body | `1.0625rem / 1rem` (17/16px), line-height 1.7 | เดียวกัน | |
| Eyebrow | `0.75rem`, tracking `0.28em`, uppercase, gold + เส้นคู่ | เดียวกัน | |
| ตัวเลขราคา/สถิติ | Playfair 3.25rem (52px) | เดียวกัน | fallback ไปฟอนต์ไทยของ variant นั้น |

> การเปรียบเทียบฟอนต์แบบละเอียดอยู่ใน `FONT_COMPARISON.md`

## 3. Spacing · Radius · Shadow · Lines

| Token | ค่า |
|---|---|
| Section padding | desktop `96–112px` / mobile `56–64px` |
| Container | max-width `1152px` (max-w-6xl เดิม), gutter `16/24px` |
| Grid gap | `16–32px` |
| Radius | การ์ด `16px`, ปุ่ม pill `999px`, ภาพ `12px` |
| Border | hairline `1px` `#E8DFCF` — การ์ดทุกใบใช้กรอบ ไม่ใช้เงานำ |
| Shadow | จางมากเฉพาะปุ่ม/hover: `0 8px 24px rgba(15,76,76,.12)` |
| Dividers | เส้น gold `32–44px` ประกบ eyebrow |

## 4. Buttons

| ประเภท | ลักษณะ | ใช้ที่ |
|---|---|---|
| Primary (Booking) | พื้น Deep Teal, ตัวขาว, pill, ไอคอน LINE + ลูกศร | Hero, Final CTA, จุด CTA กลางหน้า |
| LINE-branded | พื้น LINE Green, ตัวขาว, ไอคอน LINE | BookingPlanner ปุ่มคัดลอก+LINE, StickyBar |
| Secondary | พื้นโปร่ง/ขาว, ขอบ charcoal 1px, ตัว charcoal | โทรศัพท์, ลิงก์รอง |
| Ghost (บนภาพ) | พื้นขาวโปร่ง 12%, ring ขาวโปร่ง 24%, backdrop-blur | badges, ปุ่มบน hero |
| Sizing | md `40px` / lg `52px` สูง, touch target ≥ 44px ทุกปุ่ม | — |

## 5. SVG Icon System

- สไตล์: **stroke-based** `stroke-width 1.5`, `stroke-linecap round`, สี `currentColor`, viewBox `24×24`
- ชุดเริ่มต้น 12 ไอคอน: pool, slide, mic (karaoke), pool-table, kitchen, bbq, ac, parking, wifi, gift, phone, line (brand), map-pin, wave
- ห้ามใช้ emoji ใน UI ทุกจุด (ตัด 🏊🛝🎤🎱🍳🔥❄️🚗🎁✅📍💬🗺️)
- ตัวอย่างอยู่ในโปรโตไทป์ (Section Signature Experiences + footer)

## 6. Imagery Treatment

| บริบท | การจัดการ |
|---|---|
| Hero | ภาพจริงเดิม (img1928) + gradient `charcoal 92% → deep-teal 45% → โปร่ง 15%` จากล่างขึ้นบน |
| การ์ด | object-cover, aspect 4:3 / 3:4, hover zoom 1.05 (0.5s) |
| Full-bleed (Seaview) | ภาพจริงกว้างเต็มจอ + ข้อความขาวบนแถบ gradient ล่าง |
| Overlay ประดับ | เฉพาะมุมภาพ: เส้น gold บาง หรือแถบทราย 4px ด้านซ้ายบน — ทำเล็ก ไม่บังเนื้อหาภาพ |

## 7. Motion

| ประเภท | ค่า | เงื่อนไข |
|---|---|---|
| Scroll reveal | fade-up 24px / 0.7s ease, threshold 0.15 | คงกลไกเดิม (no-JS safe + reduced-motion) |
| Hover zoom ภาพ | scale 1.05 / 0.5s | — |
| Hero parallax | translateY ≤ 8% ตอน scroll | ⚠️ ใหม่ — เฉพาะถ้าเจ้าของอนุมัติแตะ hero |
| ทั้งหมด | ปิดเมื่อ `prefers-reduced-motion: reduce` | — |

## 8. Component Inventory (spec เต็มใน COMPONENT_SPEC.md)

Desktop nav · Mobile nav (hamburger) · Hero CTAs · Villa cards (2 รูปแบบ: หลังเดียว/ทั้งสองหลัง) · Feature cards · SVG icons · Pricing cards · Gallery collage + lightbox · Booking CTA set · BookingPlanner · Sticky mobile bar · FAQ accordion · Footer
