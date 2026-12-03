"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type DepthProps = {
  children?: ReactNode;
  /** Inclinación máxima en grados, en el borde del elemento. Nunca más de 2.5. */
  max?: number;
  className?: string;
};

/**
 * Relieve táctil: el plano se inclina hacia el cursor.
 *
 * Igual que `Reveal`, el JS no guarda estado: sólo escribe `--rx`/`--ry` en el
 * DOM y el CSS (`.depth-plane` en globals.css) hace el resto. Sin cursor fino,
 * o con `prefers-reduced-motion`, no se engancha ningún listener y el CSS
 * tampoco aplica la transformación.
 */
export function Depth({ children, max = 2.5, className = "" }: DepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const plane = planeRef.current;
    if (!node || !plane) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    const limit = Math.min(max, 2.5);
    let frame = 0;

    const tilt = (rx: number, ry: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        plane.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        plane.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      });
    };

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tilt(-y * 2 * limit, x * 2 * limit);
    };
    const onLeave = () => tilt(0, 0);

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [max]);

  return (
    <div ref={ref} className={`depth ${className}`}>
      <div ref={planeRef} className="depth-plane relative h-full w-full">
        {children}
      </div>
    </div>
  );
}
