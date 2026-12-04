import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import {
  FacebookIcon,
  GoogleMapsIcon,
  LineIcon,
  TikTokIcon,
} from "./BrandIcons";

export function Footer() {
  return (
    <footer className="bg-ocean-deep pb-24 pt-12 text-sand md:pb-12 md:pt-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-[1.15fr_1fr_1.15fr]">
          <div>
            <Link href="/#home" className="inline-flex items-baseline gap-1.5">
              <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-wider text-warm-white">
                PUYA
              </span>
              <span className="text-sm font-medium text-sand/75">Beach Villa</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sand/75">
              {site.tagline} — พูลวิลล่าส่วนตัว 2 หลัง สเปกและของใช้เหมือนกันทุกอย่าง
              รับ 12–24 คน พร้อมสระว่ายน้ำ 3×6 ม. สไลเดอร์ คาราโอเกะ โต๊ะพูล และโซน BBQ ริมทะเล
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-gold">
              ติดต่อเจ้าของโดยตรง
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-sand/85">
              <li>
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="inline-flex items-center gap-2 transition hover:text-warm-white"
                >
                  <Phone className="h-4 w-4 text-sun-gold" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-warm-white"
                >
                  <LineIcon className="h-4 w-4 text-[#25D366]" />
                  LINE ID: {site.lineId}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sand/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-gold" />
                <span>{site.address.full}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-gold">
              ลิงก์ด่วน
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm text-sand/80">
              <li>
                <Link href="/#villas" className="transition hover:text-warm-white">
                  วิลล่า 1 &amp; 2
                </Link>
              </li>
              <li>
                <Link href="/#specs" className="transition hover:text-warm-white">
                  สเปก &amp; ห้องนอน
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="transition hover:text-warm-white">
                  ราคา &amp; ของฟรี
                </Link>
              </li>
              <li>
                <Link href="/#booking" className="transition hover:text-warm-white">
                  คำนวณราคา
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="transition hover:text-warm-white">
                  แกลลอรี่
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-warm-white">
                  บทความ &amp; คู่มือเทพา
                </Link>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-sand/90 md:flex-nowrap">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/6 px-2.5 py-1.5 transition hover:border-white/30 hover:bg-white/12 hover:text-warm-white"
              >
                <FacebookIcon className="h-4 w-4 shrink-0" />
                <span>Facebook</span>
              </a>
              <a
                href={site.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/6 px-2.5 py-1.5 transition hover:border-white/30 hover:bg-white/12 hover:text-warm-white"
              >
                <TikTokIcon className="h-3.5 w-3.5 shrink-0 text-warm-white" />
                <span>TikTok</span>
              </a>
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/6 px-2.5 py-1.5 transition hover:border-white/30 hover:bg-white/12 hover:text-warm-white"
              >
                <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/12 pt-5 text-xs text-sand/60">
          © 2026 {site.name} · เว็บไซต์จองตรงกับเจ้าของที่พัก — {site.address.full}
        </div>
      </div>
    </footer>
  );
}
