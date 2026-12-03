"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "./icons";
import { whatsappUrl } from "@/lib/site";

/** Sin eventos de scroll durante este tiempo = «se detuvo». */
const SETTLE_MS = 260;

/**
 * Botón flotante de WhatsApp — sólo en móvil (`lg:hidden`).
 *
 * Aparece (fade + 14px de asiento, `.wa-float` en globals.css) cuando el hero
 * ya pasó, y se retira mientras haya en pantalla un CTA principal marcado con
 * `data-cta` (no tiene sentido ofrecer dos veces lo mismo) o en /contacto, que
 * ya es toda la página de contacto. Además se aparta mientras se hace scroll
 * hacia abajo (se está leyendo) y vuelve al subir o al detenerse. Como
 * `Reveal`, el JS no guarda estado de React: sólo escribe `data-visible` en el
 * DOM, sin re-render al hacer scroll.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);
  const hidden = pathname.startsWith("/contacto");

  useEffect(() => {
    const node = ref.current;
    if (!node || hidden) return;

    const hero = document.querySelector("main > section");
    const ctas = new Set<Element>();
    let heroPassed = false;
    let scrollingDown = false;
    let lastY = window.scrollY;
    let settle = 0;

    const sync = () =>
      node.setAttribute("data-visible", String(heroPassed && ctas.size === 0 && !scrollingDown));

    const onScroll = () => {
      const y = window.scrollY;
      const down = y > lastY + 2;
      const up = y < lastY - 2;
      lastY = y;
      if (down !== scrollingDown && (down || up)) {
        scrollingDown = down;
        sync();
      }
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        scrollingDown = false;
        sync();
      }, SETTLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) {
          // «Pasado» = el hero salió por arriba, no que aún no haya llegado.
          heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        } else if (entry.isIntersecting) {
          ctas.add(entry.target);
        } else {
          ctas.delete(entry.target);
        }
      }
      sync();
    });

    if (hero) observer.observe(hero);
    else heroPassed = true;
    document.querySelectorAll("[data-cta]").forEach((cta) => observer.observe(cta));
    sync();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
      observer.disconnect();
      node.setAttribute("data-visible", "false");
    };
  }, [pathname, hidden]);

  if (hidden) return null;

  return (
    <a
      ref={ref}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Maylen por WhatsApp"
      data-visible="false"
      className="wa-float press fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex h-14 w-14 items-center justify-center rounded-full bg-orchid text-white transition-colors duration-300 hover:bg-orchid-deep lg:hidden"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
