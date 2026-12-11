import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import HtmlLangSync from "@/components/HtmlLangSync";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return (
    <>
      <HtmlLangSync locale={locale as Locale} />
      {children}
    </>
  );
}
