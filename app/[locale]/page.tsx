import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { getPageData } from "@/lib/content";

import { CartProvider } from "@/components/cart/CartContext";
import EntryScreen from "@/components/EntryScreen";
import CartDrawer from "@/components/cart/CartDrawer";
import BotanicalDefs from "@/components/BotanicalDefs";
import RevealInit from "@/components/RevealInit";
import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import { AboutStudio, AboutChen } from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Dates from "@/components/sections/Dates";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import Shop from "@/components/sections/Shop";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export const revalidate = 60;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const l = locale as Locale;
  const data = await getPageData(l);

  return (
    <CartProvider whatsapp={data.site.contact.whatsapp} locale={l}>
      <EntryScreen />
      <BotanicalDefs />
      <Header site={data.site} locale={l} />
      <main>
        <Hero site={data.site} />
        <AboutStudio site={data.site} />
        <AboutChen site={data.site} />
        <Experience site={data.site} workshops={data.workshops} />
        <Dates site={data.site} dates={data.dates} locale={l} />
        <Gallery site={data.site} gallery={data.gallery} />
        <Testimonials site={data.site} testimonials={data.testimonials} />
        <Shop site={data.site} products={data.products} locale={l} />
        <Contact site={data.site} locale={l} />
      </main>
      <Footer site={data.site} locale={l} />
      <CartDrawer locale={l} />
      <RevealInit />
    </CartProvider>
  );
}
