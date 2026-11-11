# design-preview/ — Visual Prototype (DESIGN ONLY)

> โปรโตไทป์แบบแยก ไม่เชื่อมกับแอป Next.js — **เปิดโดยตรงในเบราว์เซอร์ได้เลย** ไม่ต้องติดตั้งอะไร

## วิธีดู

ดับเบิลคลิกไฟล์เหล่านี้ (หรือลากใส่เบราว์เซอร์):

| ไฟล์ | คืออะไร |
|---|---|
| `compare.html` | **เริ่มที่นี่** — เทียบฟอนต์ไทย Prompt vs Noto Sans Thai แบบข้างต่อข้าง (เนื้อหาเหมือนกันทุกตัวอักษร) |
| `variant-a.html` | หน้าเว็บเต็ม 14 sections · **ฟอนต์ไทย Prompt** (เหมือนเว็บเดิม) |
| `variant-b.html` | หน้าเว็บเต็ม 14 sections · **ฟอนต์ไทย Noto Sans Thai** (ข้อเสนอใหม่) |

ทั้งสอง variant เป็นไฟล์ responsive — ย่อหน้าต่าง หรือเปิด DevTools device mode ได้:
- **Desktop 1440px** — สังเกต highlight strip 4 ช่อง, การ์ดวิลล่าคู่, ตารางราคา boutique
- **Tablet 768px** — grid 2 คอลัมน์
- **Mobile 390px** — hamburger, sticky booking bar (ล่างจอ), ปุ่มเต็มความกว้าง

## หมายเหตุ

- รูปทั้งหมดอ้างอิงจาก `../public/images/` — **เป็นรูปจริงของที่พักทั้งหมด** ไม่มีรูปภายนอก
- ปุ่ม LINE/จองในโปรโตไทป์เป็น mockup (`onclick="return false"`) — flow จริงยังอยู่ใน production app
- โปรโตไทป์ไม่ถูก import เข้าแอป — แยกโฟลเดอร์สมบูรณ์
- ฟอนต์โหลดจาก Google Fonts CDN (สำหรับดูตัวอย่างเท่านั้น — production ใช้ `next/font` เดิม)
- ตัวเลขราคา/ข้อความทุกตัวมาจาก `lib/business.ts` — ไม่มีการแต่งข้อมูลธุรกิจ
- ปุ่ม CTA หลัก (Hero/Final) เป็น **Deep Teal** ตาม brief; ปุ่มที่เปิด LINE ใน BookingPlanner และ sticky bar เป็น **LINE Green** — จุดนี้เป็นข้อตัดสินของเจ้าของ ดู IMPLEMENTATION_ROADMAP.md Phase 0

## สิ่งที่โปรโตไทป์ยังไม่มี (ทำใน production เท่านั้น)

- Lightbox จริง (คลิกขยายภาพ), ฟอร์มคำนวณราคาจริง, scroll reveal, เมนู hamburger ทำงานจริง — แสดงผิว/ลูกออกแบบเท่านั้น
