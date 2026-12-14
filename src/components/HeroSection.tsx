import Image from "next/image";
import { Calculator, CheckCircle2, MapPin, Phone, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { LineIcon } from "./BrandIcons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88svh] items-end overflow-hidden bg-ocean-deep pt-16 md:min-h-[92svh]"
    >
      <Image
        src={site.heroImage}
        alt="สระว่ายน้ำส่วนตัวและสไลเดอร์ หน้าบ้านขาวสไตล์มินิมอล PUYA Beach Villa ติดทะเลเทพา สงขลา"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Coastal Deep Ocean Scrim for crisp WCAG AA/AAA text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ocean-deep/92 via-ocean-deep/52 to-ocean-deep/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-24 md:px-6 md:pb-16">
        <div className="max-w-2xl">
          {/* Location & Identical-Villa Clarity Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ocean-deep/55 px-3 py-1 text-xs font-medium tracking-wide text-warm-white backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-sun-gold" />
              ติดทะเลเทพา · สงขลา
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sun-gold/45 bg-sun-gold/20 px-3 py-1 text-xs font-semibold text-warm-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sun-gold" />
              {site.identicalGuarantee.pill}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-warm-white sm:text-4xl md:text-5xl">
            พูลวิลล่าเทพา ติดทะเล สงขลา
            <span className="mt-1.5 block font-[family-name:var(--font-display)] text-2xl font-medium tracking-wide text-sand/90 sm:text-3xl">
              PUYA Beach Villa
            </span>
          </h1>

          <p className="mt-3.5 text-[15px] leading-relaxed text-sand/90 sm:text-base md:text-lg">
            บ้านขาวสไตล์มินิมอล 2 หลังติดชายหาด — รับ 12 คน/หลัง (เหมา 2 หลังได้ 24 คน)
            พร้อมสระส่วนตัว 3×6 ม. สไลเดอร์ คาราโอเกะ โต๊ะพูล และโซน BBQ ริมทะเล
          </p>

          {/* Primary Mobile-First Action Cluster */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#booking"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-warm-white px-6 text-[15px] font-bold text-ocean shadow-lg transition hover:-translate-y-0.5 hover:bg-sand"
            >
              <Calculator className="h-4 w-4 text-ocean" />
              เช็กราคา &amp; คำนวณวันพัก
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:flex">
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-line px-5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-line-hover"
              >
                <LineIcon className="h-4 w-4" />
                จองผ่าน LINE
              </a>
              <a
                href={`tel:${site.phoneIntl}`}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/12 px-5 text-sm font-semibold text-warm-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </div>
          </div>

          {/* Instant Value Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-4 text-xs font-medium text-sand/90 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sun-gold" />
              เริ่มต้น ฿6,990/คืน
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sun-gold" />
              รวมผู้เข้าพัก 12 คน + ของฟรี 5 รายการ
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sun-gold" />
              จองตรงกับเจ้าของ ไม่มีค่าแอป
            </span>
            <a
              href="#gallery"
              className="inline-flex items-center gap-1 font-semibold text-warm-white underline decoration-sun-gold/70 underline-offset-4 transition hover:text-sun-gold"
            >
              ดูภาพบ้านพักทั้งหมด ({site.gallery.length} รูป) →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
