"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { KusiNunaMark } from "./brand";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";
import { nav, site, whatsappUrl } from "@/lib/site";

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function isScrolled() {
  return window.scrollY > 16;
}

/**
 * Ramita de pino de una línea — la Temporada navideña en el menú móvil. Se
 * dibuja al abrir el panel (`[data-menu-twig]` en globals.css).
 */
function MenuTwig() {
  return (
    <svg aria-hidden viewBox="0 0 220 40" fill="none" className="mb-4 h-8 w-44 text-leaf/50">
      <path
        data-menu-twig
        pathLength={1}
        d="M4 30C52 26 104 22 214 12M38 27L30 14M38 27L50 15M76 23L66 10M76 23L90 12M116 20L106 7M116 20L130 9M156 16L148 4M156 16L170 6M190 14L198 4"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <circle cx="214" cy="12" r="3" fill="var(--color-gold)" />
    </svg>
  );
}

export function SiteHeader({ temporada = false }: { temporada?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* The bar earns its background only once the hero has moved under it.
     Subscribing via useSyncExternalStore keeps the SSR pass consistent (false)
     and avoids an extra render pass on mount. */
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolled, () => false);

  /* Close the panel when the route changes — adjusted during render rather
     than in an effect, so the overlay never paints over the new page. */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  /* While the panel is open: lock scroll, trap focus, honour Escape. */
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Move focus into the panel so keyboard users land where they expect.
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      /* `env(safe-area-inset-*)`: bajo el notch / Dynamic Island (con
         `viewportFit: "cover"` en el layout) la barra baja lo justo. */
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-500 ease-out ${
        scrolled && !open
          ? "border-b border-leaf/25 bg-sand/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[86rem] items-center justify-between pr-[max(1.5rem,env(safe-area-inset-right))] pl-[max(1.5rem,env(safe-area-inset-left))] sm:px-8 lg:h-20 lg:px-12">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-3 text-bark"
          aria-label={`${site.name} — ir al inicio`}
        >
          {/* 40px en móvil, 44px en escritorio (262×276). El loto tiene más
              peso abajo, así que sube 1px para alinearse ópticamente con la
              altura de las versales del nombre. */}
          <KusiNunaMark className="h-10 w-[2.375rem] -translate-y-px text-leaf-deep transition-transform duration-700 ease-out group-hover:-translate-y-0.5 lg:h-11 lg:w-[2.625rem]" />
          <span className="font-display text-xl font-normal leading-none tracking-tight lg:text-[1.375rem]">
            Maylen Aguedo
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`link-draw inline-flex min-h-11 items-center font-sans text-label font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                isCurrent(item.href) ? "text-orchid-deep" : "text-bark hover:text-orchid-deep"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 press rounded-full bg-orchid px-6 font-sans text-label font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-orchid-deep"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            Escríbeme
          </a>
        </nav>

        {/* Mobile toggle — 44×44 minimum touch target */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-bark transition-colors duration-300 hover:bg-bark/[0.06] lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* ── Mobile panel ───────────────────────────────────────────────────
          Not a collapsed desktop nav: the links are set large in the display
          face and numbered, so the menu reads as a page of its own. */}
      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-0 top-[calc(4rem+env(safe-area-inset-top))] z-40 flex flex-col bg-sand lg:hidden"
      >
        <nav aria-label="Principal (móvil)" className="flex-1 overflow-y-auto px-6 pt-8">
          {temporada && <MenuTwig />}
          <ul>
            {nav.map((item, index) => (
              <li
                key={item.href}
                data-menu-item
                style={{ "--i": index } as CSSProperties}
                className="border-b border-leaf/25"
              >
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="flex items-baseline gap-5 py-5 transition-colors duration-300"
                >
                  <span
                    aria-hidden
                    className="font-sans text-label font-medium uppercase tracking-[0.16em] text-leaf-deep"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-3xl font-light ${
                      isCurrent(item.href) ? "text-orchid-deep italic" : "text-bark"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p
            data-menu-item
            style={{ "--i": nav.length } as CSSProperties}
            className="mt-10 max-w-[30ch] font-display text-xl font-light italic leading-snug text-bark-soft"
          >
            Respira. Muévete. Vuelve a ti.
          </p>
        </nav>

        <div className="border-t border-leaf/25 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 w-full items-center justify-center gap-2.5 press rounded-full bg-orchid px-6 font-sans text-label font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-orchid-deep"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Escríbeme por WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
