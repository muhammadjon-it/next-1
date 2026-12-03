
import {
  ArrowUpRight,
  Send,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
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
  "Redux Toolkit",
  "Zustand",
  "TanStack Query",
  "Git & GitHub",
];

const projects = [
  {
    number: "01",
    title: "TrackCode Manager",
    description: "trackCodeDescription",
    stack: "Electron · React · Vite",
  },
  {
    number: "02",
    title: "TaskFlow",
    description: "taskFlowDescription",
    stack: "React · TypeScript · API",
  },
  {
    number: "03",
    title: "Todo Application",
    description: "todoDescription",
    stack: "React · TanStack Query",
  },
];

export default function Home() {
  const t = useTranslations("Home");

  return (
    <main className="min-h-screen bg-white text-[#10243e]">
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-[1.3fr_0.7fr] md:py-32">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-[#0755a4]" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
              {t("role")}
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            {t("greeting")}
            <span className="block text-[#0755a4]">{t("name")}</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-500">
            {t("description")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="flex items-center gap-3 bg-[#0755a4] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
            >
              {t("viewProjects")} <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="flex items-center gap-3 border border-slate-300 px-7 py-4 text-sm font-semibold transition hover:border-[#0755a4] hover:text-[#0755a4]"
            >
              {t("contactMe")} <Send size={17} />
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-5">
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

            <span className="h-px w-16 bg-slate-300" />

            <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
              {t("follow")}
            </span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src="/Images/Image_1.png"
            alt="Pirov Muhammadjon"
            className="w-full max-w-[420px] object-cover"
          />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-bold text-[#0755a4]">01</p>
            <p className="mt-2 text-sm text-slate-500">
              {t("featureOne")}
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-[#0755a4]">02</p>
            <p className="mt-2 text-sm text-slate-500">
              {t("featureTwo")}
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-[#0755a4]">03</p>
            <p className="mt-2 text-sm text-slate-500">
              {t("featureThree")}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
              {t("technologiesSubtitle")}
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t("skills")}
            </h2>
          </div>

          <Code2 size={38} className="text-[#0755a4]" />
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:border-[#0755a4] hover:text-[#0755a4]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f9fc]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
                {t("selectedWork")}
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t("featuredProjects")}
              </h2>
            </div>

            <Link
              href="/projects"
              className="hidden items-center gap-2 text-sm font-semibold text-[#0755a4] sm:flex"
            >
              {t("allProjects")} <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="border border-slate-200 bg-white p-7 transition hover:border-[#0755a4]"
              >
                <p className="text-sm font-bold text-[#0755a4]">
                  {project.number}
                </p>

                <h3 className="mt-8 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-slate-500">
                  {t(project.description)}
                </p>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-medium text-slate-400">
                    {project.stack}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-8 border-l-4 border-[#0755a4] bg-[#f2f6fa] p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
              {t("workTogether")}
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              {t("projectQuestion")}
            </h2>

            <p className="mt-3 text-slate-500">
              {t("projectInvitation")}
            </p>
          </div>

          <Link
            href="/contact"
            className="flex shrink-0 items-center justify-center gap-3 bg-[#0755a4] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#063d7a]"
          >
            {t("getInTouch")} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
