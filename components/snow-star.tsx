"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { SNOW_EVENT, type SnowRequest } from "./snow-loader";

/** Estrella de cinco puntas, de una línea, centrada en 0,0. */
const STAR =
  "M0 -9L2.6 -3.1L8.6 -2.8L3.9 1.2L5.4 7.3L0 3.9L-5.4 7.3L-3.9 1.2L-8.6 -2.8L-2.6 -3.1Z";

function StarMark({ spin = 0 }: { spin?: number }) {
  return (
    <svg aria-hidden viewBox="-12 -12 24 24" className="h-7 w-7 overflow-visible">
      {/* Brillo: un halo de puntos de luz que se enciende con cada giro. */}
      <circle key={`glow-${spin}`} r="10" className={spin ? "star-glow" : "opacity-0"} fill="var(--color-gold)" />
      <g key={`spin-${spin}`} className={spin ? "star-spin" : undefined}>
        <path d={STAR} fill="var(--color-gold)" fillOpacity={0.4} stroke="var(--color-gold)" strokeWidth={1.6} strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/**
 * La estrella en el extremo de la guirnalda: al tocarla vuelve a nevar (como
 * mucho una vez cada 8s; el `SnowLoader` decide) y gira con un brillo.
 *
 * Con `prefers-reduced-motion` no puede nevar, así que el botón desaparece y
 * queda una estrella quieta, decorativa: un botón que no hace nada mentiría.
 */
export function SnowStar({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const [spin, setSpin] = useState(0);

  const onClick = () => {
    const event: SnowRequest = new CustomEvent(SNOW_EVENT, { detail: { accepted: false } });
    window.dispatchEvent(event);
    if (event.detail.accepted) setSpin((n) => n + 1);
  };

  return (
    <span className={`pointer-events-auto ${className}`} style={style}>
      <button
        type="button"
        data-snow-star
        aria-label="Hacer nevar"
        onClick={onClick}
        className="press flex h-11 w-11 cursor-pointer items-center justify-center rounded-full motion-reduce:hidden"
      >
        <StarMark spin={spin} />
      </button>
      <span aria-hidden className="hidden h-11 w-11 items-center justify-center motion-reduce:flex">
        <StarMark />
      </span>
    </span>
  );
}
