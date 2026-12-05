import { tallerActual } from "./content";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — single source of truth for every real-world detail.
 *
 *  ⚠️  TODO ANTES DE PUBLICAR: cada valor marcado con `PLACEHOLDER`
 *      debe reemplazarse con los datos reales de Maylen.
 *      No hay datos de contacto reales en ninguna otra parte del código.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Maylen Aguedo",
  role: "Instructora de yoga y pilates",
  city: "Arequipa",
  country: "Perú",

  /**
   * Dominio canónico (Vercel). maylenyoga.com sin www redirige aquí con 308.
   * Lo usan metadataBase, canonical, Open Graph, JSON-LD, sitemap y robots.
   */
  url: "https://www.maylenyoga.com",

  description:
    "Clases de yoga acrobático, pilates, vinyasa e iniciación en Arequipa o desde donde estés: grupos reducidos en el Centro de Yoga Kusi Nuna, sesiones privadas y clases online en vivo por Meet.",
} as const;

export const contact = {
  /** Formato internacional, sólo dígitos — se usa para el enlace wa.me */
  whatsappNumber: "51992003726",
  /** Cómo se muestra en pantalla */
  phoneDisplay: "+51 992 003 726",
  /** Formato tel: para marcar desde el móvil */
  phoneHref: "+51992003726",

  /**
   * Buzón en Zoho (dominio maylenyoga.com). Con "" no se pinta ningún enlace
   * `mailto:` (ni en Contacto ni en el pie) y sale del JSON-LD.
   */
  email: "maylen.aguedo@maylenyoga.com" as string,

  instagramHandle: "@maylenaguedoflores",
  instagramUrl: "https://www.instagram.com/maylenaguedoflores/",

  /**
   * Dónde da Maylen sus clases presenciales. Kusi Nuna es el lugar; el sitio y
   * el contacto (WhatsApp) siguen siendo de Maylen.
   */
  studio: {
    name: "Centro de Yoga Kusi Nuna",
    street: "Av. San Martín 207",
    zone: "Alto Libertad, Cerro Colorado",
    district: "Cerro Colorado",
    city: "Arequipa",
    geo: { latitude: -16.3822279, longitude: -71.5749257 },
    /** «Cómo llegar»: búsqueda en Google Maps, sin iframe de mapa. */
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kusi+Nuna+Av.+San+Martin+207+Cerro+Colorado",
  },
  location: "Centro de Yoga Kusi Nuna — Av. San Martín 207, Alto Libertad, Cerro Colorado, Arequipa",
} as const;

/** Mensaje que se autocompleta al abrir WhatsApp. */
export const whatsappUrl = (message = "Hola Maylen, me gustaría saber más sobre tus clases.") =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

/* /taller sólo aparece mientras `tallerActual.activo` (lib/content.ts) sea true;
   el filtro arrastra cabecera, pie y sitemap. */
export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/clases", label: "Clases" },
  { href: "/taller", label: "Taller" },
  { href: "/sobre-maylen", label: "Sobre Maylen" },
  { href: "/contacto", label: "Contacto" },
].filter((item) => item.href !== "/taller" || tallerActual.activo);
