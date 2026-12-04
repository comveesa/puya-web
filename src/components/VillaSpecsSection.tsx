import Image from "next/image";
import {
  BedDouble,
  Car,
  Check,
  ChevronDown,
  CircleDot,
  Flame,
  Mic2,
  Snowflake,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { FacilityItem, site } from "@/data/site";

function FacilityIcon({ name }: { name: FacilityItem["icon"] }) {
  const cls = "h-5 w-5 text-ocean";
  switch (name) {
    case "pool":
      return <Waves className={cls} />;
    case "slide":
      return <Sparkles className={cls} />;
    case "karaoke":
      return <Mic2 className={cls} />;
    case "billiards":
      return <CircleDot className={cls} />;
    case "bbq":
      return <Flame className={cls} />;
    case "kitchen":
      return <UtensilsCrossed className={cls} />;
    case "ac":
      return <Snowflake className={cls} />;
    case "parking":
      return <Car className={cls} />;
  }
}

export function VillaSpecsSection() {
  const highlights = site.facilities.filter((f) => f.group === "highlight");
  const essentials = site.facilities.filter((f) => f.group === "essential");

  return (
    <section id="specs" className="bg-sand py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Section Heading */}
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
            All-In-One Villa Specs
          </p>
          <h2 className="mt-1.5 text-2xl font-bold leading-snug text-ink md:text-4xl">
            สเปกบ้านพักและกิจกรรมครบจบในที่เดียว
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">
            รวมสิ่งอำนวยความสะดวกทุกอย่างที่มีให้ในแต่ละหลัง — ทั้งพูลวิลล่า 1 และ 2 ได้ครบเหมือนกันทุกข้อ
          </p>
        </div>

        {/* Block 1: Pool & Party Highlights */}
        <div
          data-reveal
          className="mt-8 grid gap-4 lg:grid-cols-[1.05fr_1fr] lg:items-stretch"
        >
          {/* Pool & Slide Hero Card */}
          <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-sand-border bg-ocean-deep sm:min-h-[320px]">
            <Image
              src={site.poolFeatureImage.src}
              alt={site.poolFeatureImage.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-ocean-deep/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-warm-white/18 px-3 py-1 text-xs font-semibold text-warm-white backdrop-blur-md">
                <Waves className="h-3.5 w-3.5 text-sun-gold" />
                Private Pool · 3×6 เมตร
              </span>
              <h3 className="mt-2.5 text-xl font-bold text-warm-white sm:text-2xl">
                สระว่ายน้ำส่วนตัว + สไลเดอร์ทุกหลัง
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-sand/85 sm:text-sm">
                เล่นน้ำได้ตลอดวันพร้อมห่วงยางแฟนซี เด็กๆ สนุก ผู้ใหญ่พักผ่อนรับลมทะเลด้านหน้า
              </p>
            </div>
          </div>

          {/* 5 Highlight Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-start gap-3.5 rounded-2xl border border-sand-border bg-warm-white p-4 ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-soft">
                  <FacilityIcon name={item.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Block 2: 3 Bedrooms · 3 Bathrooms (Mobile Horizontal Snap Carousel -> Desktop 3-Col) */}
        <div data-reveal className="mt-12 md:mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
                Bedrooms &amp; Capacity
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink md:text-2xl">
                3 ห้องนอน · 3 ห้องน้ำ (รับได้ 12 คน/หลัง)
              </h3>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted sm:text-sm">
              <BedDouble className="h-4 w-4 text-ocean" />
              ทุกห้องมีเตียง 5 ฟุต × 2 เตียง · แอร์ · ราวแขวนผ้า · ไดร์เป่าผม
            </p>
          </div>

          {/* Swipe hint on mobile */}
          <p className="mt-2 text-[11px] font-medium text-ocean-mid md:hidden">
            เลื่อนดูครบทั้ง 3 ห้องนอน →
          </p>

          <div className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:mt-5 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {site.rooms.map((room) => (
              <article
                key={room.id}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl border border-sand-border bg-warm-white md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 33vw, 82vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-ocean-deep/80 px-2.5 py-1 text-[11px] font-semibold text-warm-white backdrop-blur-sm">
                    {room.badge}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-ink">{room.title}</h4>
                    <span className="text-xs font-semibold text-ocean">
                      {room.beds}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {room.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Block 3: Kitchen (Buddhist/Muslim Separate) + AC + Parking */}
        <div data-reveal className="mt-10 md:mt-12">
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {essentials.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-sand-border bg-warm-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-soft">
                    <FacilityIcon name={item.icon} />
                  </div>
                  <h4 className="text-sm font-bold text-ink sm:text-[15px]">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Expandable Kitchen Kit Checklist (keeps mobile view clean, full info on tap) */}
          <details className="group mt-3.5 rounded-2xl border border-sand-border bg-warm-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-ocean sm:px-5">
              <span className="flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 shrink-0" />
                ดูรายการอุปกรณ์ครัวทั้งหมด (แยกชุดพุทธ / มุสลิม)
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="border-t border-sand-border/80 px-4 py-4 sm:px-5">
              <ul className="grid gap-2 text-xs text-ink sm:grid-cols-2 sm:text-sm md:grid-cols-3">
                {site.kitchenKit.map((kit) => (
                  <li key={kit} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                    <span>{kit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
