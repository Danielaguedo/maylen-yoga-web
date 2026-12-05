/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CONTENIDO EDITORIAL
 *
 *  Textos de marcador de posición (placeholder) redactados en el tono de la
 *  marca. Maylen puede reescribirlos sin tocar ningún componente.
 *  Los precios y la formación están marcados con  ⚠  y son inventados.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type ClassKind = {
  /** slug — se usa como ancla: /clases#acroyoga */
  id: string;
  /** Número de índice editorial: 01 … 04 */
  index: string;
  name: string;
  /** Una línea, aparece bajo el título */
  tagline: string;
  description: string;
  /** 3 viñetas cortas — qué esperar */
  highlights: readonly string[];
  level: string;
  duration: string;
  /** Descripción de la foto de este hueco (se ve sólo si falta `src`) */
  photo: string;
  /** Foto real, en /public/fotos/ */
  src: string;
  alt: string;
  /**
   * Proporción del hueco. DEBE coincidir con la orientación descrita en
   * `photo`: si el pie dice "horizontal 4:3" y el marco es vertical, la página
   * se descuadra el día que llegue la foto real.
   */
  aspect: string;
};

export const classes: readonly ClassKind[] = [
  {
    id: "acroyoga",
    index: "01",
    name: "Yoga acrobático",
    tagline: "Confianza compartida, fuerza en dos cuerpos",
    description:
      "Trabajo en pareja donde el equilibrio deja de ser individual. Combinamos posturas de suelo, vuelos suaves y ejercicios de contrapeso, siempre con progresiones y acompañamiento cercano. No necesitas pareja: se forman duplas en clase.",
    highlights: ["Progresiones desde cero", "Trabajo de base y volante", "Confianza y comunicación"],
    level: "Todos los niveles · con progresiones",
    duration: "75 min",
    photo: "Vuelo bajo en grupo, al aire libre — plano entero, vertical 3:4",
    src: "/fotos/clase-acroyoga.webp",
    alt: "Una practicante en vuelo sobre los pies de su compañero mientras otras dos personas la acompañan, en el césped del parque",
    aspect: "aspect-[3/4]",
  },
  {
    id: "pilates",
    index: "02",
    name: "Pilates",
    tagline: "El centro que sostiene todo lo demás",
    description:
      "Método clásico en colchoneta, con foco en el centro, la respiración y el control del movimiento. Ideal para recuperar movilidad, corregir postura y construir una fuerza que se nota fuera de la clase: al caminar, al cargar, al respirar.",
    highlights: ["Fuerza profunda de centro", "Cuidado de espalda y postura", "Ritmo controlado, sin impacto"],
    level: "Adaptable · apto para adultos mayores",
    duration: "60 min",
    photo: "Alumnos en plancha sobre sus esterillas, en el parque — horizontal 4:3",
    src: "/fotos/clase-pilates.webp",
    alt: "Alumnos en posición de plancha sobre esterillas rosas, en el césped bajo los árboles",
    aspect: "aspect-[4/3]",
  },
  {
    id: "vinyasa",
    index: "03",
    name: "Vinyasa",
    tagline: "Movimiento continuo al ritmo de la respiración",
    description:
      "Secuencias fluidas donde cada transición sigue a una inhalación o una exhalación. Es la práctica más dinámica de la casa: entra en calor, moviliza todo el cuerpo y termina en una calma que se queda contigo el resto del día.",
    highlights: ["Secuencias fluidas", "Trabajo cardiovascular suave", "Cierre en meditación guiada"],
    level: "Intermedio · se ofrecen variantes",
    duration: "75 min",
    photo: "Práctica sentada con los brazos en alto, frente a frente — vertical 3:4",
    src: "/fotos/clase-vinyasa.webp",
    alt: "Dos practicantes sentadas en sus esterillas sobre el césped, frente a frente, con los brazos en alto",
    aspect: "aspect-[3/4]",
  },
  {
    id: "iniciacion",
    index: "04",
    name: "Iniciación",
    tagline: "Para quien nunca ha pisado una esterilla",
    description:
      "Una puerta de entrada sin prisa. Aprendemos los nombres, la respiración y las posturas base con todo el tiempo del mundo. Grupos pequeños para que nadie se quede atrás y nadie se sienta observado.",
    highlights: ["Vocabulario y respiración", "Posturas base sin exigencia", "Grupos muy reducidos"],
    level: "Principiantes absolutos",
    duration: "60 min",
    photo: "Estiramiento lateral sentado, sonriendo — horizontal 4:3",
    src: "/fotos/clase-iniciacion.webp",
    alt: "Una practicante sonríe en un estiramiento lateral sentada en el césped, con otra en primer plano",
    aspect: "aspect-[4/3]",
  },
] as const;

