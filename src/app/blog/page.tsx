import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, ChevronRight, Clock } from "lucide-react";
import { blogPosts, formatThaiDate } from "@/data/blog";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { LineIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: `บทความและคู่มือเที่ยวทะเลเทพา สงขลา | ${site.name}`,
  description:
    "รวมบทความ คู่มือเที่ยวทะเลเทพา สงขลา แนวทางวางงบพูลวิลล่ากลุ่มใหญ่ 12–24 คน เคล็ดลับเลือกที่พักแยกครัวพุทธ–มุสลิม และเช็กลิสต์ก่อนเดินทางจาก PUYA Beach Villa",
  alternates: {
    canonical: `${site.url}/blog`,
  },
  openGraph: {
    title: `บทความและคู่มือเที่ยวทะเลเทพา สงขลา | ${site.name}`,
    description:
      "รวมคู่มือเที่ยวทะเลเทพา สงขลา วิธีจัดทริปพูลวิลล่ากลุ่มใหญ่ 12–24 คน และเช็กลิสต์เตรียมตัวก่อนเข้าพัก PUYA Beach Villa",
    url: `${site.url}/blog`,
    type: "website",
    locale: "th_TH",
    images: [
      {
        url: "/images/og-puya.jpg",
        width: 1200,
        height: 630,
        alt: `บทความและคู่มือเที่ยวเทพา — ${site.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `บทความและคู่มือเที่ยวทะเลเทพา สงขลา | ${site.name}`,
    description:
      "รวมคู่มือเที่ยวทะเลเทพา สงขลา วิธีจัดทริปพูลวิลล่ากลุ่มใหญ่ 12–24 คน และเช็กลิสต์เตรียมตัวก่อนเข้าพัก PUYA Beach Villa",
    images: ["/images/og-puya.jpg"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "หน้าแรก",
      item: site.url,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "บทความ & คู่มือเที่ยวเทพา",
      item: `${site.url}/blog`,
    },
  ],
};

export default function BlogIndexPage() {
  const [featured, ...restPosts] = blogPosts;

  return (
    <>
      <SiteHeader />
      <main className="bg-warm-white pt-16">
        {/* Hero Header */}
        <section className="border-b border-sand-border bg-sand/70 py-10 md:py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
              <Link href="/" className="transition hover:text-ocean">
                หน้าแรก
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-ocean">บทความ &amp; คู่มือเที่ยวเทพา</span>
            </nav>

            <div className="mt-4 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-soft px-3 py-1 text-xs font-semibold text-ocean">
                <BookOpen className="h-3.5 w-3.5" />
                Travel Guide · Thepha, Songkhla
              </span>
              <h1 className="mt-3 text-3xl font-bold leading-snug text-ink md:text-4xl">
                คู่มือเที่ยวทะเลเทพา &amp; เคล็ดลับพักพูลวิลล่า
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">
                รวบรวมข้อมูลจริงสำหรับการวางแผนทริปทะเลเทพา สงขลา การจัดงบทริปกลุ่มใหญ่ 12–24 คน
                และรายละเอียดที่ควรรู้ก่อนเข้าพักที่ {site.name}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article + Grid */}
        <section className="py-10 md:py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            {/* Featured Lead Card */}
            {featured && (
              <Link
                href={`/blog/${featured.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-sand-border bg-warm-white shadow-xs transition hover:border-ocean/35 hover:shadow-md md:grid-cols-[1.15fr_1fr]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand md:aspect-auto md:min-h-[320px]">
                  <Image
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    fill
                    priority
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 55vw, 100vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ocean px-3 py-1 text-xs font-semibold text-warm-white">
                    บทความแนะนำ
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      <span className="rounded-full bg-sand px-2.5 py-0.5 font-semibold text-ocean">
                        {featured.category}
                      </span>
                      <span>·</span>
                      <time dateTime={featured.publishedAt}>
                        {formatThaiDate(featured.publishedAt)}
                      </time>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        อ่าน {featured.readingMinutes} นาที
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold leading-snug text-ink transition group-hover:text-ocean md:text-2xl">
                      {featured.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {featured.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean">
                    อ่านบทความเต็ม
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )}

            {/* Other Articles Grid */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {restPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-sand-border bg-warm-white transition hover:border-ocean/35 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-muted">
                        <span className="rounded-full bg-sand px-2.5 py-0.5 font-semibold text-ocean">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readingMinutes} นาที
                        </span>
                      </div>
                      <h2 className="mt-2.5 text-base font-bold leading-snug text-ink transition group-hover:text-ocean sm:text-lg">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted sm:text-sm">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-sand-border/80 pt-3 text-xs">
                      <time dateTime={post.publishedAt} className="text-muted">
                        {formatThaiDate(post.publishedAt)}
                      </time>
                      <span className="inline-flex items-center gap-1 font-semibold text-ocean">
                        อ่านต่อ
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Booking CTA */}
            <div className="mt-12 rounded-3xl bg-ocean p-6 text-warm-white sm:p-8 md:flex md:items-center md:justify-between md:gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-gold">
                  Direct Owner Booking
                </p>
                <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">
                  พร้อมวางแผนเข้าพักพูลวิลล่าเทพา ติดทะเลแล้วหรือยัง?
                </h2>
                <p className="mt-1.5 text-sm text-sand/85">
                  เริ่มต้น ฿6,990/คืน (12 คน/หลัง · เหมา 2 หลังได้ 24 คน) รวมของฟรี 5 รายการครบทุกหลัง
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5 md:mt-0 md:shrink-0">
                <Link
                  href="/#booking"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-warm-white px-5 text-sm font-bold text-ocean transition hover:bg-sand"
                >
                  <Calculator className="h-4 w-4" />
                  คำนวณราคาวันพัก
                </Link>
                <a
                  href={site.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-line px-5 text-sm font-semibold text-white transition hover:bg-line-hover"
                >
                  <LineIcon className="h-4 w-4" />
                  ทัก LINE
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
