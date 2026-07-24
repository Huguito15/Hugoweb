import Link from "next/link";
import { NAV_LINKS, SITE, whatsappHref, emailHref } from "@/lib/constants";

const LEGAL_LINKS = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/cookies", label: "Cookies" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-alt">
      <div className="container-px mx-auto max-w-6xl py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <a href="#top" className="font-display text-lg font-semibold text-foreground">
              Hugo<span className="text-accent">.</span>Vallejo
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Desarrollador web freelance. Creo páginas web que ayudan a
              negocios locales a conseguir más clientes.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Navegación</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Contacto</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  WhatsApp: {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={emailHref}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {SITE.name}. Todos los derechos
            reservados.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
