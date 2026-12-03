import type { CSSProperties } from "react";
import { soles } from "@/lib/promo";

/**
 * Precio en la display, siempre con `lining-nums` (Cormorant lee el «1» como
 * una «I» con sus cifras elzevirianas).
 *
 * Con `promo`, el precio viejo queda en `<del>` con un tachado de un trazo
 * fino, ligeramente irregular, "a mano", que se dibuja como los filetes
 * (`[data-draw]` + `pathLength="1"`); el nuevo va en `<ins>`. Los fragmentos
 * `sr-only` hacen que un lector de pantalla diga «Antes S/ 220, ahora S/ 180»
 * sin depender de que anuncie `<del>`/`<ins>`.
 *
 * Debe ir dentro de un `Reveal`: el trazo hereda su `data-visible`.
 */
export function Price({
  normal,
  promo,
  drawDelay = 0,
  className = "",
}: {
  normal: number;
  promo?: number;
  /** Retraso del tachado, en ms — que llegue después de la fila. */
  drawDelay?: number;
  className?: string;
}) {
  if (promo === undefined) {
    return <span className={`font-display font-light lining-nums ${className}`}>{soles(normal)}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-3 font-display font-light lining-nums ${className}`}>
      <del className="relative text-[0.78em] text-bark-soft no-underline">
        <span className="sr-only">Antes </span>
        {soles(normal)}
        <svg
          aria-hidden
          viewBox="0 0 100 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-[0.2em] top-1/2 h-[0.45em] w-[calc(100%+0.4em)] -translate-y-[40%] overflow-visible text-orchid-deep"
        >
          <path
            d="M2 8.2C14 7.1 23 8.6 36 6.9S61 5.2 74 5.8 92 4.1 98 3.6"
            pathLength={1}
            data-draw="stretch"
            style={{ "--reveal-delay": `${drawDelay}ms` } as CSSProperties}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </del>
      <ins className="text-orchid-deep no-underline">
        <span className="sr-only">, ahora </span>
        {soles(promo)}
      </ins>
    </span>
  );
}
