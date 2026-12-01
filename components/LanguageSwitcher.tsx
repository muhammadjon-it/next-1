
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <select
      value={locale}
      onChange={(e) =>
        router.replace(pathname, {
          locale: e.target.value as "tg" | "ru" | "en",
        })
      }
      className="bg-[#111315] text-white border border-[#C7A879] rounded-lg px-3 py-2 text-sm cursor-pointer outline-none"
    >
      <option value="tg">TG</option>
      <option value="ru">RU</option>
      <option value="en">EN</option>
    </select>
  );
};

export default LanguageSwitcher;
