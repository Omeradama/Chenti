import type {
  Locale,
  PageData,
  SiteContent,
  Workshop,
  WorkshopDateItem,
  GalleryItem,
  Product,
  Testimonial,
} from "./types";

/** Bilingual helper. EN falls back to HE when not provided. */
type Bi = { he: string; en?: string };
const L = (he: string, en?: string): Bi => ({ he, en });
const pick = (b: Bi, locale: Locale) => (locale === "en" ? b.en || b.he : b.he);

const site = {
  brandName: "Chenti",
  brandSub: "Ceramics",
  footerTagline: L("כלי קרמיקה וסדנאות בעבודת יד.", "Handmade ceramics & workshops."),
  hero: {
    eyebrow: L("כלי קרמיקה בעבודת יד", "Handmade ceramics"),
    title: L("אמנות שנוצרת", "Art shaped"),
    titleEmphasis: L("מן האדמה", "from the earth"),
    subtitle: L(
      "סטודיו Chenti — מרחב שקט ויצירתי לסדנאות אובניים ובנייה ביד, וכלים ייחודיים בעבודת יד.",
      "Chenti studio — a calm, creative space for wheel-throwing and hand-building workshops, and one-of-a-kind handmade pieces."
    ),
    image: "/images/hero.jpg",
    ctaPrimary: L("להרשמה לסדנה", "Book a workshop"),
    ctaSecondary: L("לחנות", "Visit the shop"),
  },
  studio: {
    eyebrow: L("אודות הסטודיו", "About the studio"),
    title: L("מקום שבו החומר פוגש שקט", "Where clay meets calm"),
    body: L(
      "סטודיו Chenti הוא מרחב אינטימי שנפתח מתוך אהבה לקרמיקה ולעבודת היד. כאן מוזמנים להאט, לגעת בחומר וליצור בקצב אישי. הסדנאות קטנות ואישיות, כדי שכל משתתף יקבל ליווי צמוד.",
      "Chenti is an intimate studio born out of a love for ceramics and working by hand. Here you are invited to slow down, touch the clay, and create at your own pace. Workshops stay small and personal so everyone gets close guidance."
    ),
    image: "/images/studio.jpg",
  },
  chen: {
    eyebrow: L("נעים להכיר", "Nice to meet you"),
    title: L("אני חן", "I'm Chen"),
    body: L(
      "קרמיקאית ומורה לקרמיקה. מאחורי כל כלי שיוצא מהסטודיו עומדת אהבה אמיתית לחומר ולתהליך. בסדנאות שלי אני אוהבת ליצור אווירה פתוחה ונטולת לחץ, שבה מותר להתנסות, לטעות ולהתאהב מחדש בעשייה בידיים.",
      "A ceramicist and ceramics teacher. Behind every piece that leaves the studio is a genuine love for the material and the process. In my workshops I love creating an open, pressure-free atmosphere where you can experiment, make mistakes, and fall in love with working by hand."
    ),
    image: "/images/chen.jpg",
  },
  sections: {
    experience: {
      eyebrow: L("מה קורה בסדנה", "What happens in the workshop"),
      title: L("בוחרים את החוויה", "Choose your experience"),
      lead: L(
        "מפגש בודד להתנסות, קורס מעמיק, אירוע פרטי או מתנה מיוחדת — לכל אחד הקצב שלו.",
        "A single taster session, an in-depth course, a private event or a special gift — everyone at their own pace."
      ),
    },
    dates: {
      eyebrow: L("מועדים קרובים", "Upcoming dates"),
      title: L("הצטרפו לסדנה הבאה", "Join the next workshop"),
      lead: L(
        "המקומות מוגבלים. ההרשמה בוואטסאפ או בטלפון — נשמח לשמור לכם מקום.",
        "Spots are limited. Register via WhatsApp or phone — we'd love to save you a place."
      ),
    },
    gallery: {
      eyebrow: L("גלריה", "Gallery"),
      title: L("מתוך הסטודיו", "From the studio"),
      lead: L("בחירה מתוך הכלים והעבודות שנוצרים ב־Chenti.", "A selection of the pieces created at Chenti."),
    },
    testimonials: {
      eyebrow: L("המלצות", "Testimonials"),
      title: L("מה אומרים עלינו", "What people say"),
    },
    shop: {
      eyebrow: L("חנות", "Shop"),
      title: L("כלים בעבודת יד", "Handmade pieces"),
      lead: L(
        "כל כלי ייחודי ונוצר ביד. מוסיפים לסל ושולחים הזמנה בוואטסאפ — התשלום בביט והמשלוח בתיאום אישי.",
        "Each piece is unique and made by hand. Add to cart and send your order via WhatsApp — payment by Bit and shipping arranged personally."
      ),
      note: L(
        "בשלב הבא נוכל לחבר תשלום אוטומטי (ביט / אשראי). כרגע ההזמנה עוברת בוואטסאפ — פשוט ובחינם.",
        "Automatic payment (Bit / card) can be added later. For now orders go through WhatsApp — simple and free."
      ),
    },
    contact: {
      eyebrow: L("צרו קשר", "Get in touch"),
      title: L("בואו לבקר", "Come visit"),
    },
  },
  contact: {
    whatsapp: "972500000000",
    phoneDisplay: "050-0000000",
    email: "",
    address: L("[כתובת לדוגמה] רחוב הקרמיקה 10, [עיר]", "[Sample address] 10 Ceramics St, [City]"),
    hours: L("א׳–ה׳ 10:00–20:00 · ו׳ 9:00–13:00 · בתיאום מראש", "Sun–Thu 10:00–20:00 · Fri 9:00–13:00 · by appointment"),
    mapEmbedUrl: "",
    instagram: "",
    facebook: "",
  },
};

