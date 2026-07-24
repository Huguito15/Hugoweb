import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import ProjectPreview from "./ProjectPreview";
import { PROJECTS } from "@/lib/constants";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Portfolio
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Proyectos reales, resultados reales
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Tres negocios locales, tres webs a medida, en producción ahora
            mismo.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                  i % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                <div className="glow-ring overflow-hidden rounded-2xl border border-border bg-surface [direction:ltr]">
                  <ProjectPreview project={project} />
                </div>

                <div className="[direction:ltr]">
                  <p className="text-sm font-medium text-muted">
                    {project.category} · {project.location}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {project.solved.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-accent/30 transition-transform hover:scale-105 hover:shadow-lg hover:shadow-accent/40"
                  >
                    Ver web en vivo
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
