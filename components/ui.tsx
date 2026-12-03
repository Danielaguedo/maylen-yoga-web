import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";
import { Reveal, Rule } from "./reveal";

/* ── Layout shells ────────────────────────────────────────────────────── */

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  const width =
    size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-[86rem]" : "max-w-6xl";
  return <div className={`mx-auto w-full ${width} px-6 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  tone = "sand",
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "sand" | "deep" | "veil" | "azure" | "bark";
  as?: "section" | "div";
}) {
  const tones = {
    /* Sin fondo propio: el papel es el del <body> (mismo color). Así la capa
       fija de copos de temporada se ve a través, como textura del papel. */
    sand: "text-bark",
    deep: "bg-sand-deep text-bark",
    veil: "bg-leaf-veil text-bark", // green tint band
    azure: "bg-azure-veil text-bark", // blue tint band — the secondary voice
    bark: "bg-bark text-sand",
  } as const;

  return (
    <Tag
      id={id}
      className={`${tones[tone]} py-20 sm:py-28 lg:py-36 ${className}`}
      style={id ? { scrollMarginTop: "5rem" } : undefined}
    >
      {children}
    </Tag>
  );
}

/* ── Typographic devices ──────────────────────────────────────────────── */

/**
 * Eyebrow: small caps sans with wide tracking, preceded by a short rule.
 * This is the page's recurring "label" gesture — always the same shape.
 */
export function Eyebrow({
  children,
  tone = "leaf",
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  tone?: "leaf" | "orchid" | "azure" | "light";
  className?: string;
  delay?: number;
  /** En el primer pantallazo: se revela al montar (ver `Reveal`). */
  immediate?: boolean;
}) {
  const colour =
    tone === "orchid"
      ? "text-orchid-deep"
      : tone === "azure"
        ? "text-azure-deep"
        : tone === "light"
          ? "text-leaf-light"
          : "text-leaf-deep";
  const dash = tone === "light" ? "bg-leaf-light/60" : "bg-current/45";

  return (
    <Reveal delay={delay} immediate={immediate} className={`flex items-center gap-3 ${colour} ${className}`}>
      <span aria-hidden className={`h-px w-8 ${dash}`} />
      <span className="font-sans text-label font-medium uppercase tracking-[0.16em]">
        {children}
      </span>
    </Reveal>
  );
}

/** Section heading: eyebrow + display title + optional lead, on one rhythm. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "leaf",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "leaf" | "orchid" | "azure" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  const centred = align === "center";
  const leadColour = tone === "light" ? "text-sand/75" : "text-bark-soft";
  const ruleTone = tone === "light" ? "light" : tone === "azure" ? "azure" : "leaf";

  return (
    <div className={`${centred ? "flex flex-col items-center text-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Reveal as="h2" delay={80} className="mt-6 text-display">
        {title}
      </Reveal>
      {lead && (
        <Reveal
          as="p"
          delay={160}
          className={`mt-6 max-w-[46ch] text-lead font-light ${leadColour}`}
        >
          {lead}
        </Reveal>
      )}
      <Rule delay={220} className={`mt-10 ${centred ? "max-w-24" : "max-w-32"}`} tone={ruleTone} />
    </div>
  );
}

/** A number set in the display face — the editorial index device. */
export function IndexNumber({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={`font-display text-2xl font-light leading-none lining-nums text-orchid-deep sm:text-3xl ${className}`}
    >
      {children}
    </span>
  );
}

/* ── Actions ──────────────────────────────────────────────────────────── */

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost" | "light";
  className?: string;
  external?: boolean;
  arrow?: boolean;
  /** Etiqueta accesible cuando el texto visible no basta por sí solo. */
  "aria-label"?: string;
  /** CTA principal: el botón flotante de WhatsApp se retira mientras se ve. */
  cta?: boolean;
};

/**
 * All CTAs are ≥48px tall so they clear the 44×44px touch target minimum
 * comfortably, with the arrow easing forward on hover as the only flourish.
 */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
  arrow = true,
  cta = false,
  ...rest
}: ButtonProps) {
  const ctaAttr = cta ? { "data-cta": "" } : {};
  const variants = {
    solid: "bg-orchid text-white hover:bg-orchid-deep",
    outline: "border border-bark/25 text-bark hover:border-bark/60 hover:bg-bark/[0.04]",
    ghost: "text-bark hover:text-orchid-deep",
    light: "border border-sand/30 text-sand hover:border-sand/70 hover:bg-sand/10",
  } as const;

  const classes = [
    "press group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7",
    "font-sans text-label font-medium uppercase tracking-[0.16em]",
    "transition-colors duration-300 ease-out cursor-pointer",
    variants[variant],
    className,
  ].join(" ");

  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...ctaAttr} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...ctaAttr} {...rest}>
      {inner}
    </Link>
  );
}

/** Enlace de texto con subrayado que se dibuja desde la izquierda. */
export function TextLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  /* inline-flex + min-h-11 keeps the hit area at 44px without changing how the
     underline sits against the text. */
  const classes = `link-draw inline-flex min-h-11 items-center font-sans text-sm font-medium uppercase tracking-[0.16em] text-orchid-deep transition-colors duration-300 hover:text-bark ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
