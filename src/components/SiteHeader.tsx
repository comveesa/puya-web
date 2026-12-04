"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X, Calculator } from "lucide-react";
import { site } from "@/data/site";
import { LineIcon } from "./BrandIcons";

const navLinks = [
  { href: "/#villas", label: "วิลล่า 1 & 2" },
  { href: "/#specs", label: "สเปก & ห้องนอน" },
  { href: "/#pricing", label: "ราคา & ของฟรี" },
  { href: "/#gallery", label: "แกลลอรี่" },
  { href: "/#location", label: "ที่ตั้ง" },
  { href: "/blog", label: "บทความ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (drawerRef.current?.contains(target) || buttonRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const handleMedia = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    mq.addEventListener("change", handleMedia);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
      mq.removeEventListener("change", handleMedia);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sand-border/70 bg-warm-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/#home"
          className="inline-flex -translate-y-[3px] items-baseline gap-1.5 leading-none tracking-wide text-ocean"
        >
          <span className="font-[family-name:var(--font-display)] text-[21px] font-bold leading-none tracking-wider">
            PUYA
          </span>
          <span className="text-[13.5px] font-medium leading-none text-muted">
            Beach Villa
          </span>
        </Link>

        <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 text-sm text-muted lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex h-10 items-center pt-[2px] font-medium leading-none transition-colors hover:text-ocean"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/#booking"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ocean/20 bg-sand px-4 text-sm font-semibold leading-none text-ocean transition hover:border-ocean/40 hover:bg-ocean-soft"
          >
            <Calculator className="h-4 w-4 shrink-0" />
            <span className="pt-[2px]">คำนวณราคา</span>
          </Link>
          <a
            href={site.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-line px-4 text-sm font-semibold leading-none text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-line-hover"
          >
            <LineIcon className="h-4 w-4 shrink-0" />
            <span className="pt-[2px]">จองผ่าน LINE</span>
          </a>
        </div>

        {/* Mobile Quick Price Shortcut + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#pricing"
            className="inline-flex h-9 items-center justify-center rounded-full border border-ocean/20 bg-sand px-3.5 text-xs font-semibold leading-none text-ocean transition hover:border-ocean/40 hover:bg-ocean-soft"
          >
            <span className="pt-[1px]">ดูราคา</span>
          </Link>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ocean transition hover:bg-sand"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={drawerRef}
          id="mobile-menu"
          className="border-t border-sand-border bg-warm-white shadow-xl lg:hidden"
        >
          <nav aria-label="เมนูมือถือ" className="mx-auto max-w-6xl px-4 py-4">
            <ul className="grid gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink transition hover:bg-sand hover:text-ocean"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-sand-border pt-4">
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-line px-4 text-sm font-semibold text-white"
              >
                <LineIcon className="h-4 w-4" />
                ทัก LINE
              </a>
              <a
                href={`tel:${site.phoneIntl}`}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-ocean/20 bg-sand px-4 text-sm font-semibold text-ocean"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