const workshops = [
  { icon: "wheel", title: L("סדנה חד־פעמית", "Single session"), description: L("מפגש התנסות באובניים או בבנייה ביד — טעימה ראשונה מהחומר.", "A taster session on the wheel or hand-building — your first taste of clay.") },
  { icon: "calendar", title: L("קורס מתמשך", "Ongoing course"), description: L("סדרת מפגשים שבועיים לפיתוח טכניקה וסגנון אישי לאורך זמן.", "Weekly sessions to develop technique and a personal style over time.") },
  { icon: "group", title: L("אירועים וקבוצות", "Events & groups"), description: L("ימי הולדת, גיבושי צוות ומסיבות — חוויה יצירתית ומגבשת.", "Birthdays, team events and parties — a creative, bonding experience.") },
  { icon: "gift", title: L("שובר מתנה", "Gift voucher"), description: L("מתנה שנשארת — שובר לסדנת קרמיקה, לכל אירוע ולכל גיל.", "A gift that lasts — a voucher for a ceramics workshop, any occasion, any age.") },
];

const dates = [
  { dateISO: "2026-07-12", title: L("סדנת אובניים למתחילים", "Beginner wheel workshop"), time: "18:00–20:30", price: "", note: L("יום ראשון", "Sunday"), soldOut: false },
  { dateISO: "2026-07-19", title: L("בנייה ביד — סדנת ערב", "Hand-building — evening workshop"), time: "18:00–20:30", price: "", note: L("יום ראשון", "Sunday"), soldOut: false },
  { dateISO: "2026-08-03", title: L("קורס קרמיקה — מחזור חדש (6 מפגשים)", "Ceramics course — new cycle (6 sessions)"), time: "19:00–21:30", price: "", note: L("ימי שני", "Mondays"), soldOut: false },
];

