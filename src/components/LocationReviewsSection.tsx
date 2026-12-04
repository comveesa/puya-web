import { ExternalLink, MapPin, Navigation, Phone, Star } from "lucide-react";
import { site } from "@/data/site";
import { FacebookIcon, GoogleMapsIcon, TikTokIcon } from "./BrandIcons";

export function LocationReviewsSection() {
  return (
    <section id="location" className="bg-sand py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Location & Map */}
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
              Location &amp; Navigation
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-3xl">
              ที่ตั้ง &amp; แผนที่นำทาง พูลวิลล่าเทพา สงขลา
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {site.address.full} — ติดชายหาดเทพา กดเปิดนำทางด้วย Google Maps ได้ตรงจุด
            </p>

            <div className="mt-5 overflow-hidden rounded-3xl border border-sand-border bg-warm-white shadow-xs">
              <div className="relative h-64 w-full sm:h-72">
                <iframe
                  title={`แผนที่ ${site.nameTh}`}
                  src={site.mapEmbed}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
                    <MapPin className="h-4 w-4 shrink-0 text-ocean" />
                    {site.nameTh}
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-muted">
                    พิกัดจริง: {site.geo.lat.toFixed(4)}, {site.geo.lng.toFixed(4)}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <a
                    href={site.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-ocean px-4 text-xs font-semibold text-warm-white transition hover:bg-ocean-deep"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    เปิด Google Maps
                  </a>
                  <a
                    href={`tel:${site.phoneIntl}`}
                    className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-sand-border bg-sand px-3.5 text-xs font-semibold text-ocean transition hover:border-ocean/35"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    โทรถามทาง
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Authentic External Reviews */}
          <div data-reveal className="lg:pt-12">
            <div className="rounded-3xl border border-sand-border bg-warm-white p-6 sm:p-7">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-sun-gold-soft px-3 py-1 text-xs font-semibold text-ocean">
                <Star className="h-3.5 w-3.5 fill-sun-gold text-sun-gold" />
                Verified Guest Reviews
              </div>

              <h3 className="mt-3 text-xl font-bold text-ink sm:text-2xl">
                อ่านรีวิวจริงจากผู้เข้าพัก
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                เราไม่นำรีวิวมาแต่งเขียนเองบนเว็บไซต์ — สามารถตรวจสอบความประทับใจและภาพจากผู้เข้าพักจริงได้โดยตรงบน Google Maps และเพจ Facebook ของบ้านพัก
              </p>

              <div className="mt-5 grid gap-3">
                <a
                  href={site.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-sand-border bg-sand/55 px-4 py-3.5 transition hover:border-ocean/40 hover:bg-ocean-soft/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-white shadow-xs ring-1 ring-sand-border">
                      <GoogleMapsIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink group-hover:text-ocean">
                        อ่านรีวิวบน Google Maps
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        ค้นหาในชื่อ “{site.nameTh}”
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ocean" />
                </a>

                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-sand-border bg-sand/55 px-4 py-3.5 transition hover:border-ocean/40 hover:bg-ocean-soft/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-white shadow-xs ring-1 ring-sand-border">
                      <FacebookIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink group-hover:text-ocean">
                        เพจ Facebook หลักของบ้านพัก
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {site.facebookName}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ocean" />
                </a>

                <a
                  href={site.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-sand-border bg-sand/55 px-4 py-3.5 transition hover:border-ocean/40 hover:bg-ocean-soft/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-white shadow-xs ring-1 ring-sand-border">
                      <TikTokIcon className="h-5 w-5 text-ink" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink group-hover:text-ocean">
                        ชมคลิปบรรยากาศจริงบน TikTok
                      </p>
                      <p className="mt-0.5 text-xs text-muted">@puya.beach.villa</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ocean" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
