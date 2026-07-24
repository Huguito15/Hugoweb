import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Política de cookies del sitio web de Hugo Vallejo García.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <p>
        Este sitio web utiliza cookies propias y, en su caso, de terceros
        para mejorar tu experiencia de navegación y analizar el uso de la
        web.
      </p>

      <h2>¿Qué es una cookie?</h2>
      <p>
        Una cookie es un pequeño archivo que se almacena en tu navegador y
        que permite reconocer tu dispositivo en visitas sucesivas.
      </p>

      <h2>¿Qué cookies utilizamos?</h2>
      <p>
        <strong>Cookies técnicas necesarias:</strong> imprescindibles para el
        funcionamiento básico de la web, como recordar tu preferencia de
        tema (claro/oscuro) y tu decisión sobre esta misma política de
        cookies.
      </p>
      <p>
        <strong>Cookies de analítica:</strong> solo se activan si aceptas el
        banner de cookies, y nos ayudan a entender cómo se usa la web para
        mejorarla. No se cargará ningún script de analítica hasta que des
        tu consentimiento.
      </p>

      <h2>¿Cómo puedes gestionar las cookies?</h2>
      <p>
        Puedes aceptar o rechazar las cookies no esenciales desde el banner
        que aparece al entrar en la web, y cambiar tu decisión en cualquier
        momento borrando los datos de navegación de tu navegador. También
        puedes configurar tu navegador para bloquear o eliminar las cookies
        instaladas.
      </p>

      <h2>Contacto</h2>
      <p>
        Si tienes dudas sobre esta política de cookies, puedes escribirnos a{" "}
        {SITE.email}.
      </p>
    </LegalPage>
  );
}
