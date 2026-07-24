import { Code2, Wrench, Search, RefreshCw } from "lucide-react";
import Reveal from "./Reveal";
import { SERVICES, type Service } from "@/lib/constants";

const ICONS: Record<Service["icon"], typeof Code2> = {
  code: Code2,
  wrench: Wrench,
  search: Search,
  refresh: RefreshCw,
};

export default function Services() {
  return (
    <section id="servicios" className="bg-background-alt py-24 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Servicios
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Todo lo que necesita tu negocio para destacar online
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Desde crear tu web desde cero hasta mantenerla al día y
            posicionarla en Google.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={i * 0.08}>
                <div className="glow-ring group h-full rounded-2xl border border-border bg-surface p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-md shadow-accent/30 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <p className="mt-4 border-t border-border pt-4 text-sm font-medium text-accent">
                    {service.audience}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
