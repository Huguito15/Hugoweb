export const SITE = {
  name: "Hugo Vallejo García",
  role: "Desarrollador web freelance",
  url: "https://hugovallejo.dev",
  whatsappNumber: "34623187656",
  whatsappDisplay: "623 18 76 56",
  whatsappMessage:
    "Hola Hugo, quiero más información sobre tus servicios web",
  email: "hugovallejogarcia@gmail.com",
};

export const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;

export const emailHref = `mailto:${SITE.email}`;

export const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#proceso", label: "Proceso" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  audience: string;
  icon: "code" | "wrench" | "search" | "refresh";
};

export const SERVICES: Service[] = [
  {
    id: "creacion",
    title: "Creación de páginas web",
    description:
      "Diseño y desarrollo tu web desde cero: rápida, adaptada a móvil y pensada para convertir visitas en clientes, no solo para estar bonita.",
    audience: "Negocios y autónomos que aún no tienen web o quieren empezar de cero.",
    icon: "code",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento web",
    description:
      "Actualizaciones, copias de seguridad, pequeños cambios de contenido y soporte continuo para que tu web nunca se quede parada.",
    audience: "Negocios que ya tienen web y quieren despreocuparse de la parte técnica.",
    icon: "wrench",
  },
  {
    id: "seo",
    title: "Posicionamiento SEO",
    description:
      "Optimizo tu web para que aparezca en Google cuando tus clientes potenciales buscan lo que ofreces: velocidad, contenido y estructura técnica.",
    audience: "Negocios locales que quieren más visibilidad orgánica sin pagar publicidad.",
    icon: "search",
  },
  {
    id: "rediseno",
    title: "Rediseño de webs",
    description:
      "Si tu web actual está desactualizada, es lenta o no convierte, la transformo en una web moderna sin perder lo que ya funciona (contenido, SEO, clientes).",
    audience: "Negocios con una web antigua, lenta o que ya no representa su marca.",
    icon: "refresh",
  },
];

export type Project = {
  id: string;
  name: string;
  location: string;
  category: string;
  url: string;
  summary: string;
  solved: string[];
  tags: string[];
  accent: string;
  accent2: string;
};

export const PROJECTS: Project[] = [
  {
    id: "gal-nails",
    name: "GAL NAILS",
    location: "Santa Coloma de Gramenet, Barcelona",
    category: "Estudio de manicura, pedicura y nail art",
    url: "https://gal-nails.vercel.app/",
    summary:
      "Estudio de manicura y nail art que necesitaba una web capaz de gestionar reservas, mostrar precios con claridad y transmitir la calidad de su trabajo a través de la galería.",
    solved: [
      "Reserva de cita online integrada",
      "Catálogo de servicios y precios",
      "Galería de trabajos realizados",
      "Opiniones de Google integradas",
      "Blog de consejos de uñas",
      "Selector de idioma ES / CA",
    ],
    tags: ["Reservas", "Galería", "Blog", "Multi-idioma"],
    accent: "#ec4899",
    accent2: "#a855f7",
  },
  {
    id: "amazonas",
    name: "Centre Veterinari Amazonas",
    location: "Vallcarca, Gràcia · Barcelona",
    category: "Clínica veterinaria y tienda especializada",
    url: "https://centre-veterinari-amazonas.vercel.app/",
    summary:
      "Clínica veterinaria familiar con tienda especializada que necesitaba transmitir cercanía y confianza, además de organizar servicios, historia del negocio y dudas frecuentes de los dueños de mascotas.",
    solved: [
      "Sección de servicios veterinarios",
      "Tienda especializada",
      "Historia del negocio familiar",
      "Opiniones reales de clientes",
      "Preguntas frecuentes (FAQ)",
      "Blog de cuidados para mascotas",
    ],
    tags: ["Tienda", "Reseñas", "FAQ", "Blog"],
    accent: "#22c55e",
    accent2: "#0ea5e9",
  },
  {
    id: "dynamic",
    name: "Dynamic Casaments",
    location: "Sabadell y Barcelona",
    category: "Fotografía y vídeo cinematográfico de bodas",
    url: "https://web-dynamic-red.vercel.app/",
    summary:
      "Estudio de fotografía y vídeo de bodas que quería una web con impacto visual desde el primer segundo, capaz de mostrar su trabajo audiovisual y sus paquetes de precios con total claridad.",
    solved: [
      "Vídeo de fondo en el hero",
      "Paquetes de precios detallados",
      "Galería filtrable por categorías",
      "Blog de inspiración para bodas",
      "Selector de idioma ES / CA / EN",
    ],
    tags: ["Vídeo", "Galería filtrable", "Multi-idioma"],
    accent: "#7c3aed",
    accent2: "#f59e0b",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Me cuentas tu idea",
    description:
      "Hablamos por WhatsApp, email o videollamada sobre tu negocio, qué necesitas y qué objetivo quieres conseguir con tu web.",
  },
  {
    step: "02",
    title: "Te propongo una solución y presupuesto",
    description:
      "Te envío una propuesta clara, con alcance y precio cerrado. Sin letra pequeña ni sorpresas a mitad de proyecto.",
  },
  {
    step: "03",
    title: "Diseño y desarrollo",
    description:
      "Diseño y programo tu web, y te la voy enseñando en distintas fases para que puedas dar tu opinión antes de que esté terminada.",
  },
  {
    step: "04",
    title: "Entrega y mantenimiento",
    description:
      "Publico tu web, te explico cómo funciona y, si lo necesitas, me encargo del mantenimiento continuo para que no tengas que preocuparte de nada.",
  },
];

export type FaqItem = { question: string; answer: string };

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Cuánto tarda en estar lista mi web?",
    answer:
      "Depende del alcance, pero una web como las de mi portfolio suele tardar entre 2 y 4 semanas desde que tenemos claro el contenido y el diseño. Te doy un plazo concreto en el presupuesto antes de empezar.",
  },
  {
    question: "¿Qué necesito darte para empezar?",
    answer:
      "Con los textos e imágenes de tu negocio (o ayudarte a definirlos), tu logo si ya lo tienes, y una idea de qué quieres que la web consiga, es suficiente para empezar. Si no tienes algo de esto, te ayudo a resolverlo.",
  },
  {
    question: "¿El precio incluye mantenimiento?",
    answer:
      "El desarrollo inicial y el mantenimiento son servicios independientes. Muchos clientes contratan el mantenimiento después de la entrega para despreocuparse de actualizaciones y pequeños cambios, pero no es obligatorio.",
  },
  {
    question: "¿Me ayudas con el dominio y el hosting?",
    answer:
      "Sí. Te asesoro sobre qué dominio y hosting te conviene según tu proyecto, y puedo encargarme de toda la configuración técnica para que tú no tengas que tocar nada.",
  },
  {
    question: "¿Qué pasa si quiero hacer cambios después de la entrega?",
    answer:
      "Totalmente normal y esperable. Los pequeños cambios puntuales pueden hacerse bajo demanda, y si prevés que vas a necesitar cambios frecuentes, el plan de mantenimiento es la opción más cómoda y económica.",
  },
  {
    question: "¿Trabajas con negocios fuera de Barcelona?",
    answer:
      "Sí, trabajo en remoto con clientes de toda España. Toda la comunicación se hace por WhatsApp, email y videollamada, así que la distancia no es un problema.",
  },
];