const gallery = [
  { image: "/images/gallery-1.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: true },
  { image: "/images/gallery-2.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: false },
  { image: "/images/gallery-3.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: false },
  { image: "/images/gallery-4.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: false },
  { image: "/images/gallery-5.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: true },
  { image: "/images/gallery-6.jpg", alt: L("עבודת קרמיקה", "Ceramic work"), tall: false },
];

const products = [
  { id: "p1", name: L("כוס ״יער״", "\"Forest\" cup"), description: L("כוס סטונוור בעבודת יד עם זיגוג ירוק.", "Handmade stoneware cup with a green glaze."), price: 95, available: true, isNew: true, image: "/images/product-1.jpg" },
  { id: "p2", name: L("ואזה ״גלים״", "\"Waves\" vase"), description: L("ואזת סטונוור עם מרקם מנוקד וזיגוג ירוק בשפה.", "Stoneware vase with a speckled texture and green-rimmed glaze."), price: 180, available: true, isNew: true, image: "/images/product-2.jpg" },
  { id: "p3", name: L("קערת בוקר", "Morning bowl"), description: L("קערה בגוון חמרה טבעי, מושלמת לארוחת בוקר.", "A bowl in a natural clay tone, perfect for breakfast."), price: 120, available: false, isNew: false, image: "/images/product-3.jpg" },
];

const testimonials = [
  { quote: L("חוויה מרגיעה וכיפית, חן מורה סבלנית ומקצועית. יצאתי עם הכלי הראשון שלי וחיוך גדול.", "A relaxing, fun experience. Chen is a patient, professional teacher. I left with my first piece and a big smile."), author: L("[שם]", "[Name]"), location: L("תל אביב", "Tel Aviv") },
  { quote: L("עשינו אירוע צוות בסטודיו וכולם נהנו. אווירה חמה, מקום מקסים ויחס אישי.", "We had a team event at the studio and everyone loved it. Warm atmosphere, lovely place, personal attention."), author: L("[שם]", "[Name]"), location: L("חברת הייטק", "Tech company") },
  { quote: L("נרשמתי לקורס וזו הפכה לפינה השבועית האהובה עליי. ממליצה בחום.", "I joined a course and it became my favourite weekly ritual. Warmly recommended."), author: L("[שם]", "[Name]"), location: L("רמת גן", "Ramat Gan") },
];

/** Raw bilingual structures, exported for the Sanity seed script. */
export const rawContent = { site, workshops, dates, gallery, products, testimonials };

export function getDefaultContent(locale: Locale): PageData {
  const siteContent: SiteContent = {
    brandName: site.brandName,
    brandSub: site.brandSub,
    logoUrl: "/images/logo.png",
    footerTagline: pick(site.footerTagline, locale),
    hero: {
      eyebrow: pick(site.hero.eyebrow, locale),
      title: pick(site.hero.title, locale),
      titleEmphasis: pick(site.hero.titleEmphasis, locale),
      subtitle: pick(site.hero.subtitle, locale),
      imageUrl: site.hero.image,
      ctaPrimary: pick(site.hero.ctaPrimary, locale),
      ctaSecondary: pick(site.hero.ctaSecondary, locale),
    },
    studio: {
      eyebrow: pick(site.studio.eyebrow, locale),
      title: pick(site.studio.title, locale),
      body: pick(site.studio.body, locale),
      imageUrl: site.studio.image,
    },
    chen: {
      eyebrow: pick(site.chen.eyebrow, locale),
      title: pick(site.chen.title, locale),
      body: pick(site.chen.body, locale),
      imageUrl: site.chen.image,
    },
    sections: {
      experience: mapIntro(site.sections.experience, locale),
      dates: mapIntro(site.sections.dates, locale),
      gallery: mapIntro(site.sections.gallery, locale),
      testimonials: { eyebrow: pick(site.sections.testimonials.eyebrow, locale), title: pick(site.sections.testimonials.title, locale) },
      shop: { ...mapIntro(site.sections.shop, locale), note: pick(site.sections.shop.note, locale) },
      contact: { eyebrow: pick(site.sections.contact.eyebrow, locale), title: pick(site.sections.contact.title, locale) },
    },
    contact: {
      whatsapp: site.contact.whatsapp,
      phoneDisplay: site.contact.phoneDisplay,
      email: site.contact.email,
      address: pick(site.contact.address, locale),
      hours: pick(site.contact.hours, locale),
      mapEmbedUrl: site.contact.mapEmbedUrl,
      instagram: site.contact.instagram,
      facebook: site.contact.facebook,
    },
  };

  return {
    site: siteContent,
    workshops: workshops.map<Workshop>((w) => ({ icon: w.icon, title: pick(w.title, locale), description: pick(w.description, locale) })),
    dates: dates.map<WorkshopDateItem>((d) => ({ dateISO: d.dateISO, title: pick(d.title, locale), time: d.time, price: d.price, note: pick(d.note, locale), soldOut: d.soldOut })),
    gallery: gallery.map<GalleryItem>((g) => ({ imageUrl: g.image, alt: pick(g.alt, locale), tall: g.tall })),
    products: products.map<Product>((p) => ({ id: p.id, name: pick(p.name, locale), description: pick(p.description, locale), price: p.price, available: p.available, isNew: p.isNew, imageUrl: p.image })),
    testimonials: testimonials.map<Testimonial>((t) => ({ quote: pick(t.quote, locale), author: pick(t.author, locale), location: pick(t.location, locale) })),
  };
}

function mapIntro(s: { eyebrow: Bi; title: Bi; lead: Bi }, locale: Locale) {
  return { eyebrow: pick(s.eyebrow, locale), title: pick(s.title, locale), lead: pick(s.lead, locale) };
}
