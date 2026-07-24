import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Política de privacidad del sitio web de Hugo Vallejo García.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        En {SITE.name} nos tomamos en serio la protección de tus datos
        personales. Esta política explica qué datos recogemos, con qué
        finalidad y qué derechos tienes al respecto, conforme al Reglamento
        (UE) 2016/679 (RGPD) y la LOPDGDD.
      </p>

      <h2>Responsable del tratamiento</h2>
      <p>
        <strong>{SITE.name}</strong> — {SITE.email}
      </p>

      <h2>¿Qué datos recogemos?</h2>
      <p>
        Únicamente los datos que nos facilitas voluntariamente a través del
        formulario de contacto: nombre, email o teléfono, y el mensaje que
        nos envías. No recogemos datos a través de este sitio sin tu
        conocimiento.
      </p>

      <h2>¿Con qué finalidad?</h2>
      <p>
        Utilizamos tus datos exclusivamente para responder a tu consulta o
        solicitud de presupuesto, y para gestionar la relación comercial si
        decides contratar alguno de mis servicios.
      </p>

      <h2>¿Cuánto tiempo conservamos los datos?</h2>
      <p>
        Conservamos tus datos mientras sean necesarios para atender tu
        consulta y, en caso de contratación, durante el tiempo exigido por
        la normativa aplicable.
      </p>

      <h2>¿A quién cedemos tus datos?</h2>
      <p>
        No cedemos tus datos a terceros, salvo obligación legal. El
        formulario de contacto envía el mensaje directamente a mi correo
        electrónico.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión,
        oposición, limitación y portabilidad escribiendo a {SITE.email}.
      </p>
    </LegalPage>
  );
}
