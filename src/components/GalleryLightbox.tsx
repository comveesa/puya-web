"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryImage } from "@/data/site";

type CategoryKey = "all" | GalleryImage["category"];

const CATEGORY_LABELS: Record<CategoryKey, string> = {
  all: "ทั้งหมด",
  pool: "สระ & สไลเดอร์",
  bedroom: "ห้องนอน",
  interior: "ครัว & ภายใน",
  seaview: "วิวทะเล & บรรยากาศ",
};

const CATEGORIES: CategoryKey[] = [
  "all",
  "pool",
  "bedroom",
  "interior",
  "seaview",
];

function getThumbUrl(src: string, width: 480 | 960): string {
  const file = src.split("/").pop() ?? "";
  const stem = file.replace(/\.[^.]+$/, "");
  return `/images/thumbs/${stem}-${width}.webp`;
}

export function GalleryLightbox({ images }: { images: GalleryImage[] }) {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const filtered = useMemo(
    () =>
      category === "all"
        ? images
        : images.filter((img) => img.category === category),
    [images, category]
  );

  const count = filtered.length;

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((idx) => (idx === null ? null : (idx + delta + count) % count));
    },
    [count]
  );

  const close = useCallback(() => setVisible(false), []);

  const isOpen = activeIndex !== null;
  const activeImage = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || !visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, visible, close, step]);

  useEffect(() => {
    if (!isOpen || !visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen, visible]);

  const handleAnimationEnd = useCallback(() => {
    if (!visible) setActiveIndex(null);
  }, [visible]);

  return (
    <section id="gallery" className="bg-warm-white py-14 md:py-22">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div data-reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
            Real Atmosphere
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-4xl">
            ภาพบรรยากาศจริงจาก PUYA Beach Villa
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted md:text-base">
            แตะที่ภาพเพื่อขยายดูรายละเอียด สระว่ายน้ำ ห้องนอน ครัว และวิวทะเลเทพา
          </p>
        </div>

        {/* Category Filters (Smooth horizontal scroll on mobile) */}
        <div
          role="group"
          aria-label="กรองรูปแกลลอรี่ตามหมวด"
          className="-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                  setVisible(false);
                }}
                aria-pressed={active}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "border-ocean bg-ocean text-warm-white shadow-xs"
                    : "border-sand-border bg-sand/60 text-muted hover:border-ocean/40 hover:text-ocean"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Bento Gallery Grid */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:auto-rows-[155px] md:gap-3">
          {filtered.map((img, idx) => {
            const isHeroTile = idx === 0;
            return (
              <figure
                key={img.src}
                className={`group relative overflow-hidden rounded-2xl border border-sand-border/60 bg-sand ${
                  isHeroTile ? "col-span-2 row-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setVisible(true);
                  }}
                  aria-label={`ขยายภาพที่ ${idx + 1} จาก ${count}: ${img.alt}`}
                  className="block h-full w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ocean"
                >
                  <div
                    className={`relative ${
                      isHeroTile
                        ? "h-full min-h-[230px] md:min-h-0"
                        : "h-[125px] md:h-full"
                    }`}
                  >
                    <img
                      src={getThumbUrl(img.src, isHeroTile ? 960 : 480)}
                      srcSet={`${getThumbUrl(img.src, 480)} 480w, ${getThumbUrl(img.src, 960)} 960w`}
                      alt={img.alt}
                      sizes={
                        isHeroTile
                          ? "(min-width: 768px) 50vw, 100vw"
                          : "(min-width: 768px) 25vw, 50vw"
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    {isHeroTile && (
                      <p
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-ocean-deep/80 to-transparent px-4 pb-3 pt-10 text-left text-xs leading-relaxed text-warm-white"
                      >
                        {img.alt}
                      </p>
                    )}
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Swipeable Lightbox */}
      {isOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="แกลลอรี่ภาพถ่ายขนาดใหญ่"
          onClick={close}
          onAnimationEnd={handleAnimationEnd}
          className={`fixed inset-0 z-[100] flex h-dvh flex-col bg-ocean-deep/95 backdrop-blur-md ${
            visible ? "lb-fade" : "lb-fade-out"
          }`}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="ปิดหน้าต่างภาพ"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ocean-deep/60 text-warm-white backdrop-blur transition hover:bg-ocean-deep md:right-6 md:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              const t = e.changedTouches[0];
              touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const t = e.changedTouches[0];
              const start = touchStartRef.current;
              if (start) {
                const dx = t.clientX - start.x;
                const dy = t.clientY - start.y;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
                  step(dx < 0 ? 1 : -1);
                }
              }
              touchStartRef.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="ภาพก่อนหน้า"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ocean-deep/60 text-warm-white backdrop-blur transition hover:bg-ocean-deep md:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <figure key={activeImage.src} className="lb-zoom relative h-full w-full">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                className="object-contain"
                sizes="90vw"
                priority
                draggable={false}
              />
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="ภาพถัดไป"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ocean-deep/60 text-warm-white backdrop-blur transition hover:bg-ocean-deep md:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            className="shrink-0 pb-6 pt-3 text-center sm:pb-7"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mx-auto max-w-2xl px-6 text-sm leading-relaxed text-sand/90">
              {activeImage.alt}
            </p>
            <p className="mt-1.5 text-xs tabular-nums text-sand/60">
              {activeIndex + 1} / {count}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
