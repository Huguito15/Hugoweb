import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Aviso legal del sitio web de Hugo Vallejo García.",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal">
      <p>
        En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la
        Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se
        informa de los siguientes datos: el titular de este sitio web es{" "}
        <strong>{SITE.name}</strong>, con contacto de correo electrónico{" "}
        {SITE.email}.
      </p>

      <h2>Objeto</h2>
      <p>
        Este sitio web tiene como finalidad presentar los servicios de
        desarrollo web freelance ofrecidos por {SITE.name}: creación de
        páginas web, mantenimiento web, posicionamiento SEO y rediseño de
        webs existentes.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los contenidos de este sitio web (textos, imágenes, diseño y código)
        son propiedad de {SITE.name} o se utilizan con la debida
        autorización, salvo indicación expresa en contrario. Queda prohibida
        su reproducción total o parcial sin autorización previa.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        {SITE.name} no se hace responsable de los daños y perjuicios que
        pudieran derivarse de interferencias, interrupciones, virus
        informáticos o cualquier otra circunstancia ajena a su control que
        impida el normal funcionamiento de esta web.
      </p>

      <h2>Enlaces a terceros</h2>
      <p>
        Este sitio incluye enlaces a webs de clientes (proyectos de
        portfolio). {SITE.name} no se responsabiliza del contenido de esos
        sitios web de terceros.
      </p>

      <h2>Legislación aplicable</h2>
      <p>
        Las presentes condiciones se rigen por la legislación española. Para
        cualquier controversia derivada del uso de este sitio web, las
        partes se someten a los juzgados y tribunales que correspondan según
        la normativa vigente.
      </p>
    </LegalPage>
  );
}
