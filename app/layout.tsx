import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Playfair_Display } from "next/font/google";
import "./globals.css";

/* ฟอนต์ไทยหลัก — Noto Sans Thai (ตัดสิน D1: Variant B, 2026-11-11 — FONT_COMPARISON.md) */
const thai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
});

/** ฟอนต์ตัวเลข/ภาษาอังกฤษประดับ — ข้อความไทยใช้ Noto Sans Thai ทั้งหมด
 *  โหลดเฉพาะ 400 (จุดที่ใช้ bold ใช้ synthetic bold จาก 400 แทน) · preload: false
 *  เพราะใช้เฉพาะใต้ fold (ราคา/สถิติ/footer) — ไม่ให้แย่ง bandwidth ของฟอนต์ไทย (H1/hero) ตอนโหลด */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
  variable: "--font-display",
});

/**
 * URL โดเมนหลัก — ตั้งค่าผ่าน env ได้ (ตอนเปลี่ยน custom domain
 * ใส่ NEXT_PUBLIC_SITE_URL=https://โดเมนใหม่ ใน Cloudflare Pages แค่จุดเดียว)
 */
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://puyabeachvilla.com";

/** Title ใส่คีย์เวิร์ดหลักครบ: พูลวิลล่าเทพา / ติดทะเล / สงขลา */
const TITLE =
  "Puya Beach Villa พูลวิลล่าเทพา ติดทะเล สงขลา พูลวิลล่า 2 หลังริมหาดส่วนตัว";

/** Meta description — 155 ตัวอักษร (เกณฑ์ ≤160) คีย์เวิร์ดหลัก + จุดเด่น + ช่องทางจอง */
const DESCRIPTION =
  "พูลวิลล่าเทพาติดทะเล สงขลา 2 หลังริมหาดส่วนตัว 3 ห้องนอน รับ 12 คน สระว่ายน้ำ+สไลเดอร์ คาราโอเกะ BBQ จองตรงเจ้าของ โทร 092-861-3745";

const OG_IMAGE = {
  url: "/images/og-puya.jpg",
  width: 1200,
  height: 630,
  alt: "สระว่ายน้ำส่วนตัวและสไลเดอร์ของ Puya Beach Villa พูลวิลล่าเทพาติดทะเล สงขลา",
};

/** สีแถบเบราว์เซอร์/PWA — Deep Teal (Modern Tropical, docs/redesign/DESIGN_SYSTEM.md) */
export const viewport: Viewport = {
  themeColor: "#0F4C4C",
};

export async function generateMetadata({
  /* หน้าเว็บเดี่ยว (one-page) ใช้ base metadata ตัวเดียว — เผื่อต่อยอดหน้าอื่นในอนาคต */
}: {
  params?: Promise<Record<string, string>>;
}): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE),
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
      "พูลวิลล่าเทพา",
      "พูลวิลล่าสงขลา",
      "พูลวิลล่าเทพาติดทะเล",
      "พูลวิลล่าสงขลาติดทะเล",
      "พูลวิลล่าติดทะเล เทพา",
      "พูลวิลล่าเทพา สงขลา",
      "ที่พักเทพา สงขลา",
      "บ้านพักติดทะเลเทพา",
      "พูลวิลล่า 12 คน สงขลา",
      "ที่พักริมทะเลสงขลา",
    ],
    alternates: {
      canonical: "/",
    },
    manifest: "/manifest.webmanifest",
    robots: {
      index: true,
      follow: true,
    },
    applicationName: "Puya Beach Villa",
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: SITE,
      siteName: "Puya Beach Villa",
      type: "website",
      locale: "th_TH",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: ["/images/og-puya.jpg"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${thai.variable} ${playfair.variable} ${thai.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
