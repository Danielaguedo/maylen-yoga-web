/**
 * Barrido de accesibilidad — cada ruta × cada punto de ruptura.
 *
 *   npm run build && npx next start -p 3001
 *   node scripts/a11y.mjs                    (o BASE_URL=… node scripts/a11y.mjs)
 *
 * Termina con código 1 si algo falla, para que sirva en CI.
 *
 * Comprueba:
 *   · contraste AA (4.5:1, o 3:1 en texto grande)
 *   · objetivos táctiles ≥ 44px
 *   · el enlace «saltar al contenido» crece al recibir el foco
 *   · sin desbordamiento horizontal
 *   · un solo <h1> y jerarquía de encabezados sin saltos
 *   · alt en imágenes, nombre accesible en enlaces y botones
 *   · rel="noopener" en enlaces externos
 *   · atributo lang en <html>
 *   · contraste del texto que pasa sobre un motivo (`[data-motif]`: copos de
 *     fondo, pinos): el peor caso es un píxel de texto sobre un trazo, así que
 *     se mide contra el color del trazo compuesto sobre el fondo del texto.
 *
 * Recorre la matriz de scripts/devices.mjs (iPhones en WebKit).
 *   DEVICES=iphone-se,desktop node scripts/a11y.mjs   → sólo esos
 */

import { browserPool, contextOptions, engineOf, selectedDevices } from "./devices.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:3001";

const ROUTES = ["/", "/clases", "/taller", "/sobre-maylen", "/contacto"];
const VIEWPORTS = selectedDevices();

/** Reveals are scroll-triggered; audit the final state, not the hidden one. */
async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, root.scrollHeight);
    await new Promise((r) => setTimeout(r, 200));
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  });
  await page.waitForTimeout(1800);
}

