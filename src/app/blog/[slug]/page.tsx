import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  Phone,
  Sparkles,
} from "lucide-react";
import { blogPosts, formatThaiDate, getBlogPostBySlug } from "@/data/blog";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { LineIcon } from "@/components/BrandIcons";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const url = `${site.url}/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url,
      type: "article",
      locale: "th_TH",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [
        {
          url: post.coverImage,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleUrl = `${site.url}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${site.url}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "th-TH",
    mainEntityOfPage: articleUrl,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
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
        name: "บทความ",
        item: `${site.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="bg-warm-white pt-16">
        <article className="mx-auto max-w-3xl px-4 py-8 md:px-6 md:py-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
          >
            <Link href="/" className="transition hover:text-ocean">
              หน้าแรก
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="transition hover:text-ocean">
              บทความ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="line-clamp-1 font-medium text-ocean">{post.category}</span>
          </nav>

          {/* Header Meta */}
          <header className="mt-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <span className="rounded-full bg-ocean-soft px-3 py-1 font-semibold text-ocean">
                {post.category}
              </span>
              <time dateTime={post.publishedAt}>
                เผยแพร่ {formatThaiDate(post.publishedAt)}
              </time>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                อ่าน {post.readingMinutes} นาที
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug text-ink sm:text-3xl md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {post.excerpt}
            </p>
          </header>

          {/* Cover Image */}
          <figure className="mt-6 overflow-hidden rounded-3xl border border-sand-border bg-sand">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 768px) 768px, 100vw"
              />
            </div>
            <figcaption className="px-4 py-2.5 text-xs text-muted">
              {post.coverAlt}
            </figcaption>
          </figure>

          {/* Key Takeaways Box */}
          <aside className="mt-7 rounded-2xl border border-ocean/15 bg-sand p-5">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-ocean">
              <Sparkles className="h-4 w-4 text-sun-gold" />
              สรุปประเด็นสำคัญในบทความนี้
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
              {post.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Article Body */}
          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15px] leading-[1.85] text-ink/90 sm:text-base"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 rounded-2xl border border-sand-border bg-warm-white p-4 sm:p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink sm:text-[15px]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="rounded-2xl border border-sun-gold/40 bg-sun-gold-soft/75 p-4 sm:p-5">
                    <p className="text-sm font-bold text-ocean">
                      {section.callout.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/90">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Internal Links & Direct Booking CTA */}
          <div className="mt-10 rounded-3xl bg-ocean p-6 text-warm-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-gold">
              PUYA Beach Villa · Thepha, Songkhla
            </p>
            <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">
              {post.ctaHeadline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-sand/85">
              {post.ctaSubtext}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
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
                จองผ่าน LINE
              </a>
              <a
                href={`tel:${site.phoneIntl}`}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-warm-white transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/15 pt-4 text-xs text-sand/80">
              <Link href="/#villas" className="underline underline-offset-4 hover:text-warm-white">
                ดูพูลวิลล่า 1 &amp; 2
              </Link>
              <Link href="/#specs" className="underline underline-offset-4 hover:text-warm-white">
                ดูสเปกและห้องนอน
              </Link>
              <Link href="/#pricing" className="underline underline-offset-4 hover:text-warm-white">
                เทียบราคา ฿6,990 / ฿7,990
              </Link>
            </div>
          </div>

          {/* Back to blog */}
          <div className="mt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean transition hover:text-ocean-deep"
            >
              <ArrowLeft className="h-4 w-4" />
              กลับไปหน้ารวมบทความทั้งหมด
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        <section className="border-t border-sand-border bg-sand/70 py-12">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="text-xl font-bold text-ink md:text-2xl">
              บทความอื่นที่น่าสนใจ
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sand-border bg-warm-white transition hover:border-ocean/35"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 640px) 33vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="text-[11px] font-semibold text-ocean-mid">
                        {rel.category}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-ink group-hover:text-ocean">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ocean">
                      อ่านต่อ
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
