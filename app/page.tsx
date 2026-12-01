import Image from "next/image";
import dynamic from "next/dynamic";
import { BUSINESS, BUSINESS_ADDRESS_FULL, FAQ_ITEMS } from "@/lib/business";
import { BookingCta, BookLineButton } from "@/components/BookingCta";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyBookBar } from "@/components/StickyBookBar";
import { SiteFooter } from "@/components/SiteFooter";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { ScrollReveal } from "@/components/ScrollReveal";

const HOME_BADGES = [
  "จองตรงกับเจ้าของ",
  `รับ ${BUSINESS.capacity} คน/หลัง`,
  `สระ ${BUSINESS.poolSize} + สไลเดอร์`,
];

/** BookingPlanner แยก chunk จาก main bundle — ssr คงเดิม (HTML prerender ครบ, no-JS safe) */
const BookingPlanner = dynamic(() =>
  import("@/components/BookingPlanner").then((m) => m.BookingPlanner),
);

const VILLA_STATS = [
  { n: "2", label: "หลังพูลวิลล่าส่วนตัว" },
  { n: "3", label: "ห้องนอน · 3 ห้องน้ำ" },
  { n: "12", label: "คนต่อหลัง" },
  { n: "3×6", label: "เมตร สระว่ายน้ำ" },
];

const VILLA_FEATURES = [
  "สระว่ายน้ำส่วนตัว 3×6 ม. + สไลเดอร์",
  "ห้องปาร์ตี้ + คาราโอเกะ · สมาร์ท TV 55 นิ้ว",
  "โต๊ะพูล 7 ฟุต",
  "ห้องครัวอุปกรณ์ครบ (แยกชุดพุทธ/มุสลิม)",
  "โซนปิ้งย่าง BBQ ริมวิวทะเล",
  "แอร์ทั้งหลัง (ยกเว้นห้องครัว) · ที่จอดรถ",
];

