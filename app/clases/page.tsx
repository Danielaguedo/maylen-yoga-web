import type { Metadata } from "next";
import { Container, Eyebrow, IndexNumber, Section, SectionHeading, Button, TextLink } from "@/components/ui";
import { Reveal, Rule } from "@/components/reveal";
import { PhotoSlot } from "@/components/photo-slot";
import { Garland, Pines } from "@/components/motifs";
import { Price } from "@/components/price";
import { ArcMark, ArrowIcon } from "@/components/icons";
import { classes, formats, mensajeOnline, modalidades, pago, rates } from "@/lib/content";
import { precio, promoNavidadActiva, promoNavidadEtiqueta, soles, temporadaNavidenaActiva } from "@/lib/promo";
import { contact, site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clases",
  description:
    "Yoga acrobático, pilates, vinyasa e iniciación en el Centro de Yoga Kusi Nuna (Cerro Colorado, Arequipa) o en vivo por Google Meet. Grupos de máximo 6 personas y sesiones privadas uno a uno.",
  alternates: { canonical: "/clases" },
};

const tones = ["leaf", "orchid", "dusk", "sand"] as const;

export default function ClassesPage() {
  const promo = promoNavidadActiva();
  const temporada = temporadaNavidenaActiva();

  return (
    <>
      {/* ══ CABECERA ══════════════════════════════════════════════════════ */}
      <section className="pt-[calc(7rem+env(safe-area-inset-top))] pb-16 sm:pt-36 sm:pb-20 lg:pt-44">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Las clases</Eyebrow>
              <Reveal as="h1" delay={90} className="mt-8 text-display font-light">
                Cuatro prácticas,
                <br />
                <span className="italic text-orchid-deep">un mismo cuidado</span>
              </Reveal>
            </div>
            <Reveal
              as="p"
              delay={200}
              className="text-lead font-light text-bark-soft lg:col-span-5"
            >
              Todas se dan en el {contact.studio.name}, en {site.city}, o en vivo por
              Meet desde donde estés. Elige por lo que te llame, no por lo que creas que
              puedes hacer.
            </Reveal>
          </div>
          <Rule delay={280} className="mt-14" />
        </Container>
      </section>

      {/* ══ DETALLE DE CADA CLASE ═════════════════════════════════════════
          Filas alternadas: en móvil siempre foto → texto; en escritorio se
          intercalan para que la vista baje en zigzag. */}
      <Section tone="sand" className="!pt-4">
        <Container size="wide">
          <div className="space-y-24 sm:space-y-32 lg:space-y-44">
            {classes.map((klass, index) => {
              const flipped = index % 2 === 1;

              return (
                <article
                  key={klass.id}
                  id={klass.id}
                  style={{ scrollMarginTop: "6rem" }}
                  className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"
                >
                  <div
                    className={`lg:col-span-5 ${flipped ? "lg:order-2 lg:col-start-8" : ""}`}
                  >
                    <PhotoSlot
                      caption={klass.photo}
                      src={klass.src}
                      alt={klass.alt}
                      ratio={klass.aspect}
                      tone={tones[index]}
                      delay={60}
                      className="mx-auto max-w-md lg:max-w-none"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>

                  <div className={`lg:col-span-6 ${flipped ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                    <Reveal className="flex items-center gap-4">
                      <IndexNumber>{klass.index}</IndexNumber>
                      <span aria-hidden className="h-px w-10 bg-leaf/50" />
                      <span className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                        {klass.duration}
                      </span>
                    </Reveal>

                    <Reveal as="h2" delay={80} className="mt-5 text-title font-light">
                      {klass.name}
                    </Reveal>

                    <Reveal
                      as="p"
                      delay={140}
                      className="mt-3 font-display text-xl font-light italic text-orchid-deep sm:text-2xl"
                    >
                      {klass.tagline}
                    </Reveal>

                    <Reveal as="p" delay={200} className="mt-7 max-w-[52ch] leading-relaxed text-bark-soft">
                      {klass.description}
                    </Reveal>

                    <ul className="mt-9 space-y-0">
                      {klass.highlights.map((point, pointIndex) => (
                        <li key={point}>
                          <Rule delay={260 + pointIndex * 60} />
                          <Reveal
                            delay={300 + pointIndex * 60}
                            className="flex items-center gap-3.5 py-3.5"
                          >
                            <ArcMark className="h-4 w-4 shrink-0 text-leaf" />
                            <span className="text-sm text-bark">{point}</span>
                          </Reveal>
                        </li>
                      ))}
                      <li>
                        <Rule delay={260 + klass.highlights.length * 60} />
                      </li>
                    </ul>

                    <Reveal delay={480} className="mt-7">
                      <p className="font-sans text-label font-medium uppercase tracking-[0.16em] text-bark-soft">
                        Nivel · {klass.level}
                      </p>
                      {/* Cada clase termina con su acción: en móvil, la página es
                          larga y no hay que volver arriba para reservar. */}
                      <TextLink
                        href={whatsappUrl(`Hola Maylen, quiero reservar una clase de ${klass.name}. ¿Qué horarios tienes?`)}
                        external
                        className="mt-3"
                      >
                        Reservar {klass.name.toLowerCase()}
                      </TextLink>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ══ DOS LUGARES ═══════════════════════════════════════════════════
          Presencial y online no son dos servicios: es la misma práctica en dos
          lugares. Índice numerado corto, como los pasos de /contacto. Sobre
          papel con un filete arriba: la banda tintada siguiente cambia de tono
          en temporada y dos bandas verdes seguidas se fundirían en una. */}
      <Section tone="sand" className="!pt-0">
        <Container size="wide">
          <Rule className="mb-20 sm:mb-28" />
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Dónde"
                title={
                  <>
                    Dos lugares,
                    <br />
                    <span className="italic text-orchid-deep">la misma práctica</span>
                  </>
                }
              />
            </div>

            <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {[modalidades.presencial, modalidades.online].map((modalidad, index) => (
                <li key={modalidad.index}>
                  <Rule delay={index * 90} />
                  <Reveal delay={index * 90 + 70} className="pt-8">
                    <IndexNumber>{modalidad.index}</IndexNumber>
                    <h3 className="mt-5 text-title font-light">{modalidad.titulo}</h3>
                    <p className="mt-3 font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                      {modalidad.lugar}
                    </p>
                    <p className="mt-5 max-w-[42ch] leading-relaxed text-bark-soft">
                      {modalidad.descripcion}
                    </p>
                    {modalidad === modalidades.online ? (
                      <TextLink href={whatsappUrl(mensajeOnline)} external className="mt-4">
                        Pedir una clase online
                      </TextLink>
                    ) : (
                      <TextLink href={contact.studio.mapsUrl} external className="mt-4">
                        Cómo llegar
                      </TextLink>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ══ GRUPAL vs PRIVADA ═════════════════════════════════════════════ */}
      <Section tone={temporada ? "veil" : "deep"}>
        <Container size="wide">
          <SectionHeading
            eyebrow="Cómo practicar"
            title={
              <>
                En grupo pequeño
                <br />
                <span className="italic text-orchid-deep">o sólo para ti</span>
              </>
            }
            lead="La misma profesora y el mismo cuidado; cambia la compañía y el ritmo."
            align="center"
            className="mx-auto"
          />

          <div className="mt-16 grid gap-6 sm:mt-20 lg:grid-cols-2 lg:gap-8">
            {formats.map((format, index) => {
              const { normal, promo: rebajado } = precio(format.rateId, promo);
              return (
              <Reveal
                key={format.id}
                delay={index * 110}
                as="article"
                className="flex flex-col rounded-[1.75rem] border border-leaf/35 bg-sand-veil p-8 sm:p-10"
              >
                <p className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                  {format.subtitle}
                </p>
                <h3 className="mt-4 text-title font-light">{format.name}</h3>
                <p className="mt-5 leading-relaxed text-bark-soft">{format.description}</p>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {format.points.map((point) => (
                    <li key={point} className="flex items-start gap-3.5">
                      <span
                        aria-hidden
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orchid"
                      />
                      <span className="text-sm leading-relaxed text-bark">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t border-leaf/35 pt-7">
                  <Price
                    normal={normal}
                    promo={rebajado}
                    drawDelay={index * 110 + 600}
                    className="text-3xl text-bark"
                  />
                  <span className="font-sans text-label font-medium uppercase tracking-[0.16em] text-bark-soft">
                    {format.priceNote}
                  </span>
                </div>
                <TextLink
                  href={whatsappUrl(`Hola Maylen, me interesa una ${format.name.toLowerCase()}. ¿Cómo reservo?`)}
                  external
                  className="mt-4 self-start"
                >
                  Pedir {format.name.toLowerCase()}
                </TextLink>
              </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ══ TARIFAS ═══════════════════════════════════════════════════════
          En temporada, una guirnalda de una línea cuelga sobre la sección.
          `isolate`: el `-z-10` queda sobre el fondo de la banda, bajo el texto. */}
      <Section tone="sand" id="tarifas" className="relative isolate overflow-hidden">
        {temporada && (
          <Pines
            delay={300}
            className="absolute -right-14 bottom-0 -z-10 h-[14rem] w-[12rem] text-leaf/[0.18] lg:right-auto lg:left-4 lg:h-[24rem] lg:w-[20rem]"
          />
        )}
        {promo && (
          <div className="pointer-events-none absolute inset-x-0 top-8 -z-10 sm:top-12 lg:top-16">
            <Container size="wide">
              <Garland delay={150} className="h-8 sm:h-10 lg:h-12" />
            </Container>
          </div>
        )}
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Tarifas"
                title={
                  <>
                    Precios
                    <br />
                    <span className="italic text-orchid-deep">claros</span>
                  </>
                }
                lead="Sin matrícula, sin permanencia y sin cuotas mensuales. Se paga por lo que se practica."
              />
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              {promo && (
                <Eyebrow tone="orchid" className="mb-8">
                  {promoNavidadEtiqueta}
                </Eyebrow>
              )}

              {/* Cada tarifa es un enlace a WhatsApp con su mensaje: así el
                  feedback táctil (`.press-row`: scale .98 y el filete que se
                  enciende) responde a una acción real, no a una fila muerta. */}
              <ul>
                {rates.map((rate, index) => {
                  const { normal, promo: rebajado } = precio(rate.id, promo);
                  const mensaje = `Hola Maylen, me interesa: ${rate.label} (${soles(rebajado ?? normal)}). ¿Cómo reservo?`;
                  return (
                    <li key={rate.id}>
                      <Rule delay={index * 70} />
                      <Reveal delay={index * 70 + 60}>
                        <a
                          href={whatsappUrl(mensaje)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="press-row group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-6"
                        >
                          <span>
                            <span className="block font-display text-xl font-light text-bark transition-colors duration-300 group-hover:text-orchid-deep sm:text-2xl">
                              {rate.label}
                            </span>
                            <span className="mt-1 block font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep">
                              {modalidades[rate.modalidad].etiqueta} · {rate.detail}
                            </span>
                          </span>
                          <span className="flex items-baseline gap-3 text-2xl text-orchid-deep">
                            <Price normal={normal} promo={rebajado} drawDelay={index * 70 + 700} />
                            <ArrowIcon className="h-4 w-4 shrink-0 self-center text-leaf transition-transform duration-300 ease-out group-hover:translate-x-1" />
                            <span className="sr-only">(pedir por WhatsApp)</span>
                          </span>
                        </a>
                      </Reveal>
                    </li>
                  );
                })}
                <li aria-hidden>
                  <Rule delay={rates.length * 70} />
                </li>
              </ul>

              <Reveal delay={rates.length * 70 + 100} className="mt-8 space-y-3">
                <p className="max-w-[54ch] text-sm font-medium leading-relaxed text-bark">{pago}</p>
                <p className="max-w-[54ch] text-sm leading-relaxed text-bark-soft">
                  Las clases a domicilio pueden tener un costo adicional según la zona
                  de {site.city}. Si el precio es un obstáculo, escríbeme igual: casi
                  siempre encontramos la manera.
                </p>
              </Reveal>

              <Reveal
                delay={rates.length * 70 + 180}
                className="mt-10 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center"
              >
                <Button href={whatsappUrl()} external cta>
                  Reservar por WhatsApp
                </Button>
                <TextLink href={whatsappUrl(mensajeOnline)} external>
                  Pedir una clase online
                </TextLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
