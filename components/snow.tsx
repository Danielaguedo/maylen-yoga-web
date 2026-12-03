"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

/**
 * Nieve de temporada — el overlay en sí. Se carga con `import()` dinámico desde
 * `SnowLoader`, así que no pesa en el primer render: el chunk sólo se pide
 * cuando de verdad va a nevar.
 *
 * Copos de una sola línea (seis brazos con su rama en V), en `sand-veil` con un
 * filete `gold` muy tenue debajo para que se lean sobre el papel claro. Caen
 * ~7s sólo con `transform` y `opacity` (`.snow-flake` en globals.css) y luego el
 * componente avisa para desmontarse. `aria-hidden` y sin puntero: nunca tapa
 * un clic ni le dice nada a un lector de pantalla.
 */

/** Lo que dura la nevada completa: el último copo termina antes. */
export const SNOW_MS = 7000;

/** Un brazo y su rama, repetido seis veces a 60°. Coordenadas centradas en 0,0. */
const FLAKE_PATH = Array.from({ length: 6 }, (_, k) => {
  const a = (k * Math.PI) / 3;
  const p = (r: number, off = 0) => {
    const x = Math.sin(a + off) * r;
    const y = -Math.cos(a + off) * r;
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  };
  return `M0 0L${p(10)}M${p(6)}L${p(8.6, 0.42)}M${p(6)}L${p(8.6, -0.42)}`;
}).join("");

type Flake = {
  left: number;
  size: number;
  delay: number;
  fall: number;
  drift: number;
  rot: number;
};

/** PRNG con semilla (mulberry32): el render es puro y cada nevada es distinta. */
function random(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function makeFlakes(count: number, seed: number): Flake[] {
  const rand = random(seed);
  return Array.from({ length: count }, (_, i) => {
    const fall = 4800 + rand() * 1400;
    return {
      // Repartidos en franjas para que no se amontonen, con jitter dentro de cada una.
      left: ((i + 0.15 + rand() * 0.7) / count) * 100,
      size: 14 + Math.round(rand() * 14),
      fall,
      // Ningún copo termina después de SNOW_MS.
      delay: Math.round(rand() * (SNOW_MS - 200 - fall)),
      drift: Math.round((rand() - 0.5) * 90),
      rot: Math.round((rand() - 0.5) * 240),
    };
  });
}

export default function Snow({
  count,
  seed,
  onDone,
}: {
  count: number;
  seed: number;
  onDone: () => void;
}) {
  const [flakes] = useState(() => makeFlakes(count, seed));

  useEffect(() => {
    const timer = window.setTimeout(onDone, SNOW_MS);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <div aria-hidden data-snow className="snow pointer-events-none fixed inset-0 z-[45] overflow-hidden">
      {flakes.map((flake, i) => (
        <svg
          key={i}
          viewBox="-12 -12 24 24"
          className="snow-flake"
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              "--fall": `${flake.fall}ms`,
              "--delay": `${flake.delay}ms`,
              "--drift": `${flake.drift}px`,
              "--rot": `${flake.rot}deg`,
            } as CSSProperties
          }
        >
          {/* Filete tenue debajo: sin él, un copo crema desaparece sobre el papel. */}
          <path d={FLAKE_PATH} fill="none" stroke="var(--color-gold)" strokeOpacity={0.5} strokeWidth={2.6} strokeLinecap="round" />
          <path d={FLAKE_PATH} fill="none" stroke="var(--color-sand-veil)" strokeWidth={1.2} strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}
