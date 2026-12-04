import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export function BlogPreviewSection() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="bg-warm-white py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div
          data-reveal
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
              Thepha Travel Guide
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-3xl">
              คู่มือเที่ยวทะเลเทพา &amp; เคล็ดลับพักพูลวิลล่า
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              รวมคำแนะนำวางแผนทริปกลุ่มใหญ่ การแบ่งงบ และเช็กลิสต์ก่อนออกเดินทาง
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-ocean/20 bg-sand px-4 py-2 text-xs font-semibold text-ocean transition hover:border-ocean/40 hover:bg-ocean-soft sm:self-auto"
          >
            ดูบทความทั้งหมด ({blogPosts.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="mt-3 text-[11px] font-medium text-ocean-mid md:hidden">
          เลื่อนอ่านบทความแนะนำ →
        </p>

        <div
          data-reveal
          className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:mt-7 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        >
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-sand-border bg-warm-white transition hover:border-ocean/35 hover:shadow-sm md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 82vw"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span className="rounded-full bg-sand px-2.5 py-0.5 font-semibold text-ocean">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingMinutes} นาที
                    </span>
                  </div>
                  <h3 className="mt-2.5 line-clamp-2 text-[15px] font-bold leading-snug text-ink transition group-hover:text-ocean sm:text-base">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-ocean">
                  อ่านบทความ
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
