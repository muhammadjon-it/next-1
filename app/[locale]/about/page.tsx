
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Monitor,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Shadcn UI",
  "Redux Toolkit",
  "Zustand",
  "TanStack Query",
  "Git & GitHub",
];

const About = () => {
  const t = useTranslations("About");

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
        <div className="flex items-start justify-center">
          <img
            src="/Images/Image_2.png"
            alt="Pirov Muhammadjon"
            className="w-full object-cover"
          />
        </div>

        <div>
          <div className="mb-6 flex items-center gap-3">
            <User className="text-[#0755a4]" size={22} />
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#0755a4]">
              {t("whoIAm")}
            </p>
          </div>

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            {t("intro")}
          </h2>

          <p className="mt-7 leading-8 text-slate-500">
            {t("paragraphOne")}
          </p>

          <p className="mt-5 leading-8 text-slate-500">
            {t("paragraphTwo")}
          </p>

          <div className="mt-9 grid gap-6 border-t border-slate-200 pt-7 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-400">{t("fullName")}</p>
              <p className="mt-2 font-semibold">Pirov Muhammadjon</p>
            </div>

            <div>
              <p className="text-sm text-slate-400">{t("profession")}</p>
              <p className="mt-2 font-semibold">Frontend Developer</p>
            </div>

            <div>
              <p className="text-sm text-slate-400">{t("education")}</p>
              <p className="mt-2 font-semibold">Softclub.tj</p>
            </div>

            <div>
              <p className="text-sm text-slate-400">{t("mainTechnology")}</p>
              <p className="mt-2 font-semibold">React & Next.js</p>
            </div>
          </div>

          <Link
            href="/projects"
            className="mt-9 inline-flex items-center gap-3 bg-[#0755a4] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
          >
            {t("exploreProjects")} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-[#f7f9fc]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <GraduationCap className="text-[#0755a4]" size={23} />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
                {t("education")}
              </p>
            </div>

            <h2 className="text-3xl font-bold sm:text-4xl">
              {t("learningJourney")}
            </h2>
          </div>

          <div className="border-l-2 border-[#0755a4] pl-7">
            <p className="text-sm font-semibold text-[#0755a4]">
              {t("education")}
            </p>

            <h3 className="mt-3 text-xl font-bold">Softclub.tj</h3>

            <p className="mt-3 max-w-2xl leading-7 text-slate-500">
              {t("educationDescription")}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <Code2 className="text-[#0755a4]" size={23} />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
              {t("mySkills")}
            </p>
          </div>

          <h2 className="text-3xl font-bold sm:text-4xl">
            {t("technologiesTitle")}
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-slate-500">
            {t("technologiesDescription")}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className="flex items-center gap-4 border border-slate-200 p-5 transition hover:border-[#0755a4]"
            >
              <span className="text-sm font-bold text-[#0755a4]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-sm font-semibold">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 px-6 py-16 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <Monitor size={20} className="text-[#0755a4]" />
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#0755a4]">
                {t("whatsNext")}
              </p>
            </div>

            <h2 className="text-2xl font-bold">
              {t("buildTogether")}
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#0755a4] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
          >
            {t("contactMe")} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
