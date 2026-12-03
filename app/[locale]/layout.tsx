import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isValidLocale, isRtl, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { MotionProvider } from "@/components/animations/MotionPrimitives";
import { LocaleSync } from "@/components/layout/LocaleSync";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(validLocale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = isRtl(locale) ? "rtl" : "ltr";

  return (
    <MotionProvider>
      <LocaleSync locale={locale} dir={dir} />
      <div dir={dir} lang={locale} className="min-h-screen flex flex-col">
        {children}
      </div>
    </MotionProvider>
  );
}
