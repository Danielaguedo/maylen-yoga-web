import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Work_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SnowLoader } from "@/components/snow-loader";
import { BackgroundFlakes } from "@/components/motifs";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { promoNavidad } from "@/lib/content";
import { temporadaNavidenaActiva } from "@/lib/promo";
import { contact, site } from "@/lib/site";

/**
 * La Temporada navideña (promo, nieve, pinos, `gold`) depende de la fecha y
 * toca el layout (pie, menú, nieve), así que TODAS las rutas se regeneran como
 * mucho cada minuto: pasada `promoNavidad.hasta`, el sitio vuelve solo a su
 * estado normal. Next usa el `revalidate` más bajo entre layout y página.
 */
export const revalidate = 60;

/* Display: alto contraste, elegante, con cursiva para los acentos. */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Cuerpo: humanista, cálida, muy legible en pantallas pequeñas. */
const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Vista previa al compartir (WhatsApp, redes). Se resuelve contra `metadataBase`. */
const ogImage = {
  url: "/fotos/og-maylen.jpg",
  width: 1200,
  height: 630,
  alt: "Grupo de alumnos de Maylen Aguedo formando una figura de acroyoga en un parque de Arequipa",
};

/** Título por defecto y de las vistas previas: Arequipa o desde donde estés. */
const defaultTitle = `${site.name} — Yoga y pilates en ${site.city} y online`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "yoga Arequipa",
    "yoga acrobático Arequipa",
    "acroyoga Arequipa",
    "pilates Arequipa",
    "vinyasa Arequipa",
    "yoga Cerro Colorado",
    "yoga online en vivo",
    "clases de yoga por Google Meet",
    "yoga para principiantes",
    "clases privadas de yoga",
    "Maylen Aguedo",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "health",
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
  colorScheme: "light",
  /* Pinta bajo el notch / Dynamic Island: sin esto `env(safe-area-inset-*)`
     vale 0 en iOS y la cabecera, el menú y el botón flotante no se apartan. */
  viewportFit: "cover",
  /* Sin `maximumScale`: el zoom nunca se bloquea. */
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const temporada = temporadaNavidenaActiva();

  return (
    <html
      lang="es-PE"
      className={`${cormorant.variable} ${workSans.variable} h-full antialiased`}
    >
      <head>
        {/* Si el JS falla o está desactivado, el contenido se muestra igual. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;clip-path:none!important;transform:none!important}[data-rule]{transform:scaleX(1)!important}[data-draw]{stroke-dashoffset:0!important}[data-arch-inner]{transform:scale(1)!important}.breathe{animation:none!important}[data-snow-star]{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-sand">
        <a
          href="#contenido"
          className="sr-only rounded-full focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-orchid focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-medium focus:uppercase focus:tracking-[0.16em] focus:text-white"
        >
          Saltar al contenido
        </a>

        {/* Temporada: copos de fondo, el papel (la nieve que cae es el evento). */}
        {temporada && <BackgroundFlakes className="text-azure/[0.1]" />}

        <SiteHeader temporada={temporada} />

        <main id="contenido" className="flex-1">
          {children}
        </main>

        <SiteFooter />

        <WhatsAppFloat />
        {temporada && <SnowLoader hasta={promoNavidad.hasta} />}

        {/* Datos estructurados: ayuda a que Maylen aparezca en búsquedas locales. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              name: site.name,
              description: site.description,
              url: site.url,
              address: {
                "@type": "PostalAddress",
                streetAddress: `${contact.studio.street}, Alto Libertad`,
                addressLocality: contact.studio.district,
                addressRegion: contact.studio.city,
                addressCountry: "PE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: contact.studio.geo.latitude,
                longitude: contact.studio.geo.longitude,
              },
              hasMap: contact.studio.mapsUrl,
              telephone: contact.phoneDisplay,
              ...(contact.email && { email: contact.email }),
              areaServed: [site.city, "Online"],
              sameAs: [contact.instagramUrl],
              knowsAbout: ["Acroyoga", "Pilates", "Vinyasa Yoga", "Yoga para principiantes"],
            }),
          }}
        />
      </body>
    </html>
  );
}
