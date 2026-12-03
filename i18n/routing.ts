
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "tg", "ru"],
  defaultLocale: "en",
  localePrefix: "always",
});