/** JSON-LD — ข้อมูลธุรกิจจริงเท่านั้น (ไม่มีรีวิว/คะแนนแต่งขึ้น) */
const LODGING_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${BUSINESS.url}/#lodging`,
  name: BUSINESS.name,
  alternateName: BUSINESS.nameTh,
  description: BUSINESS.description,
  url: BUSINESS.url,
  image: Array.from(
    new Set([
      `${BUSINESS.url}${BUSINESS.heroImage}`,
      ...BUSINESS.gallery.slice(0, 3).map((img) => `${BUSINESS.url}${img.src}`),
    ]),
  ),
  telephone: BUSINESS.phoneIntl,
  // LINE ID จริงของเจ้าของ — ใช้ยืนยันช่องทางจองตรง
  sameAs: [BUSINESS.facebook, BUSINESS.tiktok, BUSINESS.lineUrl, BUSINESS.googleMapsUrl],
  hasMap: BUSINESS.googleMapsUrl,
  additionalProperty: [
    { "@type": "PropertyValue", name: "LINE ID", value: BUSINESS.lineId },
    { "@type": "PropertyValue", name: "จำนวนผู้เข้าพักสูงสุดต่อหลัง", value: BUSINESS.capacity },
  ],
  priceRange: "฿6,990–฿7,990 ต่อคืน",
  currenciesAccepted: "THB",
  checkinTime: "14:00",
  checkoutTime: "11:00",
  numberOfRooms: BUSINESS.bedrooms,
  maximumAttendeeCapacity: BUSINESS.capacity * BUSINESS.villas,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.district,
    addressRegion: "สงขลา",
    postalCode: BUSINESS.address.postcode,
    addressCountry: BUSINESS.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Private Swimming Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Water Slide", value: true },
    { "@type": "LocationFeatureSpecification", name: "Karaoke", value: true },
    { "@type": "LocationFeatureSpecification", name: "Pool Table", value: true },
    { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
    { "@type": "LocationFeatureSpecification", name: "Halal-friendly Kitchen", value: true },
    { "@type": "LocationFeatureSpecification", name: "BBQ Area", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  ],
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

function VillaCard({
  title,
  image,
}: {
  title: string;
  image: { src: string; alt: string };
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-beige bg-white">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <div className="flex grow flex-col p-6 md:p-8">
        <h3 className="text-2xl font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-stone-600">
          3 ห้องนอน · 3 ห้องน้ำ · รับ {BUSINESS.capacity} คน
        </p>
        <ul className="mt-5 space-y-2.5 text-[15px] text-stone-700">
          {VILLA_FEATURES.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span aria-hidden className="mt-1 text-[#0A5C33]">
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-stone-600">
          เริ่มต้น{" "}
          <b className="font-display text-xl text-ink">
            ฿{BUSINESS.pricing[0].price.toLocaleString("th-TH")}
          </b>{" "}
          /คืน (อาทิตย์-พฤหัสบดี)
        </p>
        <a
          href="#pricing"
          className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-ink"
        >
          ดูราคาทั้งหมด →
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="pb-16 md:pb-0">
      <SiteHeader />

      {/* 1) HERO */}
      <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal">
        <Image
          src={BUSINESS.heroImage}
          alt="สระว่ายน้ำส่วนตัว สไลเดอร์ และบ้านขาวของ PUYA Beach Villa พูลวิลล่าเทพาติดทะเล"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/20" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-32 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-beige">
            Thepha · Songkhla
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-6xl">
            พูลวิลล่าเทพา ติดทะเล&nbsp;สงขลา
            <span className="mt-1 block text-2xl font-light text-beige md:text-3xl">
              – PUYA Beach Villa –
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sand/90 md:text-lg">
            บ้านขาวสไตล์มินิมอล 2 หลัง ริมชายหาดเทพา — สระว่ายน้ำส่วนตัว {BUSINESS.poolSize}{" "}
            พร้อมสไลเดอร์ คาราโอเกะ โต๊ะพูล ห้องครัวครบ และโซน BBQ ริมทะเล
          </p>
          <div className="mt-8">
            <BookingCta tone="dark" />
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5 text-[13px] text-sand/90">
            {HOME_BADGES.map((b) => (
              <li key={b} className="rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/15 backdrop-blur">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2) ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <SectionHeading
              align="left"
              reveal
              eyebrow="About PUYA"
              title="เกี่ยวกับ PUYA Beach Villa"
              desc={`พักผ่อนสุดชิลที่ PUYA Beach Villa — พูลวิลล่าส่วนตัวติดทะเลเทพา สงขลา ที่พักเทพา ติดทะเลสำหรับครอบครัวและกลุ่มใหญ่ บ้านพักริมทะเลสงขลา 2 หลังริมหาดส่วนตัว พร้อมสระว่ายน้ำ+สไลเดอร์ ปิ้งย่างซีฟู้ด คาราโอเกะ และโต๊ะพูล จองตรงกับเจ้าของได้แล้ววันนี้!`}
            />
            <p className="mt-4 max-w-2xl leading-relaxed text-stone-600">
              พูลวิลล่าสงขลาติดทะเล {BUSINESS.villas} หลัง
              ขนาดและการตกแต่งเหมือนกันทุกหลัง — จองหลังเดียวพักได้ถึง{" "}
              {BUSINESS.capacity} คน หรือจองทั้งสองหลังเป็นบ้านพักกลุ่มใหญ่เทพา
              สำหรับพูลวิลล่า 24 คน พร้อมของใช้และอุปกรณ์ครบ
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {VILLA_STATS.map((s) => (
                <div key={s.label} className="rounded-2xl bg-sand px-4 py-5 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[1.7rem] leading-none text-ink">{s.n}</dd>
                  <dd className="mt-2 text-xs leading-snug text-stone-600">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure data-reveal className="overflow-hidden rounded-2xl border border-beige">
            <div className="relative aspect-[4/5] md:aspect-[3/4]">
              <Image
                src={BUSINESS.aboutImage.src}
                alt={BUSINESS.aboutImage.alt}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* 3) VILLA 1 & 2 */}
      <section id="villas" className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            reveal
            eyebrow="Villa 1 & Villa 2"
            title="พูลวิลล่าของเรา 2 หลัง ริมทะเล"
            desc="สองหลังขนาดและอุปกรณ์เหมือนกันหมด — เลือกจองหลังเดียว 12 ท่าน หรือจองทั้งสองหลังสำหรับ 24 ท่าน เหมาะกับบ้านพักกลุ่มใหญ่ เทพา หน่วยงาน หรือครอบครัวใหญ่ที่มองหาพูลวิลล่าติดทะเลเทพา"
          />
          <div data-reveal className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
            <VillaCard title="พูลวิลล่า 1" image={BUSINESS.villaImages[0]} />
            <VillaCard title="พูลวิลล่า 2" image={BUSINESS.villaImages[1]} />
          </div>
        </div>
      </section>

      {/* 4) BEDROOMS */}
      <section id="bedrooms" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          reveal
          eyebrow="Bedrooms"
          title="3 ห้องนอน · 3 ห้องน้ำ · รับ 12 คน"
          desc="ทุกห้องมีเตียง 5 ฟุต 2 เตียง ราวแขวนผ้า-ไดร์เป่าผมพร้อมใช้ และแอร์เย็นสบาย"
        />
        <div data-reveal className="mt-14 grid gap-6 md:grid-cols-3">
          {BUSINESS.rooms.map((room) => (
            <article
              key={room.id}
              className="group overflow-hidden rounded-2xl border border-beige bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink">{room.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{room.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5) PRIVATE POOL & WATER SLIDE */}
      <section id="pool" className="bg-charcoal py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            tone="dark"
            reveal
            eyebrow="Private Pool & Water Slide"
            title="สระว่ายน้ำส่วนตัว + สไลเดอร์"
            desc={`สระส่วนตัวขนาด ${BUSINESS.poolSize} พร้อมสไลเดอร์และห่วงยางแฟนซี — เด็ก ๆ สนุกทั้งวัน ผู้ใหญ่ผ่อนคลายกับวิวทะเลด้านหน้า`}
          />
          <div data-reveal className="mt-14 grid gap-6 md:grid-cols-2">
            {BUSINESS.poolImages.map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              </figure>
            ))}
          </div>
          <div className="mt-8">
            <BookingCta tone="dark" />
          </div>
        </div>
      </section>

      {/* 6) FACILITIES */}
      <section id="facilities" className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            reveal
            eyebrow="Facilities"
            title="ครบทุกอย่างสำหรับปาร์ตี้และความสบาย"
            desc="อยากร้องเพลง เล่นโต๊ะพูล ทำอาหาร หรือปิ้งย่าง BBQ ริมสระ — อยู่ที่เดียวจบทุกกิจกรรม"
          />
          <div data-reveal className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.facilities.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-beige bg-white p-6"
              >
                <p className="text-3xl" aria-hidden>
                  {f.icon}
                </p>
                <h3 className="mt-3 font-semibold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.detail}</p>
              </article>
            ))}
          </div>

          {/* ของฟรีประจำการเข้าพัก */}
          <div data-reveal className="mt-8 rounded-2xl border border-beige bg-beige/60 p-6 md:p-8">
            <h3 className="font-semibold text-ink">🎁 ฟรีทุกการเข้าพัก</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5 text-sm text-stone-800">
              {BUSINESS.freebies.map((item) => (
                <li key={item} className="rounded-full bg-white px-4 py-1.5 ring-1 ring-black/5">
                  ✅ ฟรี {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7) PRICING & BOOKING */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          reveal
          eyebrow="Pricing"
          title="ราคาจองตรงกับเจ้าของ — ไม่มีค่าแอป"
          desc="ราคาต่อหลังต่อคืน รวมผู้เข้าพักถึง 12 คน และของฟรีในการเข้าพัก ตรวจสอบวันว่างผ่าน LINE หรือโทรศัพท์"
        />
        <div data-reveal className="mx-auto mt-14 grid max-w-3xl border border-beige bg-white sm:grid-cols-2">
          {BUSINESS.pricing.map((p, i) => {
            const dark = p.id === "weekend";
            return (
              <article
                key={p.id}
                className={`flex flex-col p-8 md:p-10 ${
                  dark ? "border-t border-sand/25 bg-charcoal text-sand sm:border-t-0 sm:border-l" : "text-ink"
                }`}
              >
                <p
                  className={`text-[11.5px] font-semibold uppercase tracking-[0.28em] ${
                    dark ? "text-sand/60" : "text-stone-500"
                  }`}
                >
                  {p.day}
                </p>
                <p className="mt-3.5 font-display text-5xl leading-none md:text-[52px]">
                  ฿{p.price.toLocaleString("th-TH")}
                </p>
                <p className={`mt-2.5 text-[12.5px] ${dark ? "text-sand/65" : "text-stone-500"}`}>
                  ต่อหลัง / ต่อคืน
                </p>
                <ul
                  className={`mt-6 grid gap-2 border-t pt-4 text-[12.5px] ${
                    dark ? "border-sand/25 text-sand/80" : "border-beige text-stone-600"
                  }`}
                >
                  {["รวมผู้เข้าพัก " + BUSINESS.capacity + " คน", ...BUSINESS.freebies].map(
                    (item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className={dark ? "text-[#8fd6ab]" : "text-[#0A5C33]"}>
                          ✓
                        </span>
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-stone-600">
          *การจองมีค่ามัดจำ 3,000 บาท — รายละเอียดเช็คอิน/ช่องทางการจอง สอบถามกับเจ้าของโดยตรงผ่าน LINE หรือโทรศัพท์
        </p>
        <div className="mt-8">
          <BookingCta />
        </div>
      </section>

      {/* 8) GALLERY */}
      <section id="gallery" className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            reveal
            eyebrow="Gallery"
            title="เก็บภาพความประทับใจจาก PUYA"
            desc="รวมภาพบรรยากาศจริงของบ้านพัก สระว่ายน้ำ และวิวทะเลเทพา"
          />
          <div data-reveal>
            <GalleryLightbox images={BUSINESS.gallery} />
          </div>
        </div>
      </section>

      {/* 9) REVIEWS — ชี้ไปรีวิวจริงบน Google Maps / Facebook ไม่แต่งรีวิวเอง */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          reveal
          eyebrow="Reviews"
          title="อ่านรีวิวจริงของผู้เข้าพัก"
          desc="เราไม่นำรีวิวมาเขียนใหม่บนเว็บไซต์ — อ่านรีวิวจริงทั้งหมดจากผู้เข้าพักได้ในช่องทางที่จริงเท่านั้น"
        />
        <div data-reveal className="mx-auto mt-10 flex max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-ink"
          >
            อ่านรีวิวบน Google Maps
          </a>
          <a
            href={BUSINESS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink ring-1 ring-charcoal/25 shadow transition hover:ring-charcoal/60"
          >
            Facebook {BUSINESS.facebookName}
          </a>
        </div>
        <p className="mt-4 text-center text-xs text-stone-600">
          พบเราบน Google Maps ในชื่อ “{BUSINESS.nameTh}” · {BUSINESS_ADDRESS_FULL}
        </p>
      </section>

      {/* 10) LOCATION & MAPS */}
      <section id="location" className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            reveal
            eyebrow="Location"
            title="ที่ตั้ง & แผนที่นำทาง"
            desc={`${BUSINESS_ADDRESS_FULL} — กดแผนที่เพื่อเปิดนำทางด้วย Google Maps ได้ทันที`}
          />
          <div data-reveal className="mt-14 grid gap-8 md:grid-cols-[1fr_1.5fr]">
            <article className="rounded-2xl border border-beige bg-white p-8">
              <h3 className="text-lg font-semibold text-ink">PUYA Beach Villa</h3>
              <p className="mt-2 leading-relaxed text-stone-700">{BUSINESS_ADDRESS_FULL}</p>
              <p className="mt-3 text-sm text-stone-600">
                พิกัดจริง: {BUSINESS.geo.lat.toFixed(4)}, {BUSINESS.geo.lng.toFixed(4)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-ink"
                >
                  🗺️ เปิด Google Maps
                </a>
                <a
                  href={`tel:${BUSINESS.phoneIntl}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-charcoal/25 transition hover:ring-charcoal/60"
                >
                  โทร {BUSINESS.phone}
                </a>
              </div>
            </article>
            <figure className="overflow-hidden rounded-2xl border border-beige">
              <div className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[420px]">
                <iframe
                  title="แผนที่ Google Maps ของ PUYA Beach Villa ตำบลเทพา จังหวัดสงขลา"
                  src={BUSINESS.mapEmbed}
                  className="h-full min-h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 11) FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 md:px-6 md:py-28">
        <SectionHeading
          reveal
          eyebrow="FAQ"
          title="คำถามที่พบบ่อยก่อนจอง"
          desc="รวมคำตอบจากสิ่งที่ลูกค้าถามบ่อยที่สุด — ถ้ายังไม่ครบทุกข้อสงสัย ถามเจ้าของผ่าน LINE ได้เลย"
        />
        <div data-reveal className="mt-10 divide-y divide-beige">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 font-medium text-ink transition group-open:text-[#0A5C33]">
                <h3 className="text-left">{item.q}</h3>
                <span aria-hidden className="shrink-0 text-xl text-stone-600 transition group-open:rotate-45 group-open:text-[#0A5C33]">
                  ＋
                </span>
              </summary>
              <p className="mt-2 pb-2 leading-relaxed text-stone-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 12) FINAL BOOKING CTA */}
      <section id="booking" className="relative overflow-hidden bg-charcoal">
        <Image
          src={BUSINESS.ctaImage.src}
          alt={BUSINESS.ctaImage.alt}
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 md:px-6 md:py-32">
          <BookingPlanner />
        </div>
      </section>

      <SiteFooter />
      <StickyBookBar />
      <ScrollReveal />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LODGING_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
    </main>
  );
}
