"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Copy,
  Info,
  Minus,
  Phone,
  Plus,
  Sparkles,
} from "lucide-react";
import { site } from "@/data/site";
import { LineIcon } from "./BrandIcons";

type VillaChoice = "villa1" | "villa2" | "both";

const VILLA_COUNT: Record<VillaChoice, number> = {
  villa1: 1,
  villa2: 1,
  both: 2,
};

const VILLA_LABELS: Record<VillaChoice, string> = {
  villa1: "พูลวิลล่า 1",
  villa2: "พูลวิลล่า 2",
  both: "เหมา 2 หลัง (24 คน)",
};

const VILLA_LINE_LABELS: Record<VillaChoice, string> = {
  villa1: "พูลวิลล่า 1",
  villa2: "พูลวิลล่า 2",
  both: "พูลวิลล่า 1 + พูลวิลล่า 2",
};

const CHOICES: VillaChoice[] = ["villa1", "villa2", "both"];

function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

function toIsoDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function getNextWeekday(targetDay: number, from: Date): Date {
  const diff = (targetDay - from.getDay() + 7) % 7;
  return addDays(from, diff === 0 ? 7 : diff);
}

const thbFormat = new Intl.NumberFormat("th-TH");
const thDateFormat = new Intl.DateTimeFormat("th-TH", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function BookingPlanner() {
  const [choice, setChoice] = useState<VillaChoice>("villa1");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(8);
  const [autoSwitchedNotice, setAutoSwitchedNotice] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");
  const [fallbackText, setFallbackText] = useState("");
  const timerRef = useRef<number | null>(null);

  const todayDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayIso = useMemo(() => toIsoDate(todayDate), [todayDate]);

  // Quick date presets for instant 1-tap calculation on mobile
  const quickPresets = useMemo(() => {
    const nextSun = getNextWeekday(0, todayDate);
    const nextFri = getNextWeekday(5, todayDate);
    const nextSat = getNextWeekday(6, todayDate);
    return [
      {
        id: "weekday-1n",
        label: "วันธรรมดา 1 คืน",
        inDate: toIsoDate(nextSun),
        outDate: toIsoDate(addDays(nextSun, 1)),
      },
      {
        id: "fri-1n",
        label: "ศุกร์–เสาร์ 1 คืน",
        inDate: toIsoDate(nextFri),
        outDate: toIsoDate(addDays(nextFri, 1)),
      },
      {
        id: "sat-1n",
        label: "เสาร์–อาทิตย์ 1 คืน",
        inDate: toIsoDate(nextSat),
        outDate: toIsoDate(addDays(nextSat, 1)),
      },
      {
        id: "weekend-2n",
        label: "ศุกร์–อาทิตย์ 2 คืน",
        inDate: toIsoDate(nextFri),
        outDate: toIsoDate(addDays(nextFri, 2)),
      },
    ];
  }, [todayDate]);

  const estimate = useMemo(() => {
    const start = parseIsoDate(checkIn);
    const end = parseIsoDate(checkOut);
    if (!start || !end) return null;

    const nights = Math.round((end.getTime() - start.getTime()) / 86_400_000);
    if (nights <= 0) return null;

    const villas = VILLA_COUNT[choice];
    const weekdayPrice =
      site.pricing.find((p) => p.id === "weekday")?.price ?? 6990;
    const weekendPrice =
      site.pricing.find((p) => p.id === "weekend")?.price ?? 7990;

    let weekdayNights = 0;
    let weekendNights = 0;
    let total = 0;

    for (let i = 0; i < nights; i++) {
      const current = addDays(start, i);
      const dayOfWeek = current.getDay(); // 5 = Fri, 6 = Sat
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        weekendNights += 1;
        total += weekendPrice * villas;
      } else {
        weekdayNights += 1;
        total += weekdayPrice * villas;
      }
    }

    return {
      nights,
      weekdayNights,
      weekendNights,
      villas,
      weekdayPrice,
      weekendPrice,
      total,
      perPerson: Math.ceil(total / Math.max(1, guests)),
      deposit: site.depositPerVilla * villas,
    };
  }, [checkIn, checkOut, choice, guests]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleGuestChange = (nextGuests: number) => {
    const clamped = Math.max(1, Math.min(site.maxCapacityBoth, nextGuests));
    setGuests(clamped);
    if (clamped > site.capacityPerVilla && choice !== "both") {
      setChoice("both");
      setAutoSwitchedNotice(true);
    } else if (clamped <= site.capacityPerVilla) {
      setAutoSwitchedNotice(false);
    }
  };

  const handleChoiceSelect = (nextChoice: VillaChoice) => {
    setChoice(nextChoice);
    if (nextChoice !== "both" && guests > site.capacityPerVilla) {
      setGuests(site.capacityPerVilla);
    }
    setAutoSwitchedNotice(false);
  };

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    const inD = parseIsoDate(val);
    const outD = parseIsoDate(checkOut);
    if (inD && (!outD || outD <= inD)) {
      setCheckOut(toIsoDate(addDays(inD, 1)));
    }
  };

  const buildBookingMessage = () => {
    if (!estimate) return "";
    const inD = parseIsoDate(checkIn);
    const outD = parseIsoDate(checkOut);
    return [
      "สวัสดีครับ/ค่ะ สนใจจอง PUYA Beach Villa",
      `• วิลล่า: ${VILLA_LINE_LABELS[choice]}`,
      `• เช็คอิน: ${inD ? thDateFormat.format(inD) : checkIn}`,
      `• เช็คเอาท์: ${outD ? thDateFormat.format(outD) : checkOut} (${estimate.nights} คืน)`,
      `• ผู้เข้าพัก: ${guests} คน`,
      `• ราคาประมาณการ: ${thbFormat.format(estimate.total)} บาท (เฉลี่ย ~${thbFormat.format(estimate.perPerson)} บาท/คน)`,
      `• ค่ามัดจำ: ${thbFormat.format(estimate.deposit)} บาท`,
      "ขอสอบถามวันว่างและรายละเอียดการจองครับ/ค่ะ",
    ].join("\n");
  };

  const handleCopyMessage = () => {
    if (!estimate) return;
    const msg = buildBookingMessage();
    if (!navigator.clipboard?.writeText) {
      setCopyState("fail");
      setFallbackText(msg);
      return;
    }
    navigator.clipboard
      .writeText(msg)
      .then(() => {
        setCopyState("ok");
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopyState("idle"), 4000);
      })
      .catch(() => {
        setCopyState("fail");
        setFallbackText(msg);
      });
  };

  return (
    <section id="booking" className="bg-sand py-14 md:py-22">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div data-reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
            Instant Price Calculator &amp; Direct Booking
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-4xl">
            คำนวณราคาและจองพูลวิลล่า เทพา ติดทะเล ผ่าน LINE
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            เลือกวันที่และจำนวนคน ระบบคำนวณราคาแยกวันธรรมดา–สุดสัปดาห์ พร้อมสรุปข้อความให้ส่งหาเจ้าของได้ในคลิกเดียว
          </p>
        </div>

        <div
          data-reveal
          className="mt-8 grid overflow-hidden rounded-3xl border border-sand-border bg-warm-white shadow-[0_14px_38px_rgba(13,59,89,0.08)] md:grid-cols-[1.25fr_1fr]"
        >
          {/* Left Form Panel */}
          <div className="p-5 sm:p-7 md:p-8">
            <h3 className="text-base font-bold text-ink sm:text-lg">
              1. เลือกรายละเอียดการเข้าพัก
            </h3>

            {/* Villa Choice */}
            <fieldset className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  เลือกวิลล่า
                </legend>
                <span className="text-[11px] font-medium text-ocean-mid">
                  หลัง 1 และ 2 สเปกเหมือนกัน
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {CHOICES.map((c) => {
                  const active = choice === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleChoiceSelect(c)}
                      aria-pressed={active}
                      className={`min-h-[44px] cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-semibold transition sm:text-[13px] ${
                        active
                          ? "border-ocean bg-ocean text-warm-white shadow-xs"
                          : "border-sand-border bg-warm-white text-ink hover:border-ocean/40 hover:bg-sand/60"
                      }`}
                    >
                      {VILLA_LABELS[c]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Quick Date Presets */}
            <div className="mt-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                <Sparkles className="h-3.5 w-3.5 text-sun-gold" />
                เลือกวันลัด (แตะเพื่อดูราคาทันที)
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {quickPresets.map((preset) => {
                  const isSelected =
                    checkIn === preset.inDate && checkOut === preset.outDate;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setCheckIn(preset.inDate);
                        setCheckOut(preset.outDate);
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-center text-xs font-medium transition sm:rounded-full sm:py-1.5 ${
                        isSelected
                          ? "border-ocean bg-ocean-soft font-semibold text-ocean"
                          : "border-sand-border bg-sand/70 text-ink hover:border-ocean/35"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date Pickers */}
            <fieldset className="mt-4">
              <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                วันเช็คอิน — วันเช็คเอาท์
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <label className="rounded-xl border border-sand-border bg-sand/40 px-3 py-2.5 focus-within:border-ocean focus-within:bg-warm-white">
                  <span className="flex items-center gap-1 text-[11px] font-medium text-muted">
                    <CalendarDays className="h-3 w-3 text-ocean" />
                    เช็คอิน (14:00)
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    min={todayIso}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    aria-label="วันเช็คอิน"
                    className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none"
                  />
                </label>

                <label className="rounded-xl border border-sand-border bg-sand/40 px-3 py-2.5 focus-within:border-ocean focus-within:bg-warm-white">
                  <span className="flex items-center gap-1 text-[11px] font-medium text-muted">
                    <CalendarDays className="h-3 w-3 text-ocean" />
                    เช็คเอาท์ (11:00)
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || todayIso}
                    onChange={(e) => setCheckOut(e.target.value)}
                    aria-label="วันเช็คเอาท์"
                    className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none"
                  />
                </label>
              </div>
            </fieldset>

            {/* Guest Stepper with Smart Auto-Sync */}
            <fieldset className="mt-5">
              <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                จำนวนผู้เข้าพัก
              </legend>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-sand-border bg-warm-white p-1.5">
                  <button
                    type="button"
                    onClick={() => handleGuestChange(guests - 1)}
                    disabled={guests <= 1}
                    aria-label="ลดจำนวนผู้เข้าพัก"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-sand-border text-ink transition hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-20 text-center text-base font-bold tabular-nums text-ink"
                  >
                    {guests}{" "}
                    <span className="text-sm font-normal text-muted">คน</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleGuestChange(guests + 1)}
                    disabled={guests >= site.maxCapacityBoth}
                    aria-label="เพิ่มจำนวนผู้เข้าพัก"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-sand-border text-ink transition hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <span className="text-xs text-muted">
                  1 หลังรับ 12 คน · 2 หลังรับสูงสุด 24 คน
                </span>
              </div>

              {autoSwitchedNotice && (
                <p
                  role="status"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-ocean-soft px-3 py-1.5 text-xs font-medium text-ocean"
                >
                  <Info className="h-3.5 w-3.5 shrink-0" />
                  ปรับเป็นเหมา 2 หลังอัตโนมัติ (รองรับ 13–24 คน)
                </p>
              )}
            </fieldset>
          </div>

          {/* Right Live Price Summary Panel (Deep Ocean Blue) */}
          <div className="flex flex-col justify-between bg-ocean p-5 text-warm-white sm:p-7 md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun-gold">
                2. สรุปราคาประมาณการ
              </p>

              {estimate ? (
                <div className="mt-4 space-y-2.5 text-sm">
                  {estimate.weekdayNights > 0 && (
                    <div className="flex justify-between text-sand/85">
                      <span>
                        อา.–พฤ. ({estimate.weekdayNights} คืน ×{" "}
                        {estimate.villas} หลัง)
                      </span>
                      <span className="font-semibold tabular-nums text-warm-white">
                        ฿
                        {thbFormat.format(
                          estimate.weekdayNights *
                            estimate.weekdayPrice *
                            estimate.villas
                        )}
                      </span>
                    </div>
                  )}

                  {estimate.weekendNights > 0 && (
                    <div className="flex justify-between text-sand/85">
                      <span>
                        ศ.–ส. ({estimate.weekendNights} คืน × {estimate.villas}{" "}
                        หลัง)
                      </span>
                      <span className="font-semibold tabular-nums text-warm-white">
                        ฿
                        {thbFormat.format(
                          estimate.weekendNights *
                            estimate.weekendPrice *
                            estimate.villas
                        )}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-white/20 pt-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sand/90">รวมทั้งหมด</span>
                      <strong className="text-3xl font-extrabold tabular-nums text-warm-white">
                        ฿{thbFormat.format(estimate.total)}
                      </strong>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-xs text-sand/80">
                      <span>หาร {guests} คน เฉลี่ยประมาณ</span>
                      <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-semibold tabular-nums text-sun-gold">
                        ~฿{thbFormat.format(estimate.perPerson)} / คน
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between rounded-xl bg-ocean-deep/55 px-3.5 py-2.5 text-xs text-sand/90">
                    <span>
                      ค่ามัดจำ ({thbFormat.format(site.depositPerVilla)} ×{" "}
                      {estimate.villas} หลัง)
                    </span>
                    <strong className="font-bold tabular-nums text-warm-white">
                      ฿{thbFormat.format(estimate.deposit)}
                    </strong>
                  </div>
                </div>
              ) : (
                <div className="mt-4 rounded-2xl border border-white/15 bg-white/6 p-4 text-sm leading-relaxed text-sand/85">
                  เลือกวันเช็คอิน–เช็คเอาท์ หรือแตะ{" "}
                  <strong className="text-warm-white">ปุ่มวันลัด</strong>{" "}
                  ด้านซ้ายเพื่อคำนวณราคารวมและราคาหารต่อคนทันที
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              {estimate ? (
                <>
                  <a
                    href={site.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCopyMessage}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-line px-5 text-sm font-bold text-white shadow-md transition hover:bg-line-hover"
                  >
                    {copyState === "ok" ? (
                      <>
                        <Check className="h-4 w-4" />
                        คัดลอกแล้ว · เปิด LINE ส่งได้เลย
                      </>
                    ) : (
                      <>
                        <LineIcon className="h-4 w-4" />
                        คัดลอกข้อความ &amp; เปิด LINE
                      </>
                    )}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-semibold text-warm-white transition hover:bg-white/15"
                  >
                    {copyState === "ok" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sun-gold" />
                        คัดลอกข้อความแล้ว
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        คัดลอกข้อความอย่างเดียว
                      </>
                    )}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-line px-5 text-sm font-bold text-white opacity-45 shadow-md"
                >
                  <LineIcon className="h-4 w-4" />
                  คัดลอกข้อความ &amp; เปิด LINE
                </button>
              )}

              {!estimate && (
                <a
                  href={site.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-semibold text-warm-white transition hover:bg-white/18"
                >
                  <LineIcon className="h-4 w-4" />
                  หรือทัก LINE สอบถามวันว่างทันที (ID: {site.lineId})
                </a>
              )}

              {copyState === "fail" && fallbackText && (
                <div className="space-y-1">
                  <p className="flex items-center gap-1 text-[11px] text-sun-gold">
                    <Copy className="h-3 w-3" />
                    กดค้างเพื่อคัดลอกข้อความด้านล่างแล้ววางในแชท LINE
                  </p>
                  <textarea
                    readOnly
                    value={fallbackText}
                    rows={6}
                    onClick={(e) => e.currentTarget.select()}
                    aria-label="ข้อความจองสำหรับคัดลอกด้วยตนเอง"
                    className="w-full rounded-xl border border-white/25 bg-ocean-deep/70 p-2.5 text-xs leading-relaxed text-sand"
                  />
                </div>
              )}

              <a
                href={`tel:${site.phoneIntl}`}
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 text-sm font-medium text-sand/90 transition hover:text-warm-white"
              >
                <Phone className="h-4 w-4 text-sun-gold" />
                หรือโทรคุยกับเจ้าของโดยตรง {site.phone}
              </a>

              <p className="text-center text-[11px] leading-relaxed text-sand/70">
                *คืนวันศุกร์–เสาร์ และคืนก่อนวันหยุดนักขัตฤกษ์คิดเรท ฿7,990/หลัง/คืน
                — ยืนยันวันว่างและยอดจริงกับเจ้าของในแชท
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