/** Grupal vs. privada — la decisión principal del visitante. */
export const formats = [
  {
    id: "grupal",
    name: "Clase grupal",
    subtitle: "En Kusi Nuna",
    description:
      "Grupos reducidos en el Centro de Yoga Kusi Nuna, en Cerro Colorado. Se practica entre pocas personas, con luz natural y tiempo para corregir a cada una.",
    points: [
      "Máximo 6 personas por clase",
      "Centro de Yoga Kusi Nuna, Cerro Colorado",
      "Esterillas y material incluidos",
      "Se coordina el horario por WhatsApp",
    ],
    /** El precio sale de `rates` (y de la promo de temporada, si está activa). */
    rateId: "suelta",
    priceNote: "por clase suelta",
  },
  {
    id: "privada",
    name: "Sesión privada",
    subtitle: "Uno a uno",
    description:
      "Toda la clase construida alrededor de tu cuerpo, tu historia y tu objetivo. Útil si vienes de una lesión, si te cuesta el ritmo de grupo o si quieres avanzar en algo concreto.",
    points: [
      "Plan diseñado para ti",
      "En el estudio, a domicilio o por Meet",
      "Horario totalmente flexible",
      "Ideal tras una lesión o en embarazo",
    ],
    rateId: "privada",
    priceNote: "por sesión",
  },
] as const;

/**
 * Dos lugares, la misma práctica: la modalidad no es un servicio aparte, es
 * dónde ocurre la clase. Se ve en la etiqueta pequeña de cada tarifa y en la
 * sección numerada de /clases.
 */
export const modalidades = {
  presencial: {
    index: "01",
    etiqueta: "Presencial",
    titulo: "En el estudio",
    lugar: "Centro de Yoga Kusi Nuna · Cerro Colorado",
    descripcion:
      "Clases grupales de pocas personas en la Av. San Martín 207, Alto Libertad, Cerro Colorado. Esterillas y material incluidos.",
  },
  online: {
    index: "02",
    etiqueta: "Online por Meet",
    titulo: "Desde tu casa",
    lugar: "En vivo por Google Meet · horario a tu elección",
    descripcion:
      "La misma clase, en directo y con correcciones por tu nombre, desde donde estés. Sólo necesitas una esterilla y espacio para estirar los brazos.",
  },
} as const;

/** CTA principal de Inicio: reservar va siempre por WhatsApp. */
export const mensajeReserva = "Hola Maylen, quiero reservar una clase. ¿Qué horarios tienes?";

/**
 * Tres datos de Maylen para la sección de Inicio — sólo hechos que el sitio ya
 * afirma en otras páginas (clases, modalidades, taller).
 *
 * TODO(Maylen): confirmar años enseñando y formación certificada. `training`
 * (más abajo) sigue marcado PLACEHOLDER, así que NO se muestran cifras como
 * «10 años» o «200h» hasta que ella las confirme.
 */
export const datosMaylen = [
  { index: "01", titulo: "Cuatro prácticas", detalle: "Yoga acrobático, pilates, vinyasa e iniciación." },
  {
    index: "02",
    titulo: "Presencial y online",
    detalle: "En el Centro de Yoga Kusi Nuna, en Cerro Colorado, y en vivo por Google Meet.",
  },
  { index: "03", titulo: "Sábados al aire libre", detalle: "Taller abierto de acroyoga en el Parque El Maestro." },
] as const;

/** Mensaje que se autocompleta en WhatsApp al pedir una clase online. */
export const mensajeOnline =
  "Hola Maylen, quiero tomar una clase online en vivo por Google Meet. ¿Qué horarios tienes disponibles?";

