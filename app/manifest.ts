import type { MetadataRoute } from "next";

/** static export: metadata route ต้องถูก generate ตอน build */
export const dynamic = "force-static";

/** PWA manifest — ธีมสี Deep Teal (Modern Tropical, docs/redesign/DESIGN_SYSTEM.md) */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PUYA Beach Villa พูลวิลล่าเทพา ติดทะเล สงขลา",
    short_name: "PUYA",
    description:
      "พูลวิลล่าส่วนตัว 2 หลังติดทะเลเทพา สงขลา รับ 12–24 คน สระว่ายน้ำส่วนตัว สไลเดอร์ คาราโอเกะ โต๊ะพูล ครัวอุปกรณ์ครบ จองตรงกับเจ้าของ โทร 092-861-3745",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFBF7",
    theme_color: "#0F4C4C",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
