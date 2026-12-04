import { ChevronDown } from "lucide-react";
import { site } from "@/data/site";

export function FaqSection() {
  return (
    <section id="faq" className="bg-sand py-14 md:py-22">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div data-reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
            Essential FAQ
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-3xl">
            เงื่อนไขและคำถามที่พบบ่อย
          </h2>
          <p className="mt-2 text-sm text-muted">
            สรุปเฉพาะข้อมูลสำคัญก่อนตัดสินใจจอง — หากมีข้อสงสัยเพิ่มเติมทักถามเจ้าของผ่าน LINE ได้ตลอดครับ
          </p>
        </div>

        <div data-reveal className="mt-7 divide-y divide-sand-border rounded-3xl border border-sand-border bg-warm-white">
          {site.faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink transition hover:text-ocean sm:px-6 sm:text-[15px]">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-ocean transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm leading-relaxed text-muted sm:px-6">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
