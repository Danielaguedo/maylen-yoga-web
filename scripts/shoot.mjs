/**
 * Screenshot every route at every breakpoint, headless.
 *
 *  node scripts/shoot.mjs            → capture all
 *  node scripts/shoot.mjs --motion   → additionally probe the reveal animations
 *
 * The reveals are IntersectionObserver-driven, so a naive full-page shot would
 * capture everything below the fold still masked. Each page is therefore
 * scrolled to the bottom in steps (firing every observer), returned to the top,
 * and given time to settle before the shutter opens.
 *
 * Runs the device matrix of scripts/devices.mjs — iPhones on WebKit (every iOS
 * browser is WebKit), the rest on Chromium — and on every device also checks:
 *   · the Kusi Nuna logo mask resolves (mask-image) and has a size,
 *   · every `data-draw` stroke under a revealed parent is fully drawn,
 *   · on Inicio below `lg`: the full headline and the WhatsApp CTA fit in the
 *     first screen. Required at 390×844 (iPhone 14/15 class); smaller screens
 *     such as the iPhone SE are reported, not failed.
 *
 *   DEVICES=iphone-15,desktop node scripts/shoot.mjs   → a subset
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { browserPool, contextOptions, engineOf, selectedDevices } from "./devices.mjs";

const BASE = process.env.BASE_URL ?? "http://localhost:3001";
const OUT = path.resolve("screenshots");

const ROUTES = [
  { slug: "home", path: "/" },
  { slug: "clases", path: "/clases" },
  { slug: "taller", path: "/taller" },
  { slug: "sobre-maylen", path: "/sobre-maylen" },
  { slug: "contacto", path: "/contacto" },
];

/** Scroll the whole page so every IntersectionObserver fires, then return to top. */
async function primeReveals(page) {
  return page.evaluate(async () => {
    // The stylesheet sets `scroll-behavior: smooth`, which makes successive
    // scrollTo calls animate and cancel each other — the page would crawl a few
    // hundred pixels and most observers would never fire. Force instant jumps.
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const step = Math.round(window.innerHeight * 0.6);
    let maxY = 0;
    for (let y = 0; y < root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      maxY = Math.max(maxY, window.scrollY);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, root.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
    maxY = Math.max(maxY, window.scrollY);
    window.scrollTo(0, 0);

    root.style.scrollBehavior = previous;
    return { maxY, pageH: root.scrollHeight };
  });
}

/** How many reveal elements never became visible, and is anything mid-transition? */
async function revealState(page) {
  return page.evaluate(() => {
    // Only count elements that are actually rendered. Responsive duplicates
    // (e.g. a CTA that is `hidden lg:block`) are display:none at some widths,
    // can never intersect, and would otherwise be permanent false positives.
    const all = [...document.querySelectorAll("[data-reveal],[data-rule]")].filter(
      (e) => e.getClientRects().length > 0,
    );

    /**
     * Measure the rendered result, not the `data-visible` attribute. Nested
     * reveals are made visible by inheriting their parent's state in CSS and
     * never receive the attribute themselves — what matters is whether a
     * visitor can actually see them.
     */
    const scaleX = (t) => (t === "none" ? 1 : Number(t.slice(t.indexOf("(") + 1).split(",")[0]));
    const isRevealed = (e) => {
      const cs = getComputedStyle(e);
      if (e.hasAttribute("data-rule")) return scaleX(cs.transform) > 0.99;
      // WebKit serialises the open mask as `inset(0px 0px 0px 0px)`.
      return Number(cs.opacity) > 0.99 && /^(none|inset\(0px( 0px){0,3}\))$/.test(cs.clipPath);
    };

    const describe = (e) =>
      e.textContent.trim().slice(0, 40) ||
      `<${e.tagName.toLowerCase()} class="${e.className.slice(0, 40)}"> in ${e.parentElement?.tagName}`;

    const unrevealed = all.filter((e) => !isRevealed(e));
    const midFlight = all.filter((e) => {
      const o = Number(getComputedStyle(e).opacity);
      return o > 0.01 && o < 0.99;
    });

    return {
      total: all.length,
      unrevealed: unrevealed.length,
      unrevealedSample: unrevealed.slice(0, 4).map(describe),
      midFlight: midFlight.length,
      hOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      pageH: document.body.scrollHeight,
    };
  });
}

/** Logo mask + drawn strokes: the two things WebKit is likeliest to break. */
async function engineChecks(page) {
  return page.evaluate(() => {
    const issues = [];
    const mark = document.querySelector('header a[aria-label*="inicio"] span[aria-hidden]');
    if (mark) {
      const cs = getComputedStyle(mark);
      const mask = cs.maskImage && cs.maskImage !== "none" ? cs.maskImage : cs.webkitMaskImage;
      if (!mask || mask === "none" || !mark.getBoundingClientRect().width) issues.push(`logo mask not applied (${mask})`);
    }
    document.querySelectorAll('[data-visible="true"] [data-draw], [data-draw][data-visible="true"]').forEach((el) => {
      if (el.getClientRects().length === 0) return;
      if (parseFloat(getComputedStyle(el).strokeDashoffset) > 0.001) {
        issues.push(`undrawn stroke (${el.closest("del") ? "strikethrough" : el.closest("[data-motif]") ? "motif" : "garland/line"})`);
      }
    });
    return issues;
  });
}

/** Inicio below `lg`: does the whole headline and the main CTA fit unscrolled? */
async function measureFold(page) {
  return page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    // In the box is not enough: a reveal still waiting for its observer sits
    // inside the screen at opacity 0 (it happened on the iPhone SE).
    const shown = (el) => {
      for (let n = el; n; n = n.parentElement) if (Number(getComputedStyle(n).opacity) < 0.99) return false;
      return true;
    };
    const h1El = document.querySelector("h1");
    const ctaEl = document.querySelector("[data-hero-cta]");
    const h1 = h1El.getBoundingClientRect();
    const cta = ctaEl.getBoundingClientRect();
    const visible = [...h1El.querySelectorAll("[data-reveal]")].every(shown) && shown(ctaEl);
    return { h1Bottom: Math.round(h1.bottom), ctaBottom: Math.round(cta.bottom), vh: window.innerHeight, visible };
  });
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const pool = browserPool();
  const report = [];
  const engineIssues = [];
  const foldFails = [];

  for (const vp of selectedDevices()) {
    const engine = engineOf(vp);
    const browser = await pool.get(engine);
    const context = await browser.newContext(
      // Explicitly opt OUT of reduced motion: we want the real animated result.
      contextOptions(vp, { reducedMotion: "no-preference", ...(vp.profile ? {} : { deviceScaleFactor: 2 }) }),
    );
    // La nieve de temporada ya «vista»: que no cruce las capturas.
    await context.addInitScript(() => {
      try {
        sessionStorage.setItem("maylen:nieve", "1");
      } catch {}
    });
    const page = await context.newPage();

    for (const route of ROUTES) {
      await page.goto(BASE + route.path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      // The fold is measured as a visitor lands: before any scroll primes the
      // reveals, which would make everything look visible.
      let fold = null;
      if (route.slug === "home" && vp.width < 1024) {
        await page.waitForTimeout(2200);
        fold = await measureFold(page);
        fold.fits = fold.visible && fold.h1Bottom <= fold.vh && fold.ctaBottom <= fold.vh;
        // Required from 390×844 up (iPhone 14/15 class); shorter screens are reported.
        if (!fold.fits && vp.width >= 390 && vp.height >= 844) foldFails.push(`${vp.name}: ${JSON.stringify(fold)}`);
      }

      const scrolled = await primeReveals(page);
      // Longest chain is ~1.7s of transition plus ~0.5s of stagger delay.
      await page.waitForTimeout(2600);

      const state = await revealState(page);
      // `scale: "css"`: at DPR 3 a long page exceeds the 32767px screenshot limit.
      await page.screenshot({ path: path.join(OUT, `${route.slug}-${vp.name}.png`), fullPage: true, scale: "css" });
      // Full-page shots of a 7000px page lose detail once scaled down, so also
      // keep an above-the-fold frame at native resolution for close inspection.
      await page.screenshot({ path: path.join(OUT, `${route.slug}-${vp.name}-fold.png`) });

      const checks = await engineChecks(page);
      checks.forEach((issue) => engineIssues.push(`${route.slug} @ ${vp.name} (${engine}): ${issue}`));


      report.push({ route: route.slug, viewport: vp.name, engine, width: vp.width, ...state, ...scrolled, fold, checks });
      const flag = state.unrevealed > 0 || state.midFlight > 0 ? "  <-- CHECK" : "";
      console.log(
        `${route.slug.padEnd(13)} ${vp.name.padEnd(18)} ${engine.padEnd(8)} ${String(vp.width).padStart(4)}×${String(vp.height).padEnd(4)}  ` +
          `reveals ${state.total - state.unrevealed}/${state.total}  ` +
          `midFlight ${state.midFlight}  hOverflow ${state.hOverflow}  ` +
          `scrolled ${scrolled.maxY}/${scrolled.pageH}px${flag}` +
          (checks.length ? `  ✗ ${checks.length} engine issue(s)` : "") +
          (fold ? `  fold: h1 ${fold.h1Bottom} · CTA ${fold.ctaBottom} / ${fold.vh}px${fold.visible ? "" : " (hidden)"} ${fold.fits ? "✓" : "✗"}` : ""),
      );
    }

    // Mobile also gets the open navigation panel, which no other shot shows.
    if (vp.name === "iphone-15") {
      await page.goto(BASE + "/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.click('button[aria-controls="menu-movil"]');
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT, "home-mobile-menu.png") });
      console.log("home (menu)   iphone-15  captured");
    }

    await context.close();
  }

  /* El requisito exacto del hero: 390×844 (iPhone 14 / 15 de Safari), en WebKit. */
  {
    const browser = await pool.get("webkit");
    const context = await browser.newContext(
      contextOptions({ profile: "iPhone 14", width: 390, height: 844 }, { reducedMotion: "no-preference" }),
    );
    const page = await context.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2600);
    const fold = await measureFold(page);
    const fits = fold.visible && fold.h1Bottom <= fold.vh && fold.ctaBottom <= fold.vh;
    console.log(`\nfold 390×844 (webkit): h1 ends at ${fold.h1Bottom}px, CTA at ${fold.ctaBottom}px of ${fold.vh}px ${fits ? "✓" : "✗"}`);
    if (!fits) foldFails.push(`390×844: ${JSON.stringify(fold)}`);
    await page.screenshot({ path: path.join(OUT, "home-390x844-fold.png") });
    await context.close();
  }

  await pool.close();
  await writeFile(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));

  if (engineIssues.length) {
    console.error("\n✗ Engine checks (logo mask / drawn strokes):");
    engineIssues.forEach((i) => console.error(`  ${i}`));
    process.exit(1);
  }
  if (foldFails.length) {
    console.error("\n✗ Headline + WhatsApp CTA do not fit the first screen:");
    foldFails.forEach((i) => console.error(`  ${i}`));
    process.exit(1);
  }
  console.log(`\n${report.length} screenshots → ${OUT}`);

  /**
   * Regression guard.
   *
   * A reveal that never fires leaves its content permanently invisible to real
   * visitors while the markup still looks correct in the DOM — exactly the bug
   * that shipped once here, when `clip-path` zeroed the intersection ratio and
   * pinned it below a non-zero threshold. Fail loudly rather than quietly
   * producing screenshots of a half-blank page.
   */
  const broken = report.filter((r) => r.unrevealed > 0);
  if (broken.length) {
    console.error("\n✗ Content that never revealed — visitors would never see it:");
    for (const r of broken) {
      console.error(`  ${r.route} @ ${r.viewport}: ${r.unrevealed} of ${r.total}`);
      for (const s of r.unrevealedSample) console.error(`      "${s}"`);
    }
    process.exit(1);
  }

  const stuck = report.filter((r) => r.midFlight > 0);
  if (stuck.length) {
    console.warn(
      `\n! ${stuck.length} capture(s) taken while a transition was still running — ` +
        `raise the settle timeout if screenshots look partial.`,
    );
  }

  console.log("✓ every rendered reveal fired");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