/**
 * Precios en soles, como número: la vista les pone «S/». Las rebajas de
 * temporada viven en `promoNavidad.precios`, no aquí. El mensaje de WhatsApp
 * de cada fila se arma con el precio vigente (app/clases/page.tsx).
 *
 * Confirmadas por Maylen: `privada`.
 * ⚠ PLACEHOLDER — el resto siguen sin confirmar.
 */
export const rates = [
  { id: "suelta", label: "Clase suelta", modalidad: "presencial", detail: "Grupal, sin compromiso", price: 35 },
  { id: "pack-4", label: "Pack de 4 clases", modalidad: "presencial", detail: "Válido un mes", price: 120 },
  { id: "pack-8", label: "Pack de 8 clases", modalidad: "presencial", detail: "Válido dos meses", price: 220 },
  { id: "privada", label: "Sesión privada", modalidad: "presencial", detail: "Uno a uno, 60–75 min", price: 70 },
  { id: "online", label: "Clase online en vivo", modalidad: "online", detail: "Horario a tu elección", price: 50 },
] as const;

export type RateId = (typeof rates)[number]["id"];

/** Se paga por Yape; el CTA sigue siendo WhatsApp. */
export const pago = "Se paga por Yape; te paso los datos por WhatsApp.";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROMO DE TEMPORADA — Navidad
 *
 *  · Pasada `hasta` (con su zona horaria, hora de Lima) todo vuelve solo a los
 *    precios normales: la comprobación se hace en el servidor en cada
 *    regeneración (`revalidate` en / y /clases), no sólo al compilar.
 *  · `activo: false` la apaga antes de tiempo.
 *  · Sólo cambian las tarifas listadas en `precios`; el resto sigue igual.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const promoNavidad = {
  activo: true,
  hasta: "2027-01-06T23:59:59-05:00",
  etiqueta: "Navidad",
  precios: { "pack-8": 180, privada: 50, online: 40 } as Partial<Record<RateId, number>>,
  /** Aviso de una línea en el hero de Inicio (enlaza a /clases#tarifas). */
  textoPromo: "Precios de temporada",
} as const;

/** El horario es flexible a propósito — esto es una orientación, no un calendario. */
export const schedule = [
  { days: "Lunes a viernes", time: "07:00 — 09:00", note: "Mañanas" },
  { days: "Lunes a viernes", time: "18:00 — 20:30", note: "Tardes" },
  { days: "Sábados", time: "09:00 — 12:00", note: "Mañana ampliada" },
  { days: "Privadas", time: "A convenir", note: "Horario abierto" },
] as const;

/**
 * Enseña u oculta la sección de testimonios en Inicio. Apagada mientras los
 * testimonios sean de ejemplo: al tener reseñas reales, cambiarlas abajo y
 * poner `true`.
 */
export const mostrarTestimonios = false;

/** ⚠ PLACEHOLDER — testimonios de ejemplo. Reemplazar por reseñas reales. */
export const testimonials = [
  {
    quote:
      "Llegué sin haber hecho yoga nunca y con miedo a no dar la talla. Maylen tiene una manera de corregirte que nunca te hace sentir mal. A los tres meses estaba haciendo cosas que creía imposibles.",
    name: "Lucía R.",
    detail: "Iniciación · 1 año practicando",
  },
  {
    quote:
      "El pilates con Maylen me devolvió la espalda. Tengo 62 años y por fin encontré a alguien que adapta la clase a lo que mi cuerpo puede hacer hoy, no a lo que debería poder.",
    name: "Carmen V.",
    detail: "Pilates · 2 años practicando",
  },
  {
    quote:
      "El acroyoga me enganchó por lo que no esperaba: la confianza. Aprendes a sostener a alguien y a dejarte sostener. Salgo de cada clase riéndome.",
    name: "Diego M.",
    detail: "Yoga acrobático · 8 meses",
  },
] as const;

/**
 * Enseña u oculta la sección «Trayectoria» de /sobre-maylen. Apagada mientras
 * `training` sea de ejemplo: con los certificados reales de Maylen, cambiar la
 * lista de abajo y poner `true`.
 */
export const mostrarFormacion = false;

