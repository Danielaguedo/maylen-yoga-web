import Image from "next/image";
import Link from "next/link";
import { KusiNunaLogo } from "./brand";
import { InstagramIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "./icons";
import { Container } from "./ui";
import { contact, nav, site, whatsappUrl } from "@/lib/site";

const instagramThumbs = [
  "/fotos/hero.webp",
  "/fotos/clase-acroyoga.webp",
  "/fotos/clase-vinyasa.webp",
  "/fotos/clase-pilates.webp",
  "/fotos/formacion.webp",
  "/fotos/taller.webp",
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bark text-sand">
      <Container size="wide" className="py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Marca */}
          <div className="lg:col-span-4">
            {/* Logo completo: a este tamaño «CENTRO DE YOGA» todavía se lee. */}
            <KusiNunaLogo className="h-36 w-[10.3rem] text-sand/90" />
            <p className="mt-6 font-display text-xl font-normal tracking-tight">
              Maylen Aguedo
            </p>
            <p className="mt-5 max-w-[32ch] font-display text-2xl font-light italic leading-snug text-sand/90">
              Respira. Muévete. Vuelve a ti.
            </p>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-sand-muted">
              Yoga acrobático, pilates, vinyasa e iniciación en {site.city}, {site.country}.
            </p>
          </div>

          {/* Navegación */}
          <nav aria-label="Pie de página" className="lg:col-span-3">
            <h2 className="font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] text-leaf-light">
              Navegación
            </h2>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-draw inline-flex min-h-11 items-center font-display text-lg font-light text-sand transition-colors duration-300 hover:text-leaf-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] text-leaf-light">
              Contacto
            </h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-center gap-3 text-sand transition-colors duration-300 hover:text-orchid-light"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-leaf-light transition-colors duration-300 group-hover:text-orchid-light" />
                  {contact.phoneDisplay}
                </a>
              </li>
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex min-h-11 items-center gap-3 break-all text-sand transition-colors duration-300 hover:text-orchid-light"
                  >
                    <MailIcon className="h-[18px] w-[18px] shrink-0 text-leaf-light transition-colors duration-300 group-hover:text-orchid-light" />
                    {contact.email}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-center gap-3 text-sand transition-colors duration-300 hover:text-orchid-light"
                >
                  <InstagramIcon className="h-[18px] w-[18px] shrink-0 text-leaf-light transition-colors duration-300 group-hover:text-orchid-light" />
                  {contact.instagramHandle}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 text-sand-muted">
                <MapPinIcon className="h-[18px] w-[18px] shrink-0 text-leaf-light" />
                {contact.location}
              </li>
            </ul>
          </div>

          {/* Instagram — una selección de fotos de clase */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] text-leaf-light">
              En Instagram
            </h2>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 grid grid-cols-3 gap-1.5 sm:max-w-[13rem] lg:max-w-none"
              aria-label={`Ver el Instagram de Maylen, ${contact.instagramHandle}`}
            >
              {/* Miniaturas en mini-arco, decorativas: el enlace ya lleva la etiqueta. */}
              {instagramThumbs.map((src) => (
                <span
                  key={src}
                  className="relative aspect-square overflow-hidden rounded-t-full rounded-b-[3px] border border-sand/15 transition-colors duration-500 ease-out hover:border-leaf-light/50"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 33vw, 80px"
                    className="object-cover opacity-90 transition-opacity duration-500 ease-out hover:opacity-100"
                  />
                </span>
              ))}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-sand/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-sand-muted">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-sand-muted">
            Hecho con calma en {site.city}, {site.country}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
