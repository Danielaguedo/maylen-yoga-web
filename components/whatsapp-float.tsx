"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "./icons";
import { whatsappUrl } from "@/lib/site";

/**
 * Botón flotante de WhatsApp — sólo en móvil (`lg:hidden`).
 *
 * Aparece (fade + 14px de asiento, `.wa-float` en globals.css) cuando el hero
 * ya pasó, y se retira mientras haya en pantalla un CTA principal marcado con
 * `data-cta` (no tiene sentido ofrecer dos veces lo mismo) o en /contacto, que
 * ya es toda la página de contacto. Como `Reveal`, el JS no guarda estado de
 * React: sólo escribe `data-visible` en el DOM, sin re-render al hacer scroll.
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

    const sync = () => node.setAttribute("data-visible", String(heroPassed && ctas.size === 0));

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
      className="wa-float press fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex h-14 w-14 items-center justify-center rounded-full bg-orchid text-white transition-colors duration-300 hover:bg-orchid-deep lg:hidden"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
