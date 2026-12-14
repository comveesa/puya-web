export type PricingTierId = "weekday" | "weekend";

export interface PricingTier {
  id: PricingTierId;
  day: string;
  shortDay: string;
  badge: string;
  price: number;
  twoVillasPrice: number;
  perPerson12: number;
  featured: boolean;
  subtitle: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: "pool" | "bedroom" | "interior" | "seaview";
}

export interface RoomSpec {
  id: number;
  title: string;
  badge: string;
  detail: string;
  beds: string;
  image: string;
  alt: string;
}

export interface FreebieItem {
  id: string;
  label: string;
  detail: string;
  icon: "wifi" | "ice" | "water" | "coffee" | "charcoal" | "guests";
}

export interface FacilityItem {
  id: string;
  title: string;
  detail: string;
  icon: "pool" | "slide" | "karaoke" | "billiards" | "kitchen" | "bbq" | "ac" | "parking";
  group: "highlight" | "essential";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const site = {
  name: "PUYA Beach Villa",
  nameTh: "PUYA Beach Villa พูย่า บีช วิลล่า",
  tagline: "พูลวิลล่าเทพา ติดทะเล สงขลา",
  description:
    "พูลวิลล่าเทพา ติดทะเล สงขลา 2 หลังเหมือนกันทุกอย่าง รับ 12–24 คน สระส่วนตัว สไลเดอร์ คาราโอเกะ โต๊ะพูล ครัวแยกพุทธ/มุสลิม จองตรง โทร 092-861-3745",
  identicalGuarantee: {
    pill: "2 พูลวิลล่าติดกัน (ห่าง ~3 ม.) · สเปกและของใช้เหมือนกัน 100%",
    title: "พูลวิลล่า 1 และ พูลวิลล่า 2 เหมือนกันทุกอย่าง",
    body: "พูลวิลล่าสงขลาติดทะเล และที่พักเทพา ติดทะเล 2 หลังติดกัน (ห่างกันประมาณ 3 เมตร) ขนาด แปลนบ้าน สระว่ายน้ำ 3×6 ม. สไลเดอร์ และของใช้เหมือนกันทั้ง 2 หลัง — เลือกจอง 1 หลังสำหรับ 12 ท่าน หรือเหมา 2 หลังเป็นบ้านพักกลุ่มใหญ่เทพา / บ้านพักริมทะเลสงขลา แบบพูลวิลล่า 24 คน",
    aerialImage: "/images/puya-twin-villas-aerial.webp",
    aerialAlt: "ภาพมุมสูงพูลวิลล่า 1 และพูลวิลล่า 2 ติดกันห่างประมาณ 3 เมตร แปลนบ้านและสระส่วนตัวเหมือนกันทั้ง 2 หลัง PUYA Beach Villa เทพา สงขลา",
  },
  address: {
    street: "238 หมู่ 7",
    subdistrict: "ตำบลเทพา",
    district: "อำเภอเทพา",
    province: "จังหวัดสงขลา",
    postcode: "90150",
    country: "TH",
    full: "238 หมู่ 7 ตำบลเทพา อำเภอเทพา จังหวัดสงขลา 90150",
  },
  geo: {
    lat: 6.8772047,
    lng: 100.9557731,
  },
  phone: "092-861-3745",
  phoneIntl: "+66928613745",
  lineId: "puyabeach",
  lineUrl: "https://line.me/R/ti/p/~puyabeach",
  facebook: "https://www.facebook.com/PUYA.Beach.Villa",
  facebookName: "PUYA Beach Villa พูลวิลล่า ติดทะเล เทพา",
  tiktok: "https://www.tiktok.com/@puya.beach.villa",
  googleMapsUrl: "https://maps.app.goo.gl/GgQNT7SHbMB6YrKZA",
  mapEmbed:
    "https://maps.google.com/maps?q=PUYA%20Beach%20Villa%20%E0%B8%9E%E0%B8%B9%E0%B8%A2%E0%B9%88%E0%B8%B2%20%E0%B8%9A%E0%B8%B5%E0%B8%8A%20%E0%B8%A7%E0%B8%B4%E0%B8%A5%E0%B8%A5%E0%B9%88%E0%B8%B2&z=15&output=embed",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://puyabeachvilla.com").replace(/\/$/, ""),
  heroImage: "/images/puya-beach-villa-thepha-pool-villa.webp",
  seoImages: {
    square: "/images/puya-beach-villa-thepha-pool-1x1.jpg",
    landscape4x3: "/images/puya-beach-villa-thepha-pool-4x3.jpg",
    landscape16x9: "/images/puya-beach-villa-thepha-pool-16x9.jpg",
  },
  villasCount: 2,
  capacityPerVilla: 12,
  maxCapacityBoth: 24,
  bedrooms: 3,
  bathrooms: 3,
  poolSize: "3×6 เมตร",
  checkInTime: "14:00 น.",
  checkOutTime: "11:00 น.",
  depositPerVilla: 3000,
  quickStats: [
    { value: "2 หลัง", label: "สเปกเหมือนกัน 100%" },
    { value: "12–24 คน", label: "1 หลัง 12 / 2 หลัง 24" },
    { value: "3 นอน · 3 น้ำ", label: "เตียง 5 ฟุต × 2 ทุกห้อง" },
    { value: "3×6 ม.", label: "สระส่วนตัว + สไลเดอร์" },
  ],
  villaShowcase: [
    {
      id: "villa1",
      name: "พูลวิลล่า 1",
      caption: "ติดชายหาด · สระส่วนตัว + สไลเดอร์",
      image: "/images/img0608.webp",
      alt: "พูลวิลล่า เทพา ติดทะเล สระว่ายน้ำส่วนตัวหน้าพูลวิลล่า 1 สีขาว พร้อมสไลเดอร์และวิวทะเลเทพา",
    },
    {
      id: "villa2",
      name: "พูลวิลล่า 2",
      caption: "สเปกและของใช้เหมือนหลัง 1 ทุกชิ้น",
      image: "/images/img1861.webp",
      alt: "พูลวิลล่าสงขลาติดทะเล ลานสระว่ายน้ำส่วนตัวหน้าพูลวิลล่า 2 พร้อมสไลเดอร์และห่วงยาง หน้าบ้านขาวมินิมอล",
    },
  ],
  bookingModes: [
    {
      id: "villa1" as const,
      title: "จอง 1 หลัง (วิลล่า 1 หรือ 2)",
      guests: "สูงสุด 12 คน",
      layout: "3 ห้องนอน · 3 ห้องน้ำ · 1 สระส่วนตัว",
      priceFrom: 6990,
      badge: "ครอบครัว / กลุ่มเพื่อน",
    },
    {
      id: "both" as const,
      title: "จองเหมา 2 หลังติดกัน",
      guests: "สูงสุด 24 คน",
      layout: "6 ห้องนอน · 6 ห้องน้ำ · 2 สระส่วนตัว (2 หลังห่างกัน ~3 เมตร)",
      priceFrom: 13980,
      badge: "กลุ่มใหญ่ / หน่วยงาน",
    },
  ],
  pricing: [
    {
      id: "weekday",
      day: "อาทิตย์ – พฤหัสบดี",
      shortDay: "อา.–พฤ.",
      badge: "คุ้มที่สุด · วันธรรมดา",
      price: 6990,
      twoVillasPrice: 13980,
      perPerson12: 583,
      featured: false,
      subtitle: "พักผ่อนชิลริมทะเลราคาสบายกระเป๋า",
    },
    {
      id: "weekend",
      day: "ศุกร์ – เสาร์ และคืนก่อนวันหยุดนักขัตฤกษ์",
      shortDay: "ศ.–ส. / วันหยุด",
      badge: "ยอดนิยม · สุดสัปดาห์ & นักขัตฤกษ์",
      price: 7990,
      twoVillasPrice: 15980,
      perPerson12: 666,
      featured: true,
      subtitle: "ปาร์ตี้ริมสระเต็มอิ่มช่วงสุดสัปดาห์และวันหยุดยาว",
    },
  ] as PricingTier[],
  freebies: [
    { id: "guests", label: "รวมผู้เข้าพัก 12 คน/หลัง", detail: "ครบทุกห้องนอน", icon: "guests" },
    { id: "wifi", label: "Wi-Fi", detail: "มีให้ใช้ทั้งหลัง", icon: "wifi" },
    { id: "ice", label: "น้ำแข็งในลัง 40 ลิตร", detail: "แช่เครื่องดื่มพร้อม", icon: "ice" },
    { id: "water", label: "น้ำดื่ม 2 โหล", detail: "24 ขวดพร้อมดื่ม", icon: "water" },
    { id: "coffee", label: "กาแฟ 12 ซอง", detail: "ชงจิบริมทะเลตอนเช้า", icon: "coffee" },
    { id: "charcoal", label: "ถ่านปิ้งย่าง 2 กก.", detail: "พร้อมเตา BBQ ริมสระ", icon: "charcoal" },
  ] as FreebieItem[],
  facilities: [
    {
      id: "pool",
      title: "สระว่ายน้ำส่วนตัว 3×6 ม.",
      detail: "สระว่ายน้ำส่วนตัวทุกหลัง พร้อมห่วงยางแฟนซีและลานนั่งชิลริมสระ",
      icon: "pool",
      group: "highlight",
    },
    {
      id: "slide",
      title: "สไลเดอร์ลงสระ",
      detail: "สไลเดอร์ทรงท่อลงสระ สนุกได้ทั้งเด็กและผู้ใหญ่ตลอดวัน",
      icon: "slide",
      group: "highlight",
    },
    {
      id: "karaoke",
      title: "ห้องปาร์ตี้ + คาราโอเกะ",
      detail: "สมาร์ท TV 55 นิ้ว ร้องเพลงสังสรรค์ได้เต็มที่ทั้งกลุ่ม",
      icon: "karaoke",
      group: "highlight",
    },
    {
      id: "billiards",
      title: "โต๊ะพูล 7 ฟุต",
      detail: "โต๊ะพูลมาตรฐานในห้องนั่งเล่น มองเห็นวิวสระว่ายน้ำและทะเล",
      icon: "billiards",
      group: "highlight",
    },
    {
      id: "bbq",
      title: "โซนปิ้งย่าง BBQ ริมทะเล",
      detail: "ลานปิ้งย่างซีฟู้ดรับลมทะเล พร้อมชุดเตาและถ่านฟรี",
      icon: "bbq",
      group: "highlight",
    },
    {
      id: "kitchen",
      title: "ครัวอุปกรณ์ครบ (แยกพุทธ/มุสลิม)",
      detail: "แยกชุดภาชนะและอุปกรณ์ประกอบอาหารชัดเจน สบายใจทุกกลุ่ม",
      icon: "kitchen",
      group: "essential",
    },
    {
      id: "ac",
      title: "แอร์เย็นสบายทั้งหลัง",
      detail: "เครื่องปรับอากาศครบทุกห้องนอนและห้องนั่งเล่น (ยกเว้นห้องครัว)",
      icon: "ac",
      group: "essential",
    },
    {
      id: "parking",
      title: "ที่จอดรถกว้างขวาง",
      detail: "ที่จอดรถกว้างรองรับรถได้หลายคันภายในบริเวณบ้านพัก",
      icon: "parking",
      group: "essential",
    },
  ] as FacilityItem[],
  kitchenKit: [
    "ตู้เย็น · หม้อหุงข้าว · กาน้ำร้อน",
    "เตาแก๊ส · ไมโครเวฟ · กระทะ · หม้อ",
    "ถังน้ำแข็ง · ชุดช้อนส้อม · ถ้วยจานชาม",
    "ชุดแก้วน้ำ · แก้วกาแฟ",
    "ชุดมีดทำครัว · ที่ปอกผลไม้ · ครกส้มตำ",
    "แยกชุดอุปกรณ์ครัวพุทธ / มุสลิมชัดเจน",
  ],
  rooms: [
    {
      id: 1,
      title: "ห้องนอน 1",
      badge: "ติดสระว่ายน้ำ",
      beds: "เตียง 5 ฟุต × 2 เตียง (4 คน)",
      detail: "เปิดประตูกระจกบานเลื่อนลงสระว่ายน้ำและสไลเดอร์ได้โดยตรง",
      image: "/images/img6811.webp",
      alt: "ห้องนอน 1 เตียง 5 ฟุต 2 เตียง มองเห็นสระว่ายน้ำและสไลเดอร์ พูลวิลล่าเทพา",
    },
    {
      id: 2,
      title: "ห้องนอน 2",
      badge: "โทนครีมอบอุ่น",
      beds: "เตียง 5 ฟุต × 2 เตียง (4 คน)",
      detail: "ตกแต่งมินิมอลโทนครีม-ไม้ พักผ่อนเงียบสงบ พร้อมราวแขวนผ้าและไดร์เป่าผม",
      image: "/images/img6832.webp",
      alt: "ห้องนอน 2 โทนครีมพร้อมเตียง 5 ฟุต 2 เตียง บ้านพักติดทะเลเทพา",
    },
    {
      id: 3,
      title: "ห้องนอน 3",
      badge: "ชั้น 2 · วิวทะเล",
      beds: "เตียง 5 ฟุต × 2 เตียง (4 คน)",
      detail: "ห้องน้ำในตัว หน้าต่างกลมรับแสงธรรมชาติและชมวิวทะเลเทพาจากชั้น 2",
      image: "/images/img6859.webp",
      alt: "ห้องนอน 3 เตียง 5 ฟุต 2 เตียงโทนครีม พร้อมหน้าต่างกลมและราวแขวนผ้าไม้ พูลวิลล่าติดทะเลเทพา",
    },
  ] as RoomSpec[],
  poolFeatureImage: {
    src: "/images/img1225.webp",
    alt: "มุมสไลเดอร์พุ่งลงสระว่ายน้ำส่วนตัวสีฟ้าใส พร้อมห่วงยางแฟนซี พูลวิลล่าเทพา",
  },
  gallery: [
    {
      src: "/images/img1928.webp",
      alt: "สระว่ายน้ำส่วนตัวและสไลเดอร์กลางลานหินเทา หน้าบ้านขาว พูลวิลล่าเทพาติดทะเล",
      category: "pool",
    },
    {
      src: "/images/puya-twin-villas-aerial.webp",
      alt: "ภาพมุมสูงพูลวิลล่า 1 และพูลวิลล่า 2 ติดกันห่างประมาณ 3 เมตร แปลนบ้านและสระเหมือนกันทั้ง 2 หลัง",
      category: "seaview",
    },
    {
      src: "/images/puya-twin-villas-front.webp",
      alt: "ภาพหน้าบ้านพูลวิลล่า 1 และพูลวิลล่า 2 สไตล์มินิมอลสีขาวติดกัน PUYA Beach Villa เทพา สงขลา",
      category: "seaview",
    },
    {
      src: "/images/img6757.webp",
      alt: "ลาน BBQ ริมทะเลพร้อมเก้าอี้สองตัวและเตาย่างทรงกลม บรรยากาศยามเย็น",
      category: "seaview",
    },
    {
      src: "/images/img6708.webp",
      alt: "โต๊ะพูลสีขาวประดับลูกบิลเลียดในห้องนั่งเล่น มองออกสระว่ายน้ำและทะเล",
      category: "interior",
    },
    {
      src: "/images/puya-living-room-pool-view.webp",
      alt: "ห้องนั่งเล่นและห้องปาร์ตี้กว้างขวาง โซฟา โต๊ะพูล 7 ฟุต ทีวี มองเห็นสระว่ายน้ำ สไลเดอร์ และวิวทะเลเทพา",
      category: "interior",
    },
    {
      src: "/images/puya-pool-table-activity.webp",
      alt: "กิจกรรมเล่นโต๊ะพูล 7 ฟุต ในห้องนั่งเล่นแอร์เย็นสบาย พูลวิลล่าเทพา PUYA Beach Villa",
      category: "interior",
    },
    {
      src: "/images/puya-karaoke-smart-tv.webp",
      alt: "มุมร้องคาราโอเกะและสมาร์ท TV 55 นิ้ว พร้อมโซฟาและโต๊ะพูลในห้องปาร์ตี้ พูลวิลล่าเทพา",
      category: "interior",
    },
    {
      src: "/images/img6811.webp",
      alt: "ห้องนอนเตียง 5 ฟุต 2 เตียงติดหน้าต่างบานเลื่อนเปิดสู่สระและสไลเดอร์",
      category: "bedroom",
    },
    {
      src: "/images/img6742.webp",
      alt: "ฝักบัวอาบน้ำกลางแจ้งสีขาวถัดจากแปลงแคคตัส ด้านหลังคือทะเล",
      category: "seaview",
    },
    {
      src: "/images/img6810.webp",
      alt: "ห้องนอนเตียงคู่สองเตียงพร้อมโคมไฟข้างเตียง มองเห็นทะเลนอกหน้าต่าง",
      category: "bedroom",
    },
    {
      src: "/images/img0617.webp",
      alt: "บ้านขาวสไตล์มินิมอลจากมุมลานสระเห็นวิวทะเลและแสงยามเย็น พูลวิลล่าสงขลา",
      category: "seaview",
    },
    {
      src: "/images/img6832.webp",
      alt: "มุมห้องนอนโทนเบจ ราวแขวนเสื้อไม้และผ้าห่มโทนอบอุ่น",
      category: "bedroom",
    },
    {
      src: "/images/img1897.webp",
      alt: "สไลเดอร์สีเขียวหยกรูปทรงท่อพุ่งลงสระว่ายน้ำสีฟ้าใส",
      category: "pool",
    },
    {
      src: "/images/img6840.webp",
      alt: "ห้องน้ำสีขาวสะอาด อ่างล้างหน้าและเครื่องทำน้ำอุ่นชุดสีดำมินิมอล",
      category: "interior",
    },
    {
      src: "/images/img0624.webp",
      alt: "ห้องนอน 2 พร้อมโคมไฟและผ้าห่มสีน้ำตาลอบอุ่นหน้าบานเลื่อน",
      category: "bedroom",
    },
    {
      src: "/images/img1872.webp",
      alt: "ผ้าขนหนูจัดมุมบนเตียงพร้อมดอกลีลาวดี วิลล่าเทพา",
      category: "interior",
    },
    {
      src: "/images/img1948.webp",
      alt: "ห้องนอนโทนครีมเตียงแฝดพร้อมหน้าต่างกลม — ห้องพักของพูลวิลล่าเทพา ริมทะเล",
      category: "bedroom",
    },
    {
      src: "/images/img6719.webp",
      alt: "ชั้นวางเครื่องครัวในตู้ขาว ชามเซรามิก แก้วเก็บความเย็น และครกหิน",
      category: "interior",
    },
    {
      src: "/images/img1861.webp",
      alt: "สระว่ายน้ำพร้อมห่วงยางรูปเป็ดและวิวบ้านพักสีขาว",
      category: "pool",
    },
    {
      src: "/images/img6716.webp",
      alt: "ลิ้นชักจัดช้อนส้อม มีดทำครัว และที่ปอกผลไม้ครบชุด",
      category: "interior",
    },
  ] as GalleryImage[],
  faqs: [
    {
      question: "เช็คอินและเช็คเอาท์กี่โมง?",
      answer: "เช็คอินเวลา 14:00 น. และเช็คเอาท์เวลา 11:00 น. ของวันถัดไปครับ",
    },
    {
      question: "การจองต้องวางมัดจำเท่าไหร่ และจองยังไง?",
      answer:
        "วางมัดจำ 3,000 บาทต่อหลัง สามารถกดคำนวณราคาด้านบนแล้วส่งข้อความสอบถามวันว่างและจองตรงกับเจ้าของผ่าน LINE ID puyabeach หรือโทร 092-861-3745 ได้เลยครับ (ไม่มีค่าธรรมเนียมแอป)",
    },
    {
      question: "พูลวิลล่า 1 และ พูลวิลล่า 2 ต่างกันไหม? ถ้ามาเกิน 12 คนทำอย่างไร?",
      answer:
        "ทั้ง 2 หลังมีขนาด แปลนบ้าน สระว่ายน้ำ 3×6 ม. สไลเดอร์ และอุปกรณ์เหมือนกันทุกอย่างครับ หากมาเป็นกลุ่มใหญ่ 13–24 คน สามารถจองเหมาทั้ง 2 หลังพร้อมกันได้เลย",
    },
    {
      question: "กลุ่มลูกค้ามุสลิมสามารถใช้ห้องครัวและเตาปิ้งย่างได้ไหม?",
      answer:
        "ได้ครับ ที่พักเตรียมอุปกรณ์ครัวและภาชนะแยกชุดพุทธ / มุสลิมไว้อย่างชัดเจน พร้อมเตาแก๊ส ไมโครเวฟ ตู้เย็น และชุดปิ้งย่าง BBQ",
    },
    {
      question: "การเดินทางและที่จอดรถสะดวกไหม?",
      answer:
        "บ้านพักตั้งอยู่เลขที่ 238 หมู่ 7 ต.เทพา อ.เทพา จ.สงขลา ติดทะเล เดินทางตามพิกัด Google Maps ได้ตรงจุด และมีที่จอดรถภายในรองรับได้หลายคันครับ",
    },
  ] as FaqItem[],
};
