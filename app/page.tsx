import Link from "next/link";
import { Container, Eyebrow, IndexNumber, Section, SectionHeading, Button, TextLink } from "@/components/ui";
import { Reveal, Rule } from "@/components/reveal";
import { PhotoSlot } from "@/components/photo-slot";
import { OrchidLine, Pines } from "@/components/motifs";
import { KusiNunaMark } from "@/components/brand";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import {
  classes,
  datosMaylen,
  mensajeReserva,
  mostrarTestimonios,
  promoNavidad,
  schedule,
  tallerActual,
  testimonials,
} from "@/lib/content";
import { promoNavidadActiva, promoNavidadHasta, temporadaNavidenaActiva } from "@/lib/promo";
import { contact, site, whatsappUrl } from "@/lib/site";

export default function HomePage() {
  const promo = promoNavidadActiva();
  const temporada = temporadaNavidenaActiva();

  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════════════════
          Una sola retícula para los dos tamaños (un solo <h1>).
          Móvil (<lg): la columna de texto es `display: contents`, así sus
          piezas se ordenan con `order-*` alrededor de la foto: Eyebrow → foto
          en arco anclada al borde derecho → titular montado sobre el pie de
          la foto → frase corta → CTA de WhatsApp → avisos compactos. El ancho
          de la foto depende del alto de pantalla (`svh`): a 390×844 el titular
          y el CTA entran sin scroll — lo mide scripts/shoot.mjs.
          Escritorio: la rejilla 7/5 de siempre, con el párrafo largo. */}
      <section className="relative isolate overflow-hidden pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pt-28 lg:pt-44">
        {/* Temporada: pinos de una línea en la esquina inferior izquierda —
            bajo los avisos cortos, nunca detrás del titular ni del párrafo. */}
        {temporada && (
          <Pines
            delay={500}
            className="absolute -left-16 bottom-0 -z-10 h-[16rem] w-[13rem] text-leaf/[0.18] sm:-left-8 lg:left-0 lg:h-[26rem] lg:w-[21rem]"
          />
        )}
        {/* Arco fantasma: el motivo de marca, enorme y casi invisible.
            `.veil` difumina los bordes — un bloque sólido dejaba una costura
            recta atravesando el párrafo en pantallas medianas. */}
        <div
          aria-hidden
          className="veil pointer-events-none absolute -right-1/4 -top-16 -z-10 h-[34rem] w-[34rem] bg-leaf-veil sm:h-[42rem] sm:w-[42rem] lg:-right-40 lg:h-[52rem] lg:w-[52rem]"
        />

        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="contents lg:col-span-7 lg:block lg:pt-10">
              <Eyebrow immediate className="order-1">
                {temporada ? "Temporada navideña · Arequipa y online" : `${site.city}, ${site.country}`}
              </Eyebrow>

              {/* Montado sobre el pie de la foto en móvil (`-mt-*`, z-10): el
                  degradado de papel al pie de la foto le da fondo legible. */}
              <h1 className="relative z-10 order-3 -mt-12 text-hero font-light sm:-mt-16 lg:mt-8">
                <Reveal immediate as="span" className="block">
                  Respira.
                </Reveal>
                <Reveal immediate as="span" delay={110} className="block italic text-orchid-deep">
                  Muévete.
                </Reveal>
                <Reveal immediate as="span" delay={220} className="block">
                  Vuelve a ti.
                </Reveal>
              </h1>

              {/* Móvil: una frase de dos líneas. El párrafo largo, sólo en escritorio. */}
              <Reveal immediate
                as="p"
                delay={320}
                className="order-4 mt-4 max-w-[30ch] text-lead font-light leading-snug text-bark-soft lg:hidden"
              >
                Yoga, pilates y acroyoga en {site.city} o desde donde estés.
              </Reveal>
              <Reveal immediate
                as="p"
                delay={340}
                className="mt-9 hidden max-w-[44ch] text-lead font-light text-bark-soft lg:block"
              >
                Soy Maylen. Enseño yoga acrobático, pilates, vinyasa e iniciación en{" "}
                {site.city} o desde donde estés — grupos de pocas personas, sesiones
                privadas y clases en vivo, al ritmo del cuerpo con el que llegues hoy.
              </Reveal>

              {/* Jerarquía de CTAs: reservar por WhatsApp es la acción principal
                  en todos los tamaños; ver clases y precios, la secundaria. */}
              <Reveal immediate delay={420} className="order-5 mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-11">
                <a
                  href={whatsappUrl(mensajeReserva)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta
                  data-hero-cta
                  className="press group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-orchid px-5 text-center font-sans text-label font-medium uppercase leading-tight tracking-[0.1em] text-white transition-colors duration-300 hover:bg-orchid-deep sm:w-auto sm:gap-3 sm:px-7 sm:tracking-[0.16em]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  Reserva tu clase por WhatsApp
                </a>
                <Button href="/clases" variant="outline" className="w-full sm:w-auto">
                  Ver clases y precios
                </Button>
              </Reveal>

              {/* Dónde y cuándo + avisos, compactos y justo bajo el CTA. Los
                  avisos son una línea cada uno, nunca una banda: el del taller
                  lleva el filete azul (su firma), el de temporada va en verde
                  de hoja para no duplicar el azul. */}
              <div className="order-6 mt-7 flex flex-col items-start gap-2.5 lg:mt-12 lg:gap-3">
                <Reveal immediate
                  delay={500}
                  className="flex items-center gap-2.5 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep"
                >
                  <KusiNunaMark className="h-5 w-[1.2rem]" />
                  <span>
                    Kusi Nuna y online por Meet <span aria-hidden>·</span> Horarios flexibles
                  </span>
                </Reveal>

                {promo && (
                  <Reveal immediate delay={580} className="mt-2 max-w-full lg:mt-5">
                    <Link
                      href="/clases#tarifas"
                      className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-leaf/40 py-1.5 pl-2 pr-4 transition-colors duration-500 ease-out hover:border-leaf hover:bg-leaf-veil"
                    >
                      <span className="shrink-0 rounded-full bg-leaf-deep px-3 py-1 font-sans text-label font-medium uppercase tracking-[0.16em] text-white">
                        {promoNavidad.etiqueta}
                      </span>
                      <span className="text-sm leading-snug text-bark">
                        {promoNavidad.textoPromo} hasta el {promoNavidadHasta}
                      </span>
                      <ArrowIcon className="h-4 w-4 shrink-0 text-leaf-deep transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                )}

                {tallerActual.activo && tallerActual.mostrarPromoEnInicio && (
                  <Reveal immediate delay={promo ? 660 : 580} className={`max-w-full ${promo ? "" : "mt-2 lg:mt-5"}`}>
                    <Link
                      href="/taller"
                      className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-azure/35 py-1.5 pl-2 pr-4 transition-colors duration-500 ease-out hover:border-azure hover:bg-azure-veil"
                    >
                      <span className="shrink-0 rounded-full bg-azure-deep px-3 py-1 font-sans text-label font-medium uppercase tracking-[0.16em] text-white">
                        Taller
                      </span>
                      <span className="text-sm leading-snug text-bark">{tallerActual.textoPromo}</span>
                      <ArrowIcon className="h-4 w-4 shrink-0 text-azure-deep transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                )}
              </div>
            </div>

            {/* La foto: en móvil un arco 4:5 de ~78vw anclado al borde derecho
                (sale un poco del margen), con el ancho acotado por el alto de
                pantalla para que el CTA entre en el primer pantallazo; un
                degradado de papel al pie deja montar el titular encima. En
                escritorio, la columna 5/12 de siempre (3:4). */}
            <div className="order-2 mt-6 lg:order-none lg:col-span-5 lg:mt-0">
              <div className="relative ml-auto -mr-3 w-[min(78vw,26rem,calc(42svh*0.8))] sm:-mr-5 lg:mr-0 lg:w-auto">
                <PhotoSlot
                  caption="Maylen meditando bajo un árbol, luz natural — vertical 3:4"
                  src="/fotos/hero.webp"
                  alt="Maylen meditando sentada en el césped bajo un árbol, con los ojos cerrados y el rostro hacia la luz"
                  position="object-[50%_40%]"
                  depth
                  ratio="aspect-[4/5] lg:aspect-[3/4]"
                  tone="leaf"
                  delay={200}
                  priority
                  sizes="(max-width: 1024px) 78vw, 40vw"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-x-4 -bottom-4 h-[26%] bg-gradient-to-t from-sand via-sand/80 to-transparent lg:hidden"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══ MAYLEN ════════════════════════════════════════════════════════
          Quién da la clase, junto a su arco: nombre, dónde enseña, tres datos
          numerados (sólo hechos confirmados; ver `datosMaylen`) y la acción. */}
      <Section tone="sand" className="!pt-24 sm:!pt-32">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <PhotoSlot
                caption="Maylen acompañando una postura invertida — vertical 4:5"
                src="/fotos/sobre-maylen.webp"
                alt="Maylen sonríe mientras sostiene las piernas de una alumna en una postura invertida sobre la esterilla, en el parque"
                ratio="aspect-[4/5]"
                tone="orchid"
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="mx-auto max-w-sm lg:max-w-none"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Eyebrow>Profesora de yoga · Centro Kusi Nuna, {site.city}</Eyebrow>
              <Reveal as="h2" delay={80} className="mt-6 text-display font-light">
                Maylen Aguedo
              </Reveal>
              <Reveal as="p" delay={160} className="mt-6 max-w-[44ch] text-lead font-light text-bark-soft">
                No hace falta tocarse los pies ni saber respirar de una forma especial.
                Hace falta <span className="italic text-orchid-deep">llegar</span>; del
                resto nos encargamos juntas, sin prisa.
              </Reveal>

              {/* TODO(Maylen): años enseñando y formación certificada — pendientes
                  de confirmar (ver `datosMaylen` en lib/content.ts). */}
              <ol className="mt-10">
                {datosMaylen.map((dato, index) => (
                  <li key={dato.index}>
                    <Rule delay={index * 70} />
                    <Reveal delay={index * 70 + 60} className="flex items-baseline gap-5 py-5">
                      <IndexNumber>{dato.index}</IndexNumber>
                      <div>
                        <p className="font-display text-xl font-light text-bark sm:text-2xl">{dato.titulo}</p>
                        <p className="mt-1 text-sm leading-relaxed text-bark-soft">{dato.detalle}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
                <li aria-hidden>
                  <Rule delay={datosMaylen.length * 70} />
                </li>
              </ol>

              <Reveal
                delay={320}
                className="mt-9 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center"
              >
                <Button href={whatsappUrl("Hola Maylen, quería escribirte sobre tus clases.")} external cta>
                  Escríbele a Maylen
                </Button>
                <TextLink href="/sobre-maylen">Conoce su historia</TextLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ══ ÍNDICE DE CLASES ══════════════════════════════════════════════
          Un índice tipográfico, no una cuadrícula de tarjetas: cada clase es
          una fila con su número, separada por una línea que se dibuja sola. */}
      <Section tone={temporada ? "veil" : "deep"} id="clases">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Qué practicamos"
                title={
                  <>
                    Cuatro maneras
                    <br />
                    <span className="italic text-orchid-deep">de moverse</span>
                  </>
                }
                lead="De la quietud del suelo al vuelo en pareja. Todas comparten lo mismo: progresiones claras y ninguna prisa."
              />
              <Reveal delay={300} className="mt-10 hidden lg:block">
                <Button href="/clases" variant="outline">
                  Todos los detalles
                </Button>
              </Reveal>
            </div>

            <ul className="lg:col-span-7 lg:col-start-6">
              {classes.map((klass, index) => (
                <li key={klass.id}>
                  <Rule delay={index * 70} tone="bark" />
                  <Reveal delay={index * 70 + 60}>
                    <Link
                      href={`/clases#${klass.id}`}
                      className="group flex items-start gap-5 py-7 sm:gap-8 sm:py-9"
                    >
                      <IndexNumber className="pt-1.5 transition-colors duration-500 group-hover:text-orchid">
                        {klass.index}
                      </IndexNumber>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-title font-light transition-colors duration-500 group-hover:text-orchid-deep">
                          {klass.name}
                        </h3>
                        <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-bark-soft">
                          {klass.tagline}
                        </p>
                        <p className="mt-4 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                          {klass.duration} · {klass.level}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="mt-2 hidden font-display text-2xl font-light text-leaf-deep transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:block"
                      >
                        →
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
              <li>
                <Rule delay={classes.length * 70} tone="bark" />
              </li>
            </ul>

            <Reveal delay={200} className="lg:hidden">
              <Button href="/clases" variant="outline" className="w-full sm:w-auto">
                Todos los detalles
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ══ TESTIMONIOS ═══════════════════════════════════════════════════
          Se enciende con `mostrarTestimonios` (lib/content.ts). */}
      {mostrarTestimonios && (
        <Section tone="sand">
          <Container size="wide">
            <SectionHeading
              eyebrow="Quienes practican aquí"
              title={
                <>
                  Lo que cuentan
                  <br />
                  <span className="italic text-orchid-deep">de la clase</span>
                </>
              }
              align="center"
              className="mx-auto"
            />

            <ul className="mt-16 grid gap-10 sm:mt-20 lg:grid-cols-3 lg:gap-12">
              {testimonials.map((item, index) => (
                <li key={item.name}>
                  <Reveal delay={index * 90} as="figure" className="flex h-full flex-col">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-7 w-7 text-leaf"
                      fill="currentColor"
                    >
                      <path d="M9.5 6C6.5 7.5 5 10 5 13v5h6v-6H8c0-2 .8-3.4 2.4-4.3L9.5 6Zm9 0C15.5 7.5 14 10 14 13v5h6v-6h-3c0-2 .8-3.4 2.4-4.3L18.5 6Z" />
                    </svg>
                    <blockquote className="mt-6 flex-1 font-display text-xl font-light italic leading-[1.55] text-bark sm:text-[1.35rem]">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-7">
                      <Rule delay={index * 90 + 120} className="max-w-16" />
                      <p className="mt-5 font-sans text-sm font-medium text-bark">{item.name}</p>
                      <p className="mt-1 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                        {item.detail}
                      </p>
                    </figcaption>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {/* ══ HORARIOS ══════════════════════════════════════════════════════
          Orientativo a propósito: el horario real se cierra por WhatsApp.
          Banda azul: el acento secundario entra aquí, una vez, con calma. */}
      <Section tone="azure">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Cuándo"
                tone="azure"
                title={
                  <>
                    Un horario que
                    <br />
                    <span className="italic text-orchid-deep">se adapta</span>
                  </>
                }
                lead="Estas son las franjas habituales, no un calendario cerrado. Si ninguna te sirve, escríbeme y buscamos una que sí."
              />
              <Reveal delay={300} className="mt-10">
                <Button href="/contacto" cta>Coordinar un horario</Button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl>
                {schedule.map((slot, index) => (
                  <div key={`${slot.days}-${slot.time}`}>
                    <Rule delay={index * 70} />
                    <Reveal
                      delay={index * 70 + 60}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 py-6"
                    >
                      <dt className="font-display text-xl font-light text-bark sm:text-2xl">
                        {slot.days}
                        <span className="ml-3 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                          {slot.note}
                        </span>
                      </dt>
                      <dd className="font-sans text-sm font-medium tracking-wide text-bark-soft">
                        {slot.time}
                      </dd>
                    </Reveal>
                  </div>
                ))}
                <Rule delay={schedule.length * 70} />
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      {/* ══ CIERRE ════════════════════════════════════════════════════════ */}
      <Section tone="bark" className="relative isolate overflow-hidden">
        {/* Orquídea de una línea, descolgada en una esquina: el gesto floral
            sobre el fondo oscuro, en orquídea claro y muy tenue. */}
        <OrchidLine
          delay={200}
          className="absolute -right-8 bottom-6 -z-10 h-[20rem] w-[14rem] text-orchid-light/40 sm:right-6 sm:h-[24rem] lg:right-20"
        />
        <Container size="narrow" className="text-center">
          <Eyebrow tone="light" className="justify-center">
            Primer paso
          </Eyebrow>
          <Reveal as="h2" delay={100} className="mt-8 text-display font-light">
            La primera clase
            <br />
            <span className="italic text-orchid-light">no compromete a nada</span>
          </Reveal>
          <Reveal as="p" delay={200} className="mx-auto mt-7 max-w-[46ch] text-lead font-light text-sand/80">
            Escríbeme y me cuentas cómo está tu cuerpo, qué te gustaría probar y
            cuándo te vendría bien. Sin formularios y sin compromiso.
          </Reveal>
          <Reveal delay={300} className="mt-11 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center">
            <Button href="/contacto" cta>Escríbeme</Button>
            <Button href="/sobre-maylen" variant="light">
              Sobre Maylen
            </Button>
          </Reveal>
          <Reveal as="p" delay={400} className="mt-10 font-sans text-sm tracking-wide text-sand-muted">
            {contact.location} · y online por Meet
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
