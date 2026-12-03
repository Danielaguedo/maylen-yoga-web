import type { CSSProperties } from "react";
import { Reveal } from "./reveal";
import { SnowStar } from "./snow-star";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  MOTIVOS DE LÍNEA — orquídea y mandala
 *
 *  El mismo idioma que ya ordena el sitio: trazo de filete, el arco y el punto
 *  del sol de `ArcMark`, colocación contenida. No son ilustraciones: son una
 *  presencia de fondo, como el arco fantasma (`.veil`) — se leen sin mirarse.
 *
 *  Se dibujan solos con `[data-draw]` (ver globals.css): la misma idea que el
 *  filete que se traza, extendida a un `path`. `pathLength={1}` normaliza la
 *  longitud de cada trazo, así un solo `stroke-dasharray` sirve para cualquier
 *  forma sin medirla. Van envueltos en un `Reveal` (fade): al entrar en pantalla
 *  el padre recibe `data-visible` y los trazos heredan ese estado, igual que los
 *  filetes anidados. Son `aria-hidden` y no capturan el puntero.
 *
 *  Color y opacidad se pasan por `className` (p. ej. `text-leaf/…`), para que el
 *  motivo quede siempre por debajo del contenido y nunca compita con él.
 * ─────────────────────────────────────────────────────────────────────────
 */

const drawStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/**
 * La orquídea es un trazo escaso (pocas líneas): con `non-scaling-stroke` esas
 * líneas de 1.3px se pierden al reducir la imagen. La mandala aguanta porque es
 * densa. Aquí dejamos que el trazo escale con el SVG (≈3px a tamaño real) para
 * que la silueta se lea como línea fina pero presente.
 */
const orchidStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Retraso escalonado como el resto del sitio: se lee como un gesto, no una lista. */
const at = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/* ── Orquídea ──────────────────────────────────────────────────────────────
   Cinco tépalos en abanico hacia arriba desde una base común y un punto en la
   garganta: la flor construida con el mismo arco y el mismo punto de la marca. */

const ORCHID_PETALS = [-74, -37, 0, 37, 74];

export function OrchidLine({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal variant="fade" delay={delay} className={`pointer-events-none ${className}`}>
      <svg aria-hidden viewBox="0 0 100 132" fill="none" className="h-full w-full">
        {/* Tallo — un arco suave que sube hacia la flor */}
        <path
          data-draw
          pathLength={1}
          d="M50 130 Q45 104 50 84"
          style={at(delay)}
          {...orchidStroke}
        />
        {/* Tépalos, abriéndose uno tras otro */}
        {ORCHID_PETALS.map((angle, i) => (
          <path
            key={angle}
            data-draw
            pathLength={1}
            d="M0 0 Q-16 -30 0 -60 Q16 -30 0 0"
            transform={`translate(50 84) rotate(${angle})`}
            style={at(delay + 120 + i * 90)}
            {...orchidStroke}
          />
        ))}
        {/* El punto: la garganta de la flor, gemelo del sol de ArcMark */}
        <circle cx="50" cy="82" r="3" fill="currentColor" stroke="none" />
      </svg>
    </Reveal>
  );
}

/* ── Mandala ────────────────────────────────────────────────────────────────
   Dos coronas de pétalos y anillos concéntricos que se dibujan desde el centro.
   Se usa como el arco fantasma: enorme, muy tenue, detrás del contenido. */

const MANDALA_RING = Array.from({ length: 12 }, (_, i) => i * 30);
/**
 * Pétalo de loto, con curvas cúbicas para que el vértice quede redondeado y no
 * como una aguja: sale del centro, se abre a un ancho `w` y cierra en la punta
 * `-r`. `r` y `w` van en unidades del viewBox (centro 70,70).
 */
const petal = (r: number, w: number) =>
  `M0 0 C ${-w} ${-r * 0.42} ${-w} ${-r * 0.82} 0 ${-r} C ${w} ${-r * 0.82} ${w} ${-r * 0.42} 0 0 Z`;

export function Mandala({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal variant="fade" delay={delay} className={`pointer-events-none ${className}`}>
      <svg aria-hidden viewBox="0 0 140 140" fill="none" className="h-full w-full">
        {/* Anillos concéntricos */}
        {[60, 33, 15].map((r, i) => (
          <circle
            key={r}
            data-draw
            pathLength={1}
            cx="70"
            cy="70"
            r={r}
            style={at(delay + i * 120)}
            {...drawStroke}
          />
        ))}
        {/* Corona exterior — pétalos redondeados */}
        {MANDALA_RING.map((angle, i) => (
          <path
            key={`o-${angle}`}
            data-draw
            pathLength={1}
            d={petal(56, 13)}
            transform={`translate(70 70) rotate(${angle})`}
            style={at(delay + 200 + i * 45)}
            {...drawStroke}
          />
        ))}
        {/* Corona interior, girada media posición */}
        {MANDALA_RING.map((angle, i) => (
          <path
            key={`i-${angle}`}
            data-draw
            pathLength={1}
            d={petal(31, 9)}
            transform={`translate(70 70) rotate(${angle + 15})`}
            style={at(delay + 260 + i * 45)}
            {...drawStroke}
          />
        ))}
        <circle cx="70" cy="70" r="2.5" fill="currentColor" stroke="none" />
      </svg>
    </Reveal>
  );
}

