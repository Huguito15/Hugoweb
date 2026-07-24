import Reveal from "./Reveal";
import { GraduationCap, Target, Heart } from "lucide-react";

const POINTS = [
  {
    icon: GraduationCap,
    title: "Formación técnica",
    description:
      "Ciclo Formativo de Grado Medio en Informática. Una base sólida en programación y sistemas que aplico a cada proyecto.",
  },
  {
    icon: Target,
    title: "Enfoque en resultados",
    description:
      "No diseño webs bonitas sin más: cada decisión busca que tu negocio consiga más clientes, reservas o ventas.",
  },
  {
    icon: Heart,
    title: "Trato cercano",
    description:
      "Trabajo con negocios locales que a menudo nunca han encargado una web. Te explico todo en un lenguaje claro, sin tecnicismos.",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">
              Sobre mí
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Hola, soy Hugo Vallejo
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Me dedico al desarrollo web porque me gusta resolver un
              problema muy concreto: que un negocio pequeño o autónomo
              tenga la misma presencia online que una gran empresa, sin
              pagar precios de agencia ni depender de plantillas genéricas.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Cada proyecto lo trato como si fuera mi propio negocio: cuido
              el diseño, la velocidad de carga y que la web sea fácil de
              encontrar en Google. Mi objetivo no es solo entregar una web,
              es que te ayude a crecer.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {POINTS.map((point, i) => (
              <Reveal
                key={point.title}
                delay={i * 0.1}
                className={point.title === "Trato cercano" ? "sm:col-span-2" : ""}
              >
                <div className="glow-ring h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <point.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
