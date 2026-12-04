import {
  ArrowDown,
  Coffee,
  Droplets,
  Flame,
  Gift,
  ShieldCheck,
  Snowflake,
  Users,
  Wifi,
} from "lucide-react";
import { FreebieItem, site } from "@/data/site";

function FreebieIcon({ name }: { name: FreebieItem["icon"] }) {
  const cls = "h-4 w-4 text-ocean";
  switch (name) {
    case "guests":
      return <Users className={cls} />;
    case "wifi":
      return <Wifi className={cls} />;
    case "ice":
      return <Snowflake className={cls} />;
    case "water":
      return <Droplets className={cls} />;
    case "coffee":
      return <Coffee className={cls} />;
    case "charcoal":
      return <Flame className={cls} />;
  }
}

export function PricingSection() {
  return (
    <section id="pricing" className="bg-warm-white py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Heading */}
        <div data-reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
            Direct Owner Pricing
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-4xl">
            ราคาจองตรงพูลวิลล่าเทพา ติดทะเล · ไม่มีค่าแอป
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            ราคาต่อหลังต่อคืนเท่ากันทั้งพูลวิลล่า 1 และ 2 รวมผู้เข้าพักสูงสุด 12 คนและของแถมฟรีครบทุกรายการ
          </p>
        </div>

        {/* High-Contrast Side-by-Side Comparison Cards (No Duplicated Freebies Inside!) */}
        <div
          data-reveal
          className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 md:mt-10 md:gap-6"
        >
          {site.pricing.map((tier) => {
            const isFeatured = tier.featured;
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition sm:p-7 ${
                  isFeatured
                    ? "bg-ocean text-warm-white shadow-[0_18px_40px_rgba(13,59,89,0.22)] ring-1 ring-ocean"
                    : "border border-sand-border bg-warm-white text-ink shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        isFeatured
                          ? "bg-sun-gold text-ocean-deep"
                          : "bg-ocean-soft text-ocean"
                      }`}
                    >
                      {tier.badge}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isFeatured ? "text-sand/80" : "text-muted"
                      }`}
                    >
                      ต่อหลัง / คืน
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-xl font-bold sm:text-2xl ${
                      isFeatured ? "text-warm-white" : "text-ink"
                    }`}
                  >
                    {tier.day}
                  </h3>
                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      isFeatured ? "text-sand/80" : "text-muted"
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  {/* Hero Price Figure */}
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span
                      className={`text-xl font-bold ${
                        isFeatured ? "text-sun-gold" : "text-ocean"
                      }`}
                    >
                      ฿
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                      {tier.price.toLocaleString("th-TH")}
                    </span>
                    <span
                      className={`text-sm ${
                        isFeatured ? "text-sand/75" : "text-muted"
                      }`}
                    >
                      / คืน
                    </span>
                  </div>

                  {/* Per-person + 2-Villa Quick Comparison Pill */}
                  <div
                    className={`mt-4 grid grid-cols-2 gap-2 rounded-2xl p-3 text-xs ${
                      isFeatured
                        ? "bg-white/10 text-sand"
                        : "bg-sand text-ink"
                    }`}
                  >
                    <div>
                      <span
                        className={`block text-[11px] ${
                          isFeatured ? "text-sand/75" : "text-muted"
                        }`}
                      >
                        พัก 12 คน เฉลี่ยเพียง
                      </span>
                      <strong className="mt-0.5 block text-sm font-bold tabular-nums">
                        ~฿{tier.perPerson12.toLocaleString("th-TH")} / คน
                      </strong>
                    </div>
                    <div
                      className={`border-l pl-3 ${
                        isFeatured ? "border-white/15" : "border-sand-border"
                      }`}
                    >
                      <span
                        className={`block text-[11px] ${
                          isFeatured ? "text-sand/75" : "text-muted"
                        }`}
                      >
                        เหมา 2 หลัง (24 คน)
                      </span>
                      <strong className="mt-0.5 block text-sm font-bold tabular-nums">
                        ฿{tier.twoVillasPrice.toLocaleString("th-TH")} / คืน
                      </strong>
                    </div>
                  </div>
                </div>

                <a
                  href="#booking"
                  className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition ${
                    isFeatured
                      ? "bg-warm-white text-ocean hover:bg-sand"
                      : "bg-ocean text-warm-white hover:bg-ocean-deep"
                  }`}
                >
                  คำนวณราคา{tier.shortDay}
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Single Unified Freebies Bento Strip (Shown ONCE for both tiers!) */}
        <div
          data-reveal
          className="mx-auto mt-6 max-w-4xl rounded-3xl border border-sun-gold/35 bg-sand p-5 sm:p-6 md:mt-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun-gold-soft text-sun-gold ring-1 ring-sun-gold/35">
                <Gift className="h-4 w-4" />
              </span>
              <h3 className="text-base font-bold text-ink sm:text-lg">
                รวมฟรีครบทุกการเข้าพัก (ทั้งวันธรรมดาและสุดสัปดาห์)
              </h3>
            </div>
            <span className="rounded-full bg-warm-white px-3 py-1 text-[11px] font-semibold text-ocean ring-1 ring-sand-border">
              ได้ครบทุกหลัง · ไม่มีบวกเพิ่ม
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {site.freebies.map((freebie) => (
              <div
                key={freebie.id}
                className="flex items-center gap-2.5 rounded-2xl border border-sand-border bg-warm-white px-3.5 py-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ocean-soft">
                  <FreebieIcon name={freebie.icon} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-ink sm:text-[13px]">
                    {freebie.label}
                  </p>
                  <p className="text-[11px] text-muted">{freebie.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Deposit & Check-in Policy Strip */}
        <div
          data-reveal
          className="mx-auto mt-4 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-sand-border/80 bg-warm-white px-4 py-3 text-center text-xs text-muted sm:text-[13px]"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-ink">
            <ShieldCheck className="h-4 w-4 text-ocean" />
            ค่ามัดจำการจอง ฿{site.depositPerVilla.toLocaleString("th-TH")}/หลัง
          </span>
          <span aria-hidden="true" className="hidden text-sand-border sm:inline">
            |
          </span>
          <span>
            เช็คอิน {site.checkInTime} · เช็คเอาท์ {site.checkOutTime}
          </span>
          <span aria-hidden="true" className="hidden text-sand-border sm:inline">
            |
          </span>
          <span>สอบถามวันว่างและยืนยันเงื่อนไขกับเจ้าของโดยตรง</span>
        </div>
      </div>
    </section>
  );
}
