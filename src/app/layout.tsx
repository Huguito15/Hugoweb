import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Preloader from "@/components/Preloader";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieBanner from "@/components/CookieBanner";
import { SITE } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hugo Vallejo García | Desarrollador web freelance en Barcelona",
    template: "%s | Hugo Vallejo García",
  },
  description:
    "Creo páginas web que ayudan a negocios locales a conseguir más clientes. Desarrollo web a medida, mantenimiento, SEO y rediseño de webs desactualizadas.",
  keywords: [
    "desarrollador web freelance",
    "creación de páginas web",
    "diseño web Barcelona",
    "mantenimiento web",
    "SEO",
    "rediseño de páginas web",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE.url,
    siteName: SITE.name,
    title: "Hugo Vallejo García | Desarrollador web freelance",
    description:
      "Creo páginas web que ayudan a negocios locales a conseguir más clientes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hugo Vallejo García | Desarrollador web freelance",
    description:
      "Creo páginas web que ayudan a negocios locales a conseguir más clientes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  description:
    "Desarrollador web freelance especializado en creación de páginas web, mantenimiento, SEO y rediseño para negocios locales.",
  areaServed: "ES",
  founder: {
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Desarrollador web freelance",
  },
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Creación de páginas web" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mantenimiento web" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Posicionamiento SEO" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Rediseño de páginas web" } },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Preloader />
          {children}
          <WhatsAppButton />
          <CookieBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
