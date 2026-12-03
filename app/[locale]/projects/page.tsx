import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const projects = [
  {
    number: "01",
    title: "TrackCode Manager",
    description: "trackCodeDescription",
    category: "desktop",
    technologies: ["Electron", "React", "Vite", "JavaScript"],
    github: "https://github.com/muhammadjon-it",
    demo: "",
  },
  {
    number: "02",
    title: "TaskFlow",
    description: "taskFlowDescription",
    category: "web",
    technologies: ["React", "TypeScript", "Tailwind CSS", "API"],
    github: "https://github.com/muhammadjon-it",
    demo: "",
  },
  {
    number: "03",
    title: "Todo Application",
    description: "todoDescription",
    category: "web",
    technologies: ["React", "TanStack Query", "Axios", "Tailwind CSS"],
    github: "https://github.com/muhammadjon-it",
    demo: "",
  },
];

const Projects = () => {
  const t = useTranslations("Projects");

  return (
    <main className="min-h-screen bg-white text-[#10243e]">
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
            {t("myWork")}
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            {t("title")}{" "}
            <span className="text-[#0755a4]">{t("titleHighlight")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            {t("description")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#0755a4]">
              {t("portfolio")}
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              {t("selectedProjects")}
            </h2>
          </div>

          <FolderCode size={38} className="text-[#0755a4]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="flex flex-col border border-slate-200 bg-white transition hover:border-[#0755a4]"
            >
              <div className="flex aspect-[16/10] items-center justify-center border-b border-slate-200 bg-[#f2f6fa]">
                <div className="flex h-20 w-20 items-center justify-center border border-[#0755a4] text-[#0755a4]">
                  <FolderCode size={36} strokeWidth={1.4} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0755a4]">
                    {project.number}
                  </span>

                  <span className="text-xs font-medium text-slate-400">
                    {t(project.category)}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-500">
                  {t(project.description)}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-5 border-t border-slate-200 pt-5">
                  <Link
                    href={project.github}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#0755a4]"
                  >
                    <FaGithub size={17} />
                    GitHub
                  </Link>

                  {project.demo && (
                    <Link
                      href={project.demo}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0755a4]"
                    >
                      {t("liveDemo")} <ExternalLink size={16} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f2f6fa]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 px-6 py-16 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#0755a4]">
              {t("haveIdea")}
            </p>

            <h2 className="text-2xl font-bold">
              {t("invitation")}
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

export default Projects;