import Reveal from "./Reveal";
import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="proceso" className="py-24 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Cómo trabajo
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Un proceso claro, sin sorpresas
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Sabrás en todo momento en qué fase está tu proyecto y qué viene
            a continuación.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />
          {PROCESS_STEPS.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.12}>
              <div className="relative">
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-lg font-semibold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
