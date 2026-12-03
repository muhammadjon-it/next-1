
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { code: "en", label: "EN" },
  { code: "tg", label: "TJ" },
  { code: "ru", label: "RU" },
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center gap-1 border border-slate-200 p-1">
      {languages.map((language) => (
        <button
          key={language.code}
          onClick={() =>
            router.replace(pathname, {
              locale: language.code,
            })
          }
          className={`px-3 py-2 text-xs font-semibold transition ${
            locale === language.code
              ? "bg-[#0755a4] text-white"
              : "text-slate-500 hover:text-[#0755a4]"
          }`}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
