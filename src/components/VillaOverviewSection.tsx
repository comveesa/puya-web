import Image from "next/image";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { site } from "@/data/site";

export function VillaOverviewSection() {
  return (
    <section id="villas" className="bg-warm-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* 4 Key Numbers — Compact Grid */}
        <div
          data-reveal
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:gap-4"
        >
          {site.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-sand-border bg-sand/65 px-4 py-3.5 text-center md:py-4"
            >
              <p className="text-xl font-bold tracking-tight text-ocean md:text-2xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Crystal-Clear Identical Villas Callout */}
        <div
          data-reveal
          className="mt-10 rounded-3xl border border-ocean/15 bg-sand p-5 sm:p-7 md:mt-14 md:p-9"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
                Villa 1 &amp; Villa 2 · Same Exact Standard
              </p>
              <h2 className="mt-1.5 text-2xl font-bold leading-snug text-ink md:text-3xl">
                {site.identicalGuarantee.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">
                {site.identicalGuarantee.body}
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ocean/20 bg-warm-white px-3.5 py-1.5 text-xs font-semibold text-ocean md:self-auto">
              <CheckCircle2 className="h-4 w-4 text-ocean" />
              ไม่ต้องเปรียบเทียบให้เสียเวลา · สเปกเท่ากันทั้ง 2 หลัง
            </div>
          </div>

          {/* Aerial Twin-Villa Proof Photo (shows both villas side by side ~3m apart) */}
          <figure className="mt-6 overflow-hidden rounded-2xl border border-sand-border bg-warm-white">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={site.identicalGuarantee.aerialImage}
                alt={site.identicalGuarantee.aerialAlt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 1024px, 100vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-deep/85 via-ocean-deep/30 to-transparent px-4 pb-3.5 pt-12 sm:px-5 sm:pb-4">
                <p className="text-sm font-bold text-warm-white sm:text-base">
                  ภาพมุมสูงจริง — พูลวิลล่า 1 และ พูลวิลล่า 2 ติดกันห่างประมาณ 3 เมตร
                </p>
                <p className="text-[11px] text-sand/90 sm:text-xs">
                  ขนาด แปลนบ้าน สระว่ายน้ำ 3×6 ม. และสไลเดอร์เหมือนกันทั้ง 2 หลัง
                </p>
              </div>
            </div>
          </figure>

          {/* Side-by-Side Photos of Villa 1 & Villa 2 (No Duplicated Spec Lists!) */}
          <div className="mt-3 grid grid-cols-2 gap-3 md:mt-4 md:gap-5">
            {site.villaShowcase.map((villa) => (
              <figure
                key={villa.id}
                className="group relative overflow-hidden rounded-2xl border border-sand-border bg-warm-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={villa.image}
                    alt={villa.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 50vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-deep/85 via-ocean-deep/35 to-transparent px-3 pb-3 pt-10 sm:px-4 sm:pb-4">
                    <p className="text-sm font-bold text-warm-white sm:text-base">
                      {villa.name}
                    </p>
                    <p className="text-[11px] text-sand/85 sm:text-xs">
                      {villa.caption}
                    </p>
                  </div>
                </div>
              </figure>
            ))}
          </div>

          {/* 1 Villa (12 Guests) vs 2 Villas (24 Guests) Decision Cards */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:gap-4">
            {site.bookingModes.map((mode) => (
              <div
                key={mode.id}
                className="flex flex-col justify-between rounded-2xl border border-sand-border bg-warm-white p-4 shadow-xs transition hover:border-ocean/30 sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-ocean-soft px-2.5 py-0.5 text-[11px] font-semibold text-ocean">
                      <Users className="h-3 w-3" />
                      {mode.guests}
                    </span>
                    <span className="text-[11px] font-medium text-muted">
                      {mode.badge}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-ink sm:text-lg">
                    {mode.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted sm:text-sm">{mode.layout}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-sand-border/80 pt-3">
                  <div>
                    <span className="text-[11px] text-muted">เริ่มต้น</span>
                    <p className="text-lg font-bold tabular-nums text-ocean">
                      ฿{mode.priceFrom.toLocaleString("th-TH")}
                      <span className="text-xs font-normal text-muted">/คืน</span>
                    </p>
                  </div>
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1 rounded-full bg-sand px-3.5 py-2 text-xs font-semibold text-ocean transition hover:bg-ocean hover:text-white"
                  >
                    คำนวณราคา
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
