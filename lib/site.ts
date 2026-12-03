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

  /** Cambiar por el dominio real cuando se despliegue. */
  url: "https://maylenaguedo.com", // PLACEHOLDER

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
   * Vacío mientras no exista el correo: con "" no se pinta ningún enlace
   * `mailto:` (ni en Contacto ni en el pie). Basta con escribirlo aquí.
   */
  email: "" as string,

  instagramHandle: "@maylen.yoga", // PLACEHOLDER
  instagramUrl: "https://instagram.com/maylen.yoga", // PLACEHOLDER

  /**
   * Dónde da Maylen sus clases presenciales. Kusi Nuna es el lugar; el sitio y
   * el contacto (WhatsApp) siguen siendo de Maylen. La ubicación exacta va por
   * WhatsApp al confirmar la clase.
   */
  studio: {
    name: "Centro de Yoga Kusi Nuna",
    zone: "Alto Libertad, Cerro Colorado",
    city: "Arequipa",
  },
  location: "Centro de Yoga Kusi Nuna — Alto Libertad, Cerro Colorado, Arequipa",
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