function audit() {
  /**
   * Compositing the colour onto its background on a canvas resolves oklab()
   * and alpha in one step, so Tailwind's /opacity utilities measure correctly.
   */
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const flatten = (fg, bg) => {
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = bg;
    cx.fillRect(0, 0, 1, 1);
    cx.fillStyle = fg;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  };
  const lum = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (fg, bg) => {
    const a = lum(flatten(fg, bg));
    const b = lum(flatten(bg, bg));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  };
  const bgOf = (el) => {
    let n = el;
    while (n && n !== document.documentElement) {
      const bg = getComputedStyle(n).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) return bg;
      n = n.parentElement;
    }
    return "rgb(255,255,255)";
  };

  /** The sr-only pattern: 1px and absolute until focused. Sized separately. */
  const isScreenReaderOnly = (el, rect) =>
    getComputedStyle(el).position === "absolute" && rect.width <= 1 && rect.height <= 1;

  const issues = [];

  /**
   * Motivos de fondo. Los copos van en una capa `position: fixed`: cualquier
   * texto puede pasarles por encima al hacer scroll, así que cuentan para todo
   * texto que comparta su franja horizontal y esté sobre el papel (en una banda
   * tintada el copo queda tapado). Los pinos cuentan donde de verdad se cruzan.
   */
  const motifs = [...document.querySelectorAll("[data-motif]")].flatMap((m) => {
    const fixed = getComputedStyle(m).position === "fixed";
    const svgs = m.matches("svg") ? [m] : [...m.querySelectorAll("svg")];
    return svgs
      .filter((svg) => svg.getClientRects().length && getComputedStyle(svg).display !== "none")
      .map((svg) => ({ rect: svg.getBoundingClientRect(), color: getComputedStyle(svg).color, fixed }));
  });
  const paperBg = getComputedStyle(document.body).backgroundColor;
  const overlaps = (a, b, horizontalOnly) =>
    a.left < b.right && b.left < a.right && (horizontalOnly || (a.top < b.bottom && b.top < a.bottom));
  let motifChecks = 0;

  document.querySelectorAll("h1,h2,h3,p,li,a,span,dt,dd,blockquote,figcaption,button").forEach((el) => {
    if (!el.textContent.trim() || el.getAttribute("aria-hidden") === "true") return;
    // Only elements holding their own text node; skip pure wrappers.
    if (el.children.length && ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height || isScreenReaderOnly(el, rect)) return;

    const size = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight) || 400;
    const need = size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;
    const bg = bgOf(el);
    const value = ratio(cs.color, bg);
    if (value < need - 0.005) {
      issues.push(`contrast ${value.toFixed(2)}:1 < ${need}  "${el.textContent.trim().slice(0, 38)}" @${Math.round(size)}px`);
    }

    for (const motif of motifs) {
      if (motif.fixed && bg !== paperBg) continue;
      if (!overlaps(rect, motif.rect, motif.fixed)) continue;
      const [r, g, b] = flatten(motif.color, bg);
      const over = ratio(cs.color, `rgb(${r}, ${g}, ${b})`);
      motifChecks++;
      if (over < need - 0.005) {
        issues.push(
          `contrast over motif ${over.toFixed(2)}:1 < ${need}  "${el.textContent.trim().slice(0, 38)}" @${Math.round(size)}px`,
        );
        break;
      }
    }
  });
  issues.motifChecks = motifChecks;

  document.querySelectorAll("a[href],button").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height || isScreenReaderOnly(el, rect)) return;
    if (rect.height < 44) {
      const label = (el.textContent.trim() || el.getAttribute("aria-label") || "?").slice(0, 30);
      issues.push(`touch target ${Math.round(rect.height)}px < 44px  "${label}"`);
    }
    if (!(el.textContent.trim() || el.getAttribute("aria-label") || el.getAttribute("title"))) {
      issues.push(`no accessible name on <${el.tagName.toLowerCase()}>`);
    }
  });

  /* `alt=""` es correcto en una imagen decorativa (las miniaturas del pie: el
     enlace que las envuelve ya lleva `aria-label`). Falla si falta el atributo,
     o si está vacío sin que nada alrededor dé nombre o la oculte. */
  document.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (!img.hasAttribute("alt")) {
      issues.push(`img without alt: ${src}`);
    } else if (!img.alt && !img.closest('[aria-hidden="true"], a[aria-label], button[aria-label]')) {
      issues.push(`img with empty alt and no labelled container: ${src}`);
    }
  });

  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    if (!/noopener/.test(a.rel)) issues.push(`target=_blank without rel=noopener: ${a.href}`);
  });

  const h1s = document.querySelectorAll("h1").length;
  if (h1s !== 1) issues.push(`expected exactly one <h1>, found ${h1s}`);

  const levels = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => +h.tagName[1]);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) {
      issues.push(`heading level jumps h${levels[i - 1]} → h${levels[i]}`);
      break;
    }
  }

  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) {
    issues.push(`horizontal overflow: ${document.documentElement.scrollWidth}px > ${document.documentElement.clientWidth}px`);
  }

  if (!document.documentElement.lang) issues.push("<html> has no lang attribute");

  return { issues, motifChecks: issues.motifChecks };
}

const pool = browserPool();
let total = 0;
let motifTotal = 0;

for (const vp of VIEWPORTS) {
  const engine = engineOf(vp);
  const browser = await pool.get(engine);
  const context = await browser.newContext(contextOptions(vp));
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem("maylen:nieve", "1");
    } catch {}
  });
  const page = await context.newPage();

  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await settle(page);

    const { issues, motifChecks } = await page.evaluate(audit);
    motifTotal += motifChecks;

    // The skip link is 1px until focused — assert it becomes a real target.
    const skip = page.locator('a[href="#contenido"]').first();
    if (await skip.count()) {
      await skip.focus();
      const box = await skip.boundingBox();
      if (!box || box.height < 44) {
        issues.push(`skip link is ${box ? Math.round(box.height) : 0}px when focused, expected ≥ 44px`);
      }
    } else {
      issues.push("no skip link found");
    }

    total += issues.length;
    const status = issues.length ? `✗ ${issues.length}` : "✓";
    console.log(`${status}  ${route.padEnd(15)} ${vp.name.padEnd(18)} ${engine.padEnd(8)} ${vp.width}×${vp.height}`);
    issues.forEach((i) => console.log(`     ${i}`));
  }

  await context.close();
}

await pool.close();

if (total) {
  console.error(`\n✗ ${total} accessibility issue(s) across ${ROUTES.length} routes × ${VIEWPORTS.length} devices`);
  process.exit(1);
}
console.log(`\n✓ clean — ${ROUTES.length} routes × ${VIEWPORTS.length} devices · ${motifTotal} text-over-motif pairs measured`);
