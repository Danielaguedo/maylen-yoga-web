import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Section, SectionHeading, Button } from "@/components/ui";
import { Reveal, Rule } from "@/components/reveal";
import { PhotoSlot } from "@/components/photo-slot";
import { Depth } from "@/components/depth";
import { Mandala, OrchidLine } from "@/components/motifs";
import { ArcMark, ClockIcon, MapPinIcon, WhatsAppIcon, ArrowIcon } from "@/components/icons";
import { tallerActual as taller } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Taller",
  description: `${taller.titulo} en el ${taller.lugar} (${taller.distrito}). ${taller.frecuencia}, aporte promocional de S/ 10 — inscripción por WhatsApp.`,
  alternates: { canonical: "/taller" },
};

const inscripcion = whatsappUrl(taller.mensajeWhatsApp);

/** Los datos duros del taller, en el orden en que se leen de un cartel. */
const facts = [
  { icon: ClockIcon, label: "Cuándo", value: taller.horario, note: taller.proximaFecha, href: undefined },
  { icon: MapPinIcon, label: "Dónde", value: taller.lugar, note: taller.distrito, href: taller.googleMapsUrl },
  { icon: ArcMark, label: "Cupos", value: taller.cupos, note: "Grupo reducido a propósito", href: undefined },
] as const;

