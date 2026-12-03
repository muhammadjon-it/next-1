
import {
  ArrowUpRight,
  Send,
  Phone,
  MessageCircle,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const Contact = () => {
  const t = useTranslations("Contact");

  return (
    <main className="min-h-screen bg-white text-[#10243e]">
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
            {t("subtitle")}
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            {t("title")} <span className="text-[#0755a4]">.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            {t("description")}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
            {t("information")}
          </p>

          <h2 className="text-3xl font-bold">
            {t("talkTitle")}
          </h2>

          <p className="mt-5 leading-8 text-slate-500">
            {t("informationDescription")}
          </p>

          <div className="mt-10 space-y-7">
            <div className="flex items-start gap-4">
              <div className="border border-slate-200 p-3 text-[#0755a4]">
                <Phone size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-400">{t("phone")}</p>
                <a
                  href="tel:+992207551441"
                  className="mt-1 block font-semibold transition hover:text-[#0755a4]"
                >
                  +992 207 55 1441
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="border border-slate-200 p-3 text-[#0755a4]">
                <MessageCircle size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-400">WhatsApp</p>
                <a
                  href="https://wa.me/992207551441"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block font-semibold transition hover:text-[#0755a4]"
                >
                  {t("sendMessage")}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="border border-slate-200 p-3 text-[#0755a4]">
                <Send size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Telegram</p>
                <a
                  href="https://t.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block font-semibold transition hover:text-[#0755a4]"
                >
                  {t("contactTelegram")}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="border border-slate-200 p-3 text-[#0755a4]">
                <FaGithub size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-400">GitHub</p>
                <a
                  href="https://github.com/muhammadjon-it"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block font-semibold transition hover:text-[#0755a4]"
                >
                  github.com/muhammadjon-it
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-5 border-t border-slate-200 pt-7">
            <Link
              href="https://github.com/muhammadjon-it"
              target="_blank"
              aria-label="GitHub"
              className="text-slate-500 transition hover:text-[#0755a4]"
            >
              <FaGithub size={21} />
            </Link>

            <Link
              href="https://www.linkedin.com/"
              target="_blank"
              aria-label="LinkedIn"
              className="text-slate-500 transition hover:text-[#0755a4]"
            >
              <FaLinkedin size={21} />
            </Link>
          </div>
        </div>

        <div className="border border-slate-200 p-7 sm:p-10">
          <h2 className="text-2xl font-bold">
            {t("formTitle")}
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {t("formDescription")}
          </p>

          <form className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("name")}
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder={t("namePlaceholder")}
                  required
                  className="w-full border border-slate-200 px-4 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0755a4]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {t("email")}
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder={t("emailPlaceholder")}
                  required
                  className="w-full border border-slate-200 px-4 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0755a4]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t("subject")}
              </label>
              <input
                type="text"
                name="subject"
                placeholder={t("subjectPlaceholder")}
                required
                className="w-full border border-slate-200 px-4 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0755a4]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t("message")}
              </label>
              <textarea
                name="message"
                placeholder={t("messagePlaceholder")}
                rows={6}
                required
                className="w-full resize-none border border-slate-200 px-4 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0755a4]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-[#0755a4] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
            >
              {t("send")} <ArrowUpRight size={18} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
