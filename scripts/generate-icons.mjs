/**
 * generate-icons.mjs — rasterize app/icon.svg → app/apple-icon.png (180×180) + app/favicon.ico
 * Uses the existing devDependency `sharp` — no new dependencies.
 * Run: node scripts/generate-icons.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = join(import.meta.dirname, "..");
const svg = readFileSync(join(ROOT, "app", "icon.svg"));

/** iOS ไม่รองรับพื้นโปร่งใสในไอคอน → ทับมุมด้วย Warm White ให้เป็นสี่เหลี่ยมทึบ */
await sharp(svg, { density: 300 })
  .resize(180, 180)
  .flatten({ background: "#FDFBF7" })
  .png()
  .toFile(join(ROOT, "app", "apple-icon.png"));

console.log("generated app/apple-icon.png (180x180)");

/* ---------- favicon.ico ---------- */

/** ขนาดมาตรฐานที่ Windows/เบราว์เซอร์ใช้ (256 = ไอคอนใหญ่สุด, เก็บ width/height เป็น 0) */
const ICO_SIZES = [16, 32, 48, 64, 256];

/** เรนเดอร์ SVG ใหญ่แล้วย่อลง จะได้ขอบคมกว่าการเรนเดอร์ที่ขนาดเล็กตรงๆ */
const pngs = await Promise.all(
  ICO_SIZES.map((size) =>
    sharp(svg, { density: 384 })
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toBuffer(),
  ),
);

/* ICO container: 6-byte header + 16-byte directory entry ต่อรูป + PNG payload (รองรับ PNG ตั้งแต่ Vista) */
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type = icon
header.writeUInt16LE(ICO_SIZES.length, 4); // image count

let offset = header.length + 16 * ICO_SIZES.length;
const entries = ICO_SIZES.map((size, i) => {
  const png = pngs[i];
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 = 256)
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height (0 = 256)
  entry.writeUInt8(0, 2); // palette colors
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // payload size
  entry.writeUInt32LE(offset, 12); // payload offset
  offset += png.length;
  return entry;
});

writeFileSync(
  join(ROOT, "app", "favicon.ico"),
  Buffer.concat([header, ...entries, ...pngs]),
);

console.log(`generated app/favicon.ico (${ICO_SIZES.join(", ")}px)`);
