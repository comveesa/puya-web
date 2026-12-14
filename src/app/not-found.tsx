import Link from "next/link";
import { ArrowLeft, BookOpen, Phone } from "lucide-react";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { LineIcon } from "@/components/BrandIcons";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[75svh] items-center justify-center bg-warm-white px-4 pt-24 pb-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-sand-border bg-sand/70 p-8 text-center sm:p-10">
          <p className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-wider text-ocean">
            404
          </p>
          <h1 className="mt-3 text-2xl font-bold text-ink">
            ไม่พบหน้าที่คุณต้องการ
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            ลิงก์นี้อาจถูกย้ายหรือพิมพ์ไม่ถูกต้อง — สามารถกลับไปหน้าแรกของ{" "}
            {site.name} เพื่อดูราคา สเปกบ้านพัก หรือทักหาเจ้าของได้ทันทีครับ
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ocean px-5 text-sm font-semibold text-warm-white transition hover:bg-ocean-deep"
            >
              <ArrowLeft className="h-4 w-4" />
              กลับหน้าแรก
            </Link>
            <Link
              href="/blog"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ocean/25 bg-warm-white px-5 text-sm font-semibold text-ocean transition hover:bg-ocean-soft"
            >
              <BookOpen className="h-4 w-4" />
              อ่านบทความเที่ยวเทพา
            </Link>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4 border-t border-sand-border pt-4 text-xs font-semibold">
            <a
              href={site.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-line hover:underline"
            >
              <LineIcon className="h-4 w-4" />
              ทัก LINE: {site.lineId}
            </a>
            <a
              href={`tel:${site.phoneIntl}`}
              className="inline-flex items-center gap-1 text-ocean hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.phone}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
