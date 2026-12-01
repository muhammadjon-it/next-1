import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../app/globals.css";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { routing } from "@/i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VELOCITY",
  description: "Exceptional automobiles",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "tg" | "ru" | "en")) {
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
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <nav className="flex items-center justify-between px-20 py-5 border-gray-600 bg-black border-b-2 text-white">
            <div>
              <Link href="/" className="text-xl font-[600]">
                VELOCITY.
              </Link>
            </div>

            <div className="flex items-center gap-4 text-sm uppercase">
              <Link href="/">{t("nav.home")}</Link>
              <Link href="/cars">{t("nav.cars")}</Link>
              <Link href="/about">{t("nav.about")}</Link>
            </div>

            <div className="flex items-center gap-4">
              <LanguageSwitcher />

              <div className="flex items-center gap-3 bg-gray-700 px-3 py-2 rounded-lg">
                <h1>{t("nav.enquire")}</h1>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path
                    d="M0.979987 7.742L0.0559874 6.804L5.64199 1.232H-1.26362e-05V-4.76837e-07H7.20999L7.75599 0.546V7.77H6.52399V2.198L0.979987 7.742Z"
                    fill="#C7A879"
                  />
                </svg>
              </div>
            </div>
          </nav>

          {children}

          <footer className="bg-[#060707] p-20 text-white">
            <div className="flex gap-14">
              <div>
                <p className="text-2xl font-[600] tracking-[2px]">VELOCITY.</p>

                <p className="text-[gray] py-4 w-91">
                  {t("footer.description")}
                </p>

                <p className="text-[#C7A879] font-[600]">
                  INSTAGRAM · YOUTUBE · LINKEDIN
                </p>
              </div>

              <div>
                <div className="flex gap-5">
                  <div className="text-[13px]">
                    <p className="text-[#C7A879] font-[600] tracking-wide">
                      {t("footer.explore")}
                    </p>
                    <p className="py-3 text-[16px] tracking-wide">
                      {t("nav.home")}
                    </p>
                  </div>

                  <div className="text-[13px]">
                    <p className="text-[#C7A879] font-[600] tracking-wide">
                      {t("footer.contact")}
                    </p>
                    <p className="py-3 text-[16px] tracking-wide">
                      {t("footer.enquiries")}
                    </p>
                  </div>
                </div>

                <p className="text-[18px] text-[gray] tracking-wide">
                  {t("footer.collection")} hello@velocity.auto
                </p>

                <br />

                <p className="text-[18px] text-[gray] tracking-wide">
                  {t("footer.about")} +1 800 555 0148
                </p>
              </div>
            </div>

            <br />
            <br />

            <div className="border-t-2 border-[#2A2D2F]">
              <p className="text-[gray] pt-10 text-sm">
                © 2026 VELOCITY AUTOMOTIVE. {t("footer.rights")}
                PRIVACY · TERMS
              </p>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
