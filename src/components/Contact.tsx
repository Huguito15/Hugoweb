"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Mail, Send } from "lucide-react";
import Reveal from "./Reveal";
import { SITE, whatsappHref, emailHref } from "@/lib/constants";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Nuevo proyecto web — ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nContacto: ${contact}\n\nQué necesita:\n${message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contacto" className="bg-background-alt py-24 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Contacto
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Hablemos de tu proyecto
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Cuéntame qué necesitas y te respondo lo antes posible, sin
            compromiso.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <Reveal className="flex flex-col gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted">WhatsApp</p>
                <p className="text-lg font-semibold text-foreground">
                  {SITE.whatsappDisplay}
                </p>
              </div>
            </a>

            <a
              href={emailHref}
              className="glow-ring flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-muted">Email</p>
                <p className="truncate text-lg font-semibold text-foreground">
                  {SITE.email}
                </p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glow-ring rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact" className="text-sm font-medium text-foreground">
                    Email o teléfono
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  ¿Qué necesitas?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-accent/30 transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Enviar mensaje
                <Send className="h-4 w-4" />
              </button>

              <p
                role="status"
                className={`mt-4 text-sm text-accent transition-opacity ${
                  status === "sent" ? "opacity-100" : "opacity-0"
                }`}
              >
                Se ha abierto tu cliente de correo con el mensaje listo para
                enviar.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