export default function WorkshopPage() {
  if (!taller.activo) notFound();

  return (
    <>
      {/* ══ CABECERA ══════════════════════════════════════════════════════
          El taller lleva el acento azul de la casa; la orquídea de una línea
          entra aquí como firma del evento. */}
      <section className="relative overflow-hidden pt-[calc(7rem+env(safe-area-inset-top))] pb-16 sm:pt-36 sm:pb-20 lg:pt-44">
        <Container size="wide">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7 lg:pt-6">
              <Eyebrow tone="azure">{taller.etiqueta}</Eyebrow>

              <Reveal as="h1" delay={90} className="mt-8 text-hero font-light leading-[0.98]">
                {taller.titulo}
              </Reveal>

              <Reveal
                as="p"
                delay={220}
                className="mt-9 max-w-[48ch] text-lead font-light text-bark-soft"
              >
                {taller.entrada}
              </Reveal>

              {/* Día y precio, grandes y en cifras de texto (la display lee «1»
                  como «I»): un cartel, no un formulario. */}
              <Reveal delay={320} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                <span className="flex items-center gap-3 font-sans text-sm font-medium uppercase tracking-[0.16em] text-azure-deep">
                  <ClockIcon className="h-5 w-5 shrink-0" />
                  <span className="tabular-nums">{taller.horario}</span>
                </span>
                <span className="font-display text-2xl font-light lining-nums text-orchid-deep">
                  {taller.precio}
                </span>
              </Reveal>

              <Reveal delay={420} className="mt-11">
                <a
                  href={inscripcion}
                  data-cta
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 press rounded-full bg-orchid px-8 font-sans text-label font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-orchid-deep"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  Inscribirme por WhatsApp
                  <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </a>
              </Reveal>
            </div>

            {/* Foto de grupo: 4:3 en todos los tamaños (la foto es 1600×1200);
                un marco vertical recortaba a las personas de los extremos. En
                escritorio se centra respecto al texto (`lg:items-center`) y una
                línea de ficha la ancla por debajo; en móvil sobraría, el horario
                está justo encima. */}
            <div className="lg:col-span-5">
              <PhotoSlot
                caption="El grupo del taller en una figura de acroyoga, en el parque — horizontal 4:3"
                src="/fotos/taller.webp"
                alt="Ocho personas del taller forman una figura de acroyoga en el césped del parque: tres de pie sobre los muslos de sus compañeros"
                ratio="aspect-[4/3]"
                tone="dusk"
                delay={260}
                priority
                depth
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="mx-auto max-w-md md:max-w-none"
              />
              <div className="mt-10 hidden lg:block">
                <Eyebrow tone="azure" delay={420}>
                  {taller.lugarCorto} · {taller.frecuencia}
                </Eyebrow>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══ EL PLAN + LA RESERVA ══════════════════════════════════════════
          Banda azul: el detalle del taller a la izquierda, los datos duros y
          el segundo CTA a la derecha, como una ficha de inscripción. */}
      <Section tone="azure" className="relative isolate overflow-hidden">
        <Mandala
          delay={200}
          className="absolute -left-28 bottom-0 -z-10 h-[34rem] w-[34rem] text-azure/[0.18] lg:-left-16"
        />

        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="El plan"
                tone="azure"
                title={
                  <>
                    Un sábado
                    <br />
                    <span className="italic text-orchid-deep">para probar</span>
                  </>
                }
                lead={taller.descripcion}
              />

              <ul className="mt-10">
                {taller.puntos.map((point, index) => (
                  <li key={point}>
                    <Rule delay={index * 70} tone="azure" />
                    <Reveal delay={index * 70 + 60} className="flex items-center gap-3.5 py-4">
                      <ArcMark className="h-4 w-4 shrink-0 text-azure" />
                      <span className="text-sm text-bark">{point}</span>
                    </Reveal>
                  </li>
                ))}
                <li>
                  <Rule delay={taller.puntos.length * 70} tone="azure" />
                </li>
              </ul>
            </div>

            {/* Ficha de inscripción: las filas llegan escalonadas (80ms) y la
                ficha entera se inclina ≤1.5° hacia el cursor. */}
            <div className="lg:col-span-5 lg:col-start-8">
              <Depth max={1.5}>
                <Reveal
                  as="article"
                  className="rounded-[1.75rem] border border-azure/35 bg-sand-veil p-8 sm:p-10"
                >
                  <h2 className="font-sans text-label font-medium uppercase tracking-[0.16em] text-azure-deep">
                    Reserva tu lugar
                  </h2>

                  <dl className="mt-6">
                    {facts.map((fact, index) => {
                      const Icon = fact.icon;
                      return (
                        <div key={fact.label}>
                          <Rule delay={index * 80} tone="azure" />
                          <Reveal delay={index * 80 + 60} className="flex items-start gap-4 py-5">
                            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-azure" />
                            <div className="min-w-0">
                              <dt className="font-sans text-label font-medium uppercase tracking-[0.16em] text-azure-deep">
                                {fact.label}
                              </dt>
                              <dd className="mt-1 font-display text-xl font-light lining-nums text-bark">
                                {fact.value}
                              </dd>
                              <dd className="mt-0.5 text-sm text-bark-soft">{fact.note}</dd>
                              {fact.href && (
                                <dd className="mt-1">
                                  <a
                                    href={fact.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-1.5 font-sans text-label font-medium uppercase tracking-[0.16em] text-azure-deep underline decoration-azure/40 underline-offset-4 transition-colors duration-300 hover:text-orchid-deep"
                                  >
                                    Ver en Google Maps
                                    <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
                                  </a>
                                </dd>
                              )}
                            </div>
                          </Reveal>
                        </div>
                      );
                    })}
                    <Rule delay={facts.length * 80} tone="azure" />
                  </dl>

                  <Reveal
                    delay={facts.length * 80 + 60}
                    className="mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-1"
                  >
                    <span className="font-display text-3xl font-light lining-nums text-orchid-deep">
                      {taller.precio}
                    </span>
                    <span className="font-sans text-label font-medium uppercase tracking-[0.16em] text-bark-soft">
                      por persona · {taller.duracion}
                    </span>
                  </Reveal>

                  <a
                    href={inscripcion}
                    data-cta
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-8 flex min-h-14 w-full items-center justify-center gap-3 press rounded-full bg-orchid px-6 font-sans text-label font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-orchid-deep"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    Quiero un lugar
                  </a>

                  <p className="mt-4 text-center font-sans text-sm leading-relaxed text-bark-soft">
                    Se confirma con un mensaje. Cupos limitados.
                  </p>
                </Reveal>
              </Depth>
            </div>
          </div>
        </Container>
      </Section>

      {/* ══ CIERRE ════════════════════════════════════════════════════════ */}
      <Section tone="bark" className="relative isolate overflow-hidden">
        {/* La orquídea de una línea firma también el cierre, sobre el oscuro. */}
        <OrchidLine
          delay={200}
          className="absolute -left-6 top-6 -z-10 h-[20rem] w-[15rem] text-orchid-light/45 sm:left-6 lg:left-20"
        />
        <Container size="narrow" className="text-center">
          <Eyebrow tone="light" className="justify-center">
            ¿Dudas antes de apuntarte?
          </Eyebrow>
          <Reveal as="h2" delay={100} className="mt-8 text-display font-light">
            Escríbeme y
            <br />
            <span className="italic text-orchid-light">lo vemos</span>
          </Reveal>
          <Reveal as="p" delay={200} className="mx-auto mt-7 max-w-[44ch] text-lead font-light text-sand/80">
            Si no sabes si es para ti, cuéntame cómo está tu cuerpo y de dónde vienes.
            El taller está pensado justo para empezar.
          </Reveal>
          <Reveal delay={300} className="mt-11 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center">
            <Button href="/contacto" variant="light" cta>
              Hablar con Maylen
            </Button>
            <Button href="/clases" variant="light">
              Ver las clases
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
