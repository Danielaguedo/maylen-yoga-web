import type { CSSProperties } from "react";

/**
 * Logo de Kusi Nuna — centro de yoga.
 *
 * Los PNG de /public son sólo la tinta del logo sobre transparente (extraída de
 * logo-kusi-nuna.jpeg) y se usan como máscara: el color lo pone `text-*` vía
 * `bg-current`, así el mismo archivo sirve en bark sobre crema y en crema sobre
 * bark sin duplicar imágenes. Decorativos: el enlace o texto vecino lleva el
 * nombre.
 */

const mask = (src: string): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
});

/** Sólo el loto con la figura — para tamaños de icono (cabecera). 262×276. */
export function KusiNunaMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={mask("/logo-kusi-nuna-mark.png")}
    />
  );
}

/** Logo completo con «KUSI NUNA · CENTRO DE YOGA» — necesita tamaño (pie). 448×392. */
export function KusiNunaLogo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={mask("/logo-kusi-nuna.png")}
    />
  );
}