/* ── Guirnalda de temporada ────────────────────────────────────────────────
   Una sola línea que cuelga en seis comas sobre la sección de precios, con un
   punto de luz en el fondo de cada caída (alternan `gold` y orquídea). Los
   puntos respiran tres veces sólo con `opacity` (`.breathe` en globals.css) y
   se quedan quietos; la línea se dibuja como un filete. Anclas y alturas un
   poco desiguales a propósito: colgada a mano, no trazada con regla. En el
   extremo, la estrella que hace nevar (`SnowStar`). Sin rojo. */

const GARLAND_W = 1200;
const GARLAND_H = 56;
/** [x, y] de cada punto de amarre y [cx, cy] del control de cada caída. */
const GARLAND_ANCHORS = [
  [0, 9],
  [204, 11],
  [398, 7],
  [606, 10],
  [796, 8],
  [1004, 11],
  [1200, 8],
] as const;
const GARLAND_SAGS = [
  [96, 48],
  [306, 44],
  [498, 50],
  [706, 45],
  [902, 49],
  [1096, 44],
] as const;

const garlandPath =
  `M${GARLAND_ANCHORS[0][0]} ${GARLAND_ANCHORS[0][1]}` +
  GARLAND_SAGS.map(([cx, cy], i) => ` Q${cx} ${cy} ${GARLAND_ANCHORS[i + 1][0]} ${GARLAND_ANCHORS[i + 1][1]}`).join("");

/** El punto de cada caída: la curva en t = 0.5, en % del lienzo. */
const garlandDots = GARLAND_SAGS.map(([cx, cy], i) => {
  const [x0, y0] = GARLAND_ANCHORS[i];
  const [x1, y1] = GARLAND_ANCHORS[i + 1];
  return {
    left: `${(((x0 + 2 * cx + x1) / 4 / GARLAND_W) * 100).toFixed(2)}%`,
    top: `${(((y0 + 2 * cy + y1) / 4 / GARLAND_H) * 100).toFixed(2)}%`,
  };
});

export function Garland({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal variant="fade" delay={delay} className={`pointer-events-none relative ${className}`}>
      {/* `preserveAspectRatio="none"` estira la línea al ancho de la retícula;
          los puntos son HTML para no deformarse en óvalos. */}
      <svg
        aria-hidden
        viewBox={`0 0 ${GARLAND_W} ${GARLAND_H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible text-leaf/[0.16]"
      >
        <path data-draw="stretch" pathLength={1} d={garlandPath} style={at(delay)} {...drawStroke} strokeWidth={1.6} />
      </svg>
      {garlandDots.map((dot, i) => (
        <span
          key={dot.left}
          aria-hidden
          className={`breathe absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
            i % 2 ? "bg-orchid" : "bg-gold"
          }`}
          style={{ left: dot.left, top: dot.top, "--breathe-delay": `${i * 600}ms` } as CSSProperties}
        />
      ))}
      <SnowStar
        className="absolute right-0 translate-x-1/3 -translate-y-1/2"
        style={{ top: `${((GARLAND_ANCHORS[GARLAND_ANCHORS.length - 1][1] / GARLAND_H) * 100).toFixed(2)}%` }}
      />
    </Reveal>
  );
}

/* ── Pinos de temporada ────────────────────────────────────────────────────
   Dos siluetas de pino de una sola línea —el mismo idioma que la orquídea:
   trazo que escala con el SVG, `pathLength={1}` y `data-draw`— y el punto del
   sol en la copa. Van como marca de agua: enormes, tenues (leaf al 10–15% sobre
   papel, leaf-light al 40% sobre bark), en una esquina y detrás del contenido.
   Sólo durante la Temporada navideña. */

/** Pino de tres pisos en zigzag, dibujado de una vez desde el tronco. 100×200. */
const PINE =
  "M50 199L50 178L9 178L39 141L19 143L45 103L28 105L50 63L72 105L55 103L81 143L61 141L92 178L50 178";

export function Pines({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal variant="fade" delay={delay} className={`pointer-events-none ${className}`}>
      <svg aria-hidden viewBox="0 0 170 210" fill="none" className="h-full w-full overflow-visible">
        <g transform="translate(2 8)">
          <path data-draw pathLength={1} d={PINE} style={at(delay)} {...orchidStroke} />
          <circle cx="50" cy="56" r="2.6" fill="currentColor" stroke="none" />
        </g>
        <g transform="translate(92 66) scale(0.7)">
          <path data-draw pathLength={1} d={PINE} style={at(delay + 260)} {...orchidStroke} strokeWidth={2} />
          <circle cx="50" cy="56" r="3.2" fill="currentColor" stroke="none" />
        </g>
      </svg>
    </Reveal>
  );
}
