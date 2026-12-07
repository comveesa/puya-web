import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D3B59",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.tagline} | ${site.name}`,
  description: site.description,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    title: `${site.tagline} | ${site.name}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/images/og-puya.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.tagline} | ${site.name}`,
    description: site.description,
    images: ["/images/og-puya.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/#webpage`,
  url: site.url,
  name: `${site.tagline} | ${site.name}`,
  description: site.description,
  inLanguage: "th-TH",
  thumbnailUrl: `${site.url}${site.seoImages.square}`,
  primaryImageOfPage: {
    "@type": "ImageObject",
    "@id": `${site.url}/#primaryimage`,
    url: `${site.url}${site.seoImages.landscape4x3}`,
    contentUrl: `${site.url}${site.seoImages.landscape4x3}`,
    width: 1200,
    height: 900,
    caption: "พูลวิลล่าเทพา ติดทะเล สงขลา PUYA Beach Villa พร้อมสระว่ายน้ำส่วนตัวและสไลเดอร์",
  },
  about: {
    "@id": `${site.url}/#lodging`,
  },
};

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${site.url}/#lodging`,
  name: site.name,
  alternateName: site.nameTh,
  description: site.description,
  url: site.url,
  image: [
    `${site.url}${site.seoImages.square}`,
    `${site.url}${site.seoImages.landscape4x3}`,
    `${site.url}${site.seoImages.landscape16x9}`,
    `${site.url}/images/img0608.webp`,
    `${site.url}/images/img6757.webp`,
    `${site.url}/images/img6708.webp`,
  ],
  telephone: site.phoneIntl,
  priceRange: "฿6,990 - ฿7,990",
  checkinTime: "14:00",
  checkoutTime: "11:00",
  numberOfRooms: site.villasCount * site.bedrooms,
  maximumAttendeeCapacity: site.maxCapacityBoth,
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "สระว่ายน้ำส่วนตัว 3×6 เมตร", value: true },
    { "@type": "LocationFeatureSpecification", name: "สไลเดอร์ลงสระและห่วงยางแฟนซี", value: true },
    { "@type": "LocationFeatureSpecification", name: "ห้องปาร์ตี้ คาราโอเกะ สมาร์ท TV 55 นิ้ว", value: true },
    { "@type": "LocationFeatureSpecification", name: "โต๊ะพูล 7 ฟุต", value: true },
    { "@type": "LocationFeatureSpecification", name: "โซนปิ้งย่าง BBQ ริมทะเล", value: true },
    { "@type": "LocationFeatureSpecification", name: "ห้องครัวอุปกรณ์ครบ (แยกชุดพุทธ/มุสลิม)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi ฟรี", value: true },
    { "@type": "LocationFeatureSpecification", name: "ที่จอดรถส่วนตัว", value: true },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street} ${site.address.subdistrict}`,
    addressLocality: site.address.district,
    addressRegion: site.address.province,
    postalCode: site.address.postcode,
    addressCountry: site.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  sameAs: [site.facebook, site.tiktok, site.lineUrl, site.googleMapsUrl],
  hasMap: site.googleMapsUrl,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: site.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${notoSansThai.variable} ${playfair.variable}`}>
      <body className="min-h-dvh bg-warm-white text-ink antialiased selection:bg-ocean/15 selection:text-ocean">
        {children}
        <MobileStickyBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </body>
    </html>
  );
}
