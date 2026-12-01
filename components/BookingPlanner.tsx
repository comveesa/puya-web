"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BUSINESS } from "@/lib/business";
import {
  calcEstimate,
  composeLineMessage,
  VILLA_COUNT,
  VILLA_LABEL,
  type VillaChoice,
} from "@/lib/pricing";
import { LineIcon } from "./BookingCta";

const CHOICES: VillaChoice[] = ["villa1", "villa2", "both"];

/**
 * ฟอร์มวางแผนการเข้าพัก — เลือกวิลล่า/วันที่/จำนวนคน แล้วเรียบเรียงข้อความให้
 * ลูกค้า "คัดลอกข้อความ + เปิด LINE" (LINE บัญชีบุคคลใส่ข้อความล่วงหน้าทาง URL ไม่ได้)
 * การจองยังจบที่การคุยกับเจ้าของโดยตรง — ราคาบนหน้าเว็บเป็น "ประมาณการ" เท่านั้น
 */
export function BookingPlanner() {
  const [choice, setChoice] = useState<VillaChoice>("villa1");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(8);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");
  const [lastMessage, setLastMessage] = useState("");
  const copiedTimer = useRef<number | null>(null);

  /* เช็คอินย้อนหลังไม่ได้ — min = วันนี้ (คำนวณตอน hydrate ในเครื่องผู้ใช้, ไม่ fix วันตอน build) */
  const minCheckIn = useMemo(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }, []);

  const estimate = useMemo(
    () => calcEstimate(checkIn, checkOut, choice),
    [checkIn, checkOut, choice],
  );

  /* เคลียร์ timer รีเซ็ตสถานะ "คัดลอกแล้ว" ตอน unmount */
  useEffect(() => {
    return () => {
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    };
  }, []);

  const handleSend = async () => {
    if (!estimate) return;
    const message = composeLineMessage({
      choice,
      checkIn,
      checkOut,
      guests,
      estimate,
    });
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("ok");
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopyState("idle"), 3000);
    } catch {
      // clipboard ใช้ไม่ได้ (เช่น in-app webview กันสิทธิ์) — บอกผู้ใช้ชัด ๆ แล้วให้คัดลอกเองจากกล่องข้อความ
      setCopyState("fail");
      setLastMessage(message);
    }
    window.open(BUSINESS.lineUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-semibold leading-snug text-white md:text-5xl">
        พร้อมจองพูลวิลล่าเทพา ติดทะเลสงขลา
      </h2>
      <p className="mt-4 text-sand/85 md:text-lg">
        เลือกวิลล่าและวันที่ — ระบบเรียบเรียงข้อความให้พร้อม คัดลอกแล้วส่งหาเจ้าของผ่าน LINE ได้ทันที
      </p>

      <div data-reveal className="mx-auto mt-10 grid overflow-hidden rounded-2xl border border-beige bg-white text-left md:grid-cols-[1.3fr_1fr]">
        {/* ฟอร์ม */}
        <div className="p-6 md:p-8">
          <h3 className="text-lg font-semibold text-ink">เลือกการเข้าพักของคุณ</h3>

          <fieldset className="mt-6">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
              วิลล่า
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {CHOICES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChoice(c)}
                  aria-pressed={choice === c}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition ${
                    choice === c
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-beige text-stone-600 hover:border-charcoal/40"
                  }`}
                >
                  {VILLA_LABEL[c]}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
              วันเข้าพัก — วันออก
            </legend>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <label className="rounded-xl border border-beige px-4 py-2.5 text-sm text-ink">
                <span className="block text-[11px] tracking-wide text-stone-500">
                  วันเช็คอิน
                </span>
                <input
                  type="date"
                  value={checkIn}
                  min={minCheckIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-0.5 w-full bg-transparent outline-none"
                  aria-label="วันเช็คอิน"
                />
              </label>
              <label className="rounded-xl border border-beige px-4 py-2.5 text-sm text-ink">
                <span className="block text-[11px] tracking-wide text-stone-500">
                  วันเช็คเอาท์
                </span>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || undefined}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-0.5 w-full bg-transparent outline-none"
                  aria-label="วันเช็คเอาท์"
                />
              </label>
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
              จำนวนผู้เข้าพัก
            </legend>
            <div className="mt-2.5 inline-flex items-center gap-3 rounded-full border border-beige bg-white p-2">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label="ลดจำนวนผู้เข้าพัก"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-beige text-xl leading-none text-stone-700 transition hover:border-charcoal/30 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C33] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={guests <= 1}
              >
                −
              </button>
              <span
                aria-live="polite"
                className="min-w-20 px-2 text-center text-base font-semibold tabular-nums text-ink"
              >
                {guests}
                <span className="ml-1 text-sm font-normal text-stone-600">คน</span>
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(24, g + 1))}
                aria-label="เพิ่มจำนวนผู้เข้าพัก"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-beige text-xl leading-none text-stone-700 transition hover:border-charcoal/30 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C33] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={guests >= 24}
              >
                +
              </button>
            </div>
            <p className="mt-2 text-xs text-stone-500">
              สูงสุด 24 คน (จอง 2 หลังรวมกัน)
            </p>
          </fieldset>
        </div>

        {/* สรุปยอด */}
        <div className="flex flex-col justify-center bg-charcoal p-6 text-sand md:p-8">
          {estimate ? (
            <>
              <div className="flex justify-between text-sm text-sand/85">
                <span>ราคา {estimate.nights} คืน × {VILLA_COUNT[choice]} หลัง</span>
                <b className="font-semibold text-white">฿{estimate.total.toLocaleString("th-TH")}</b>
              </div>
              <div className="mt-3 flex justify-between border-t border-sand/25 pt-3 text-base">
                <span>ประมาณการทั้งหมด</span>
                <b className="text-2xl font-semibold text-white">
                  ฿{estimate.total.toLocaleString("th-TH")}
                </b>
              </div>
              <div className="mt-2 flex justify-between text-sm text-sand/85">
                <span>ค่ามัดจำ ({BUSINESS.depositPerVilla.toLocaleString("th-TH")} บาท × {VILLA_COUNT[choice]} หลัง)</span>
                <b className="font-semibold text-white">฿{estimate.deposit.toLocaleString("th-TH")}</b>
              </div>
            </>
          ) : (
            <p className="text-sm leading-relaxed text-sand/80">
              เลือกวันเช็คอิน–เช็คเอาท์เพื่อดูราคาประมาณการ
            </p>
          )}

          <button
            type="button"
            onClick={handleSend}
            disabled={!estimate}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A5C33] px-6 py-3.5 text-sm font-semibold text-white shadow transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LineIcon className="h-5 w-5" />
            คัดลอกข้อความ &amp; เปิด LINE
          </button>
          <p className="mt-2.5 text-center text-xs leading-relaxed text-sand/65">
            {copyState === "ok"
              ? "✔ คัดลอกแล้ว — กดวางในแชท LINE เพื่อส่งหาเจ้าของ"
              : copyState === "fail"
                ? "คัดลอกอัตโนมัติไม่สำเร็จ — กดค้างที่กล่องข้อความด้านล่างเพื่อคัดลอก แล้ววางในแชท LINE"
                : "ราคาเป็นประมาณการ — เงื่อนไขจริงยืนยันกับเจ้าของในแชท"}
          </p>
          {copyState === "fail" && (
            <textarea
              readOnly
              value={lastMessage}
              rows={7}
              onClick={(e) => e.currentTarget.select()}
              aria-label="ข้อความจองสำหรับคัดลอกด้วยตนเอง"
              className="mt-2 w-full rounded-xl border border-sand/40 bg-white/10 p-3 text-left text-xs leading-relaxed text-sand"
            />
          )}

          <a
            href={`tel:${BUSINESS.phoneIntl}`}
            className="mt-4 text-center text-sm font-medium text-white underline decoration-sand/40 underline-offset-4 transition hover:decoration-sand"
          >
            หรือโทร {BUSINESS.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
