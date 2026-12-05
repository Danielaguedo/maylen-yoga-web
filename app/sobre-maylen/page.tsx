import type { Metadata } from "next";
import { Container, Eyebrow, IndexNumber, Section, SectionHeading, Button } from "@/components/ui";
import { Reveal, Rule } from "@/components/reveal";
import { PhotoSlot } from "@/components/photo-slot";
import { Mandala } from "@/components/motifs";
import { ArcMark } from "@/components/icons";
import { mostrarFormacion, principles, training } from "@/lib/content";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre Maylen",
  description:
    "La historia y la filosofía de enseñanza de Maylen Aguedo, instructora de yoga y pilates en Arequipa, Perú.",
  alternates: { canonical: "/sobre-maylen" },
};

export default function AboutPage() {
  return (
    <>
      {/* ══ CABECERA ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-[calc(7rem+env(safe-area-inset-top))] sm:pt-36 lg:pt-44">
        <div
          aria-hidden
          className="veil pointer-events-none absolute -left-1/3 top-24 -z-10 h-[32rem] w-[32rem] bg-sand-deep sm:h-[38rem] sm:w-[38rem] lg:-left-48 lg:h-[46rem] lg:w-[46rem]"
        />

        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5 lg:order-2">
              <PhotoSlot
                caption="Maylen acompañando una postura invertida — vertical 4:5"
                src="/fotos/sobre-maylen.webp"
                alt="Maylen sonríe mientras sostiene las piernas de una alumna en una postura invertida sobre la esterilla, en el parque"
                ratio="aspect-[4/5]"
                tone="orchid"
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="mx-auto max-w-md lg:max-w-none"
              />
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <Eyebrow>Sobre mí</Eyebrow>
              <Reveal as="h1" delay={90} className="mt-8 text-display font-light">
                Maylen
                <br />
                <span className="italic text-orchid-deep">Aguedo</span>
              </Reveal>
              <Reveal
                as="p"
                delay={190}
                className="mt-8 max-w-[46ch] text-lead font-light text-bark-soft"
              >
                Instructora de yoga y pilates en {site.city}. Llevo casi una década
                practicando y varios años enseñando en grupos pequeños — hoy en el
                Centro de Yoga Kusi Nuna y, para quien está lejos, en vivo por Meet.
              </Reveal>
              <Rule delay={280} className="mt-11 max-w-32" />
            </div>
          </div>
        </Container>
      </section>

      {/* ══ HISTORIA ══════════════════════════════════════════════════════
          Texto placeholder en el tono de la marca — Maylen puede reescribirlo
          entero en lib/content.ts sin tocar el diseño. */}
      <Section tone="sand">
        <Container size="narrow">
          <Eyebrow>La historia</Eyebrow>

          <Reveal as="p" delay={90} className="mt-9 text-lead font-light leading-[1.75] text-bark">
            Empecé por la espalda. Trabajaba sentada muchas horas y llegué a una clase
            de yoga buscando, sinceramente, que se me quitara un dolor. Me quedé por
            otra cosa: por la hora al día en la que nadie me pedía nada.
          </Reveal>

          <Reveal as="p" delay={160} className="mt-7 leading-[1.85] text-bark-soft">
            Lo que vino después fue lento y nada espectacular. Practiqué mucho antes de
            enseñar nada. Me formé en hatha y vinyasa, después en pilates —que me dio el
            vocabulario que me faltaba para hablar del centro y de la postura— y por
            último en acroyoga, que me devolvió algo que no esperaba encontrar en una
            esterilla: jugar. Aprender a sostener a alguien y a dejarme sostener cambió
            mi forma de enseñar más que cualquier certificación.
          </Reveal>

          {/* Una pausa: en móvil la historia son casi dos pantallas de texto. */}
          <Rule delay={200} className="mt-10 max-w-24" />

          <Reveal as="p" delay={230} className="mt-10 leading-[1.85] text-bark-soft">
            Hoy doy mis clases presenciales en el Centro de Yoga Kusi Nuna, en Cerro
            Colorado, y en vivo por Meet para quien está lejos de {site.city}. Los
            grupos son de seis y eso me gusta: puedo verte, puedo corregirte por tu nombre y
            puedo cambiar la secuencia entera si el grupo llegó cansado. También doy
            sesiones privadas, sobre todo a personas que vienen de una lesión o que
            prefieren empezar sin público.
          </Reveal>

          <Reveal
            as="blockquote"
            delay={300}
            className="mt-14 border-l border-leaf/50 pl-7 font-display text-2xl font-light italic leading-[1.5] text-bark sm:text-[1.75rem]"
          >
            Enseño para que la clase te sirva el martes por la tarde, cuando cargues las
            bolsas o te agaches a atarte los zapatos. Lo demás es decoración.
          </Reveal>

          <Reveal delay={360} className="mt-12">
            <Button href={whatsappUrl("Hola Maylen, leí tu historia y quería escribirte.")} external cta>
              Escríbele a Maylen
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* ══ FILOSOFÍA ═════════════════════════════════════════════════════ */}
      <Section tone="veil" className="relative isolate overflow-hidden">
        {/* Mandala fantasma en azul, descolgada a un lado del filete verde.
            `isolate`: contexto de apilado para que el motivo quede sobre la banda. */}
        <Mandala
          delay={200}
          className="absolute -left-24 top-10 -z-10 h-[30rem] w-[30rem] text-azure/[0.18] sm:-left-16 lg:-left-8"
        />
        <Container size="wide">
          <SectionHeading
            eyebrow="Cómo enseño"
            title={
              <>
                Tres cosas que
                <br />
                <span className="italic text-orchid-deep">no negocio</span>
              </>
            }
          />

          <ul className="mt-16 grid gap-x-10 gap-y-12 sm:mt-20 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <li key={principle.index}>
                <Rule delay={index * 90} />
                <Reveal delay={index * 90 + 70} className="pt-8">
                  <IndexNumber>{principle.index}</IndexNumber>
                  <h3 className="mt-5 text-title font-light">{principle.title}</h3>
                  <p className="mt-5 leading-relaxed text-bark-soft">{principle.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ══ FORMACIÓN ═════════════════════════════════════════════════════
          Se enciende con `mostrarFormacion` (lib/content.ts). */}
      {mostrarFormacion && (
        <Section tone="sand">
          <Container size="wide">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <SectionHeading
                  eyebrow="Trayectoria"
                  title={
                    <>
                      Formación
                      <br />
                      <span className="italic text-orchid-deep">y camino</span>
                    </>
                  }
                  lead="Nada de esto llegó de golpe. Éstos son los años que hay detrás de la clase de hoy."
                />
                <div className="mt-12 hidden lg:block">
                  <PhotoSlot
                    caption="Un vuelo de acroyoga acompañado — horizontal 4:3"
                    src="/fotos/formacion.webp"
                    alt="Una practicante en vuelo sostenida por las manos de dos compañeros, sonriendo, en el parque"
                    ratio="aspect-[4/3]"
                    tone="sand"
                    sizes="30vw"
                  />
                </div>
              </div>

              <ol className="lg:col-span-7 lg:col-start-6">
                {training.map((item, index) => (
                  <li key={item.year}>
                    <Rule delay={index * 70} />
                    <Reveal
                      delay={index * 70 + 60}
                      className="flex flex-col gap-1.5 py-7 sm:flex-row sm:gap-10"
                    >
                      <span className="font-sans text-label font-medium uppercase tracking-[0.16em] text-orchid-deep sm:w-16 sm:shrink-0 sm:pt-2">
                        {item.year}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-light text-bark sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-bark-soft">
                          {item.detail}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
                <li>
                  <Rule delay={training.length * 70} />
                </li>
              </ol>
            </div>
          </Container>
        </Section>
      )}

      {/* ══ CIERRE ════════════════════════════════════════════════════════ */}
      <Section tone="bark">
        <Container size="narrow" className="text-center">
          <Reveal className="flex justify-center">
            <ArcMark className="h-9 w-9 text-leaf-light" />
          </Reveal>
          <Reveal as="h2" delay={110} className="mt-9 text-display font-light">
            ¿Nos conocemos
            <br />
            <span className="italic text-orchid-light">en una clase?</span>
          </Reveal>
          <Reveal as="p" delay={210} className="mx-auto mt-7 max-w-[44ch] text-lead font-light text-sand/80">
            Escríbeme sin compromiso. Me cuentas dónde estás y vemos juntas por dónde
            empezar.
          </Reveal>
          <Reveal delay={300} className="mt-11 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center">
            <Button href="/contacto" cta>Hablemos</Button>
            <Button href="/clases" variant="light">
              Ver las clases
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
