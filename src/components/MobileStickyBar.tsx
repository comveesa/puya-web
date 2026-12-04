"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calculator, Phone, Tag } from "lucide-react";
import { site } from "@/data/site";
import { LineIcon } from "./BrandIcons";

export function MobileStickyBar() {
  const [inBooking, setInBooking] = useState(false);

  useEffect(() => {
    const bookingEl = document.getElementById("booking");
    if (!bookingEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInBooking(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(bookingEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="region"
      aria-label="แถบทางลัดการจองบนมือถือ"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-sand-border/90 bg-warm-white/95 px-3 pt-2 pb-[calc(0.55rem+env(safe-area-inset-bottom))] shadow-[0_-10px_28px_rgba(13,59,89,0.10)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-[1.5fr_1fr_0.82fr] gap-2">
        <Link
          href={inBooking ? "/#pricing" : "/#booking"}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ocean px-3 text-white shadow-sm transition active:scale-[0.98]"
        >
          {inBooking ? (
            <>
              <Tag className="h-4 w-4 shrink-0 text-sun-gold" />
              <div className="text-left leading-tight">
                <span className="block text-[12.5px] font-semibold">ดูเทียบราคา</span>
                <span className="block text-[10px] text-white/75">฿6,990 / ฿7,990</span>
              </div>
            </>
          ) : (
            <>
              <Calculator className="h-4 w-4 shrink-0 text-sun-gold" />
              <div className="text-left leading-tight">
                <span className="block text-[12.5px] font-semibold">คำนวณราคา / จอง</span>
                <span className="block text-[10px] text-white/75">เริ่มต้น ฿6,990/คืน</span>
              </div>
            </>
          )}
        </Link>

        <a
          href={site.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-line px-2.5 text-[13px] font-semibold text-white shadow-sm transition active:scale-[0.98]"
        >
          <LineIcon className="h-4 w-4 shrink-0" />
          <span>LINE</span>
        </a>

        <a
          href={`tel:${site.phoneIntl}`}
          className="flex h-12 items-center justify-center gap-1 rounded-xl border border-ocean/20 bg-sand px-2 text-[13px] font-semibold text-ocean transition active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>โทร</span>
        </a>
      </div>
    </div>
  );
}