/** ⚠ PLACEHOLDER — la formación real de Maylen debe reemplazar esta lista. */
export const training = [
  { year: "2016", title: "Primera práctica", detail: "Una clase suelta que no estaba en los planes." },
  { year: "2018", title: "Formación 200h Hatha & Vinyasa", detail: "Yoga Alliance · Lima, Perú" },
  { year: "2020", title: "Certificación en Pilates Mat", detail: "Método clásico · formación presencial" },
  { year: "2022", title: "Formación en Acroyoga", detail: "Bases, vuelos y terapéutica en pareja" },
  { year: "2023", title: "Kusi Nuna", detail: "Empieza a enseñar en el Centro de Yoga Kusi Nuna, Arequipa." },
] as const;

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  TALLER ACTUAL — todo lo que se ve en /taller y en el aviso de Inicio.
 *
 *  Es un taller regular de fin de semana: la fecha concreta se confirma por
 *  WhatsApp, así la página nunca se ve vencida.
 *
 *  · `activo: false` quita /taller del menú, del pie y del sitemap, y la ruta
 *    responde 404. (Los scripts de scripts/ la siguen listando.)
 *  · `mostrarPromoEnInicio` enseña u oculta la tarjeta del taller en Inicio.
 *  · El número de WhatsApp sale de lib/site.ts — aquí no hay datos de contacto.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const tallerActual = {
  activo: true,
  mostrarPromoEnInicio: true,

  etiqueta: "Taller abierto · al aire libre",
  titulo: "Taller de Acroyoga al aire libre",
  frecuencia: "Sábados",
  proximaFecha: "Próxima fecha por confirmar por WhatsApp",
  horario: "Sábados, de 10:00 a. m. a 12:00 p. m.",
  duracion: "2 horas",
  precio: "S/ 10 (aporte promocional)",
  /** Confirmado: el parque está en Umacollo, distrito de Yanahuara. */
  lugar: "Parque El Maestro, Umacollo",
  /** Nombre corto del lugar, para la línea de ficha bajo la foto. */
  lugarCorto: "Parque El Maestro",
  distrito: "Yanahuara, Arequipa",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Parque%20El%20Maestro%2C%20Umacollo%2C%20Arequipa",
  cupos: "Cupos limitados",

  /** Frase grande bajo el título de /taller */
  entrada:
    "Acroyoga desde cero, sobre el césped y al aire libre: confianza, trabajo de base y los primeros vuelos suaves — sin experiencia previa y sin necesidad de venir en pareja.",
  descripcion:
    "Un taller abierto, los sábados en el parque, para quien tiene curiosidad por el acroyoga y no sabe por dónde empezar. Vamos despacio: calentamiento, ejercicios de confianza y comunicación, posturas de base y un par de vuelos bajos acompañados. Nada de acrobacia de exhibición — sólo la alegría de sostener y dejarse sostener.",
  puntos: [
    "Sin experiencia previa — empezamos por el suelo",
    "No necesitas pareja: se forman duplas en el taller",
    "Esterillas y material incluidos",
  ],

  /** Texto de la tarjeta en Inicio */
  textoPromo: "Sábados de acroyoga al aire libre en el Parque El Maestro · S/ 10",
  /** Mensaje que se autocompleta en WhatsApp al inscribirse */
  mensajeWhatsApp: "Hola Maylen, quiero inscribirme al Taller de Acroyoga al aire libre. ¿Cuándo es la próxima fecha?",
} as const;

/** Los tres principios que ordenan la página "Sobre Maylen". */
export const principles = [
  {
    index: "01",
    title: "El cuerpo de hoy",
    body: "No practicamos con el cuerpo que tuvimos ni con el que queremos tener. Cada clase empieza preguntando cómo llegaste, y la secuencia se ajusta a esa respuesta.",
  },
  {
    index: "02",
    title: "Fuerza sin prisa",
    body: "El acroyoga y el pilates piden fuerza real, y la fuerza real se construye despacio. Progresiones claras, sin saltarse pasos y sin comparar tu semana uno con la semana treinta de otra persona.",
  },
  {
    index: "03",
    title: "La atención hacia adentro",
    body: "Kusi Nuna es un centro de yoga, no un gimnasio: no hay música alta ni nadie compitiendo, y todo el espacio está pensado para mirar hacia adentro.",
  },
] as const;
