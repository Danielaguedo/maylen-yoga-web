"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

/* El overlay se pide como chunk aparte y sólo cuando va a nevar. */
const Snow = dynamic(() => import("./snow"), { ssr: false });

const SEEN_KEY = "maylen:nieve";
/** Evento que dispara la estrella de la guirnalda (`SnowStar`). */
export const SNOW_EVENT = "maylen:nevar";
/** Como mucho una nevada cada 8s, la pida quien la pida. */
const COOLDOWN_MS = 8000;

export type SnowRequest = CustomEvent<{ accepted: boolean }>;

/**
 * Nieve de temporada, una vez por sesión.
 *
 * Lo monta el layout sólo durante la Temporada navideña, y aun así comprueba
 * `hasta` en el cliente: una copia regenerada justo antes del vencimiento no
 * nieva después. Con `prefers-reduced-motion` no hace nada — ni al entrar ni al
 * tocar la estrella. `sessionStorage` puede fallar (modo privado, datos
 * bloqueados): entonces se da por vista y no nieva sola.
 */
export function SnowLoader({ hasta }: { hasta: string }) {
  const [snow, setSnow] = useState<{ seed: number; count: number } | null>(null);
  const lastRef = useRef(0);

  const stop = useCallback(() => setSnow(null), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (Date.now() > Date.parse(hasta)) return;

    const start = () => {
      const now = Date.now();
      if (now - lastRef.current < COOLDOWN_MS) return false;
      lastRef.current = now;
      setSnow({ seed: now, count: window.matchMedia("(max-width: 767px)").matches ? 12 : 24 });
      return true;
    };

    let seen = true;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
      if (!seen) window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      seen = true;
    }
    // Tras el primer pintado: la nieve llega cuando la página ya está.
    const timer = seen ? 0 : window.setTimeout(start, 500);

    const onRequest = (event: Event) => {
      (event as SnowRequest).detail.accepted = start();
    };
    window.addEventListener(SNOW_EVENT, onRequest);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(SNOW_EVENT, onRequest);
    };
  }, [hasta]);

  return snow ? <Snow key={snow.seed} seed={snow.seed} count={snow.count} onDone={stop} /> : null;
}
