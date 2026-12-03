import Image from "next/image";
import Link from "next/link";
import { KusiNunaLogo } from "./brand";
import { ArrowIcon, InstagramIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "./icons";
import { BarkFlakes, Pines } from "./motifs";
import { Container } from "./ui";
import { temporadaNavidenaActiva } from "@/lib/promo";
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
  const temporada = temporadaNavidenaActiva();

  return (
    <footer className="relative isolate overflow-hidden bg-bark text-sand">
      {/* Temporada: pinos de una línea en leaf-light al 16%. Más opacos, el
          texto claro del pie que les pasa por encima bajaba de AA (2.9:1 a
          40%; lo mide scripts/a11y.mjs). En móvil van arriba a la derecha,
          junto al logo; desde `lg`, en la esquina inferior derecha. `isolate`
          para que el `-z-10` quede sobre el fondo bark. */}
      {temporada && (
        <Pines
          delay={200}
          className="absolute -right-8 top-10 -z-10 h-[13rem] w-[11rem] text-leaf-light/[0.16] sm:right-4 lg:top-auto lg:right-16 lg:-bottom-6 lg:h-[22rem] lg:w-[18rem]"
        />
      )}
      {temporada && <BarkFlakes className="text-sand-muted/15" />}
      {/* `pb-28` bajo `lg`: el botón flotante de WhatsApp nunca tapa la
          última línea de la página. */}
      <Container size="wide" className="pt-16 pb-28 sm:pt-20 lg:pb-20">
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
            <h2 className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-light">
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
            <h2 className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-light">
              Contacto
            </h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  data-cta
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
              <li className="flex gap-3 text-sand-muted">
                <MapPinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-leaf-light" />
                <div>
                  <p className="text-sand">{contact.studio.name}</p>
                  <p className="mt-0.5">
                    {contact.studio.street}, {contact.studio.zone}, {contact.studio.city}
                  </p>
                  <a
                    href={contact.studio.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw mt-1 inline-flex min-h-11 items-center gap-1.5 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-light transition-colors duration-300 hover:text-orchid-light"
                  >
                    Cómo llegar
                    <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Fotos reales de clase (/public/fotos) en sus arcos, enlazando al
              perfil. El título dice lo que son — fotos de clase — y el enlace de
              texto dice adónde llevan: nada que pase por un post de Instagram. */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-light">
              Fotos de clase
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
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-sand transition-colors duration-300 hover:text-orchid-light"
            >
              Más en Instagram
              <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-sand/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-sand-muted">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-sm text-sand-muted">
            Hecho con calma en {site.city}, {site.country}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
