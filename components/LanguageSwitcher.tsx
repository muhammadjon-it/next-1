"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="bg-[#111315] text-white border border-[#C7A879] rounded-lg px-3 py-2 text-sm cursor-pointer outline-none flex gap-2">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C7A879"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <ellipse cx="12" cy="12" rx="4" ry="10" />
      </svg>
      <select
        value={locale}
        onChange={(e) =>
          router.replace(pathname, {
            locale: e.target.value as "tg" | "ru" | "en",
          })
        }

        className="bg-[#111315] text-white text-sm cursor-pointer outline-none"

      >
        <option value="tg">TG</option>
        <option value="ru">RU</option>
        <option value="en">EN</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;
