
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pirov Muhammadjon | Frontend Developer",
  description: "Personal Portfolio",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations("Layout");

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#10243e]">
        <NextIntlClientProvider messages={messages}>
          <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
              <Link href="/" className="text-2xl font-black tracking-tight">
                PM<span className="text-[#0755a4]">.</span>
              </Link>

              <nav className="flex items-center gap-8 text-sm font-medium text-slate-600">
                <Link href="/">{t("nav.home")}</Link>
                <Link href="/about">{t("nav.about")}</Link>
                <Link href="/projects">{t("nav.projects")}</Link>
                <Link href="/contact">{t("nav.contact")}</Link>
              </nav>

              <div className="flex items-center gap-4">
                <LanguageSwitcher />

                <Link
                  href="/contact"
                  className="flex items-center gap-2 bg-[#0755a4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
                >
                  {t("nav.letsTalk")} <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
              <p className="text-sm font-bold">
                PM<span className="text-[#0755a4]">.</span>
              </p>

              <p className="text-xs text-slate-400">
                © 2026 Pirov Muhammadjon. {t("footer.rights")}
              </p>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
