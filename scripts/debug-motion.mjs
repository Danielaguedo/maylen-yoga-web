/**
 * Prove the motion actually animates over time rather than snapping.
 *
 *   node scripts/debug-motion.mjs         → the scroll reveal (default)
 *   node scripts/debug-motion.mjs snow    → Temporada navideña: la nieve cae,
 *       se desmonta a los ~7s, no vuelve al recargar en la misma sesión, y la
 *       estrella de la guirnalda hace nevar con su espera de 8s. A 375 y 1440.
 *   node scripts/debug-motion.mjs snow webkit   → lo mismo en WebKit (iOS)
 *   node scripts/debug-motion.mjs fab [webkit]  → el botón flotante de WhatsApp:
 *       aparece tras el hero, se aparta al bajar, vuelve al subir o al parar,
 *       y al final de la página no tapa la última línea.
 */
import { chromium, webkit } from "playwright";
import path from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3001";
const engine = process.argv[3] === "webkit" ? webkit : chromium;
const engineName = process.argv[3] === "webkit" ? "webkit" : "chromium";

if (process.argv[2] === "snow") {
  await snow();
  process.exit(process.exitCode ?? 0);
}

if (process.argv[2] === "fab") {
  await fab();
  process.exit(process.exitCode ?? 0);
}

async function fab() {
  const browser = await engine.launch();
  const fail = (msg) => {
    console.log(`  ✗ ${msg}`);
    process.exitCode = 1;
  };
  const ok = (msg) => console.log(`  ✓ ${msg}`);
  const check = (cond, good, bad) => (cond ? ok(good) : fail(bad));

  for (const [width, height] of [
    [375, 667],
    [393, 852],
  ]) {
    console.log(`\nbotón flotante @ ${width}×${height} (${engineName})`);
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true });
    await context.addInitScript(() => {
      try {
        sessionStorage.setItem("maylen:nieve", "1");
      } catch {}
    });
    const page = await context.newPage();
    await page.goto(BASE + "/clases", { waitUntil: "networkidle" });
    await page.evaluate(() => (document.documentElement.style.scrollBehavior = "auto"));
    const state = () => page.evaluate(() => document.querySelector(".wa-float")?.dataset.visible);

    // Pasar el hero y detenerse en el detalle de las clases (sin CTAs marcados).
    await page.evaluate(() => {
      const hero = document.querySelector("main > section");
      window.scrollTo(0, hero.offsetTop + hero.offsetHeight + 600);
    });
    await page.waitForTimeout(700);
    check((await state()) === "true", "aparece tras el hero, al detenerse", `tras el hero: ${await state()}`);

    // Scroll continuo hacia abajo: se aparta mientras dura.
    let hiddenWhileDown = true;
    for (let i = 0; i < 8; i++) {
      await page.evaluate(() => window.scrollBy(0, 60));
      await page.waitForTimeout(60);
      if ((await state()) !== "false") hiddenWhileDown = false;
    }
    check(hiddenWhileDown, "oculto mientras se baja", "visible durante el scroll hacia abajo");

    // Al subir vuelve en el acto.
    await page.evaluate(() => window.scrollBy(0, -80));
    await page.waitForTimeout(80);
    check((await state()) === "true", "vuelve al subir", `al subir: ${await state()}`);

    // Al final de la página, parado: no tapa la última línea.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(900);
    const bottom = await page.evaluate(() => {
      const btn = document.querySelector(".wa-float").getBoundingClientRect();
      const lines = [...document.querySelectorAll("footer p")];
      const last = lines[lines.length - 1].getBoundingClientRect();
      return { visible: document.querySelector(".wa-float").dataset.visible, fabTop: Math.round(btn.top), lastBottom: Math.round(last.bottom) };
    });
    check(
      bottom.visible !== "true" || bottom.lastBottom <= bottom.fabTop,`al final no tapa la última línea (línea acaba en ${bottom.lastBottom}px, botón ${bottom.visible === "true" ? `empieza en ${bottom.fabTop}px` : "oculto"})`,
      `tapa la última línea: ${JSON.stringify(bottom)}`,
    );

    await context.close();
  }
  await browser.close();
}

async function snow() {
  const browser = await engine.launch();
  console.log(`motor: ${engineName}`);
  const fail = (msg) => {
    console.log(`  ✗ ${msg}`);
    process.exitCode = 1;
  };

  for (const [width, height, expected] of [
    [375, 812, 12],
    [1440, 900, 24],
  ]) {
    console.log(`\nnieve @ ${width}px (esperados ${expected} copos)`);
    // Contexto nuevo = sesión nueva: sessionStorage vacío.
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
    const page = await context.newPage();
    const loaded = Date.now();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });

    const sample = () =>
      page.evaluate(() => {
        const flakes = [...document.querySelectorAll("[data-snow] .snow-flake")];
        const ys = flakes.map((f) => new DOMMatrixReadOnly(getComputedStyle(f).transform).m42);
        const op = flakes.map((f) => Number(getComputedStyle(f).opacity));
        const avg = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0);
        return { count: flakes.length, y: Math.round(avg(ys)), maxY: Math.round(Math.max(0, ...ys)), opacity: +avg(op).toFixed(2) };
      });

    // El reloj de la nevada empieza cuando aparece el overlay, no al cargar: el
    // chunk diferido tarda distinto según el motor (WebKit, más).
    await page.waitForSelector("[data-snow] .snow-flake", { state: "attached", timeout: 5000 });
    const t0 = Date.now();
    console.log(`  la nieve empieza ${t0 - loaded}ms después de pedir la página`);

    const frames = [];
    for (const at of [700, 2000, 3500, 5000, 6500, 7600]) {
      await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
      const s = await sample();
      frames.push({ at, ...s });
      console.log(`  +${String(at).padStart(4)}ms  copos ${String(s.count).padStart(2)}  y medio ${String(s.y).padStart(4)}px  y máx ${String(s.maxY).padStart(4)}px  opacidad ${s.opacity}`);
      if (at === 2000 || at === 5000) {
        await page.screenshot({ path: path.resolve("screenshots", `snow-${width}-${engineName}-${at}ms.png`) });
      }
    }

    const live = frames.filter((f) => f.count > 0);
    if (frames[0].count !== expected) fail(`al empezar hay ${frames[0].count} copos, se esperaban ${expected}`);
    if (!(live.at(-1).maxY > live[0].maxY + 100)) fail("los copos no bajan");
    if (frames.at(-1).count !== 0) fail(`a los ~7.6s de empezar quedan ${frames.at(-1).count} copos montados`);
    else console.log("  ✓ cae y se desmonta a los ~7s de empezar");

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    const again = await sample();
    if (again.count !== 0) fail(`al recargar vuelve a nevar (${again.count} copos)`);
    else console.log("  ✓ al recargar en la misma sesión no nieva");

    // La estrella de la guirnalda: nieva al tocarla, y no otra vez antes de 8s.
    await page.goto(BASE + "/clases", { waitUntil: "networkidle" });
    const star = page.getByRole("button", { name: "Hacer nevar" });
    await star.scrollIntoViewIfNeeded();
    // Que React haya hidratado el botón: en WebKit un toque inmediato se perdía.
    await page.waitForFunction(() => {
      const el = document.querySelector("[data-snow-star]");
      return el && Object.keys(el).some((k) => k.startsWith("__reactProps"));
    });
    await page.waitForTimeout(200);
    const box = await star.boundingBox();
    if (!box || box.width < 44 || box.height < 44) fail(`objetivo táctil de la estrella ${box?.width}×${box?.height}`);
    await star.click();
    await page.waitForTimeout(900);
    const first = await sample();
    const spun = await page.locator("[data-snow-star] .star-spin").count();
    if (first.count !== expected || !spun) fail(`la estrella no hizo nevar (copos ${first.count}, giro ${spun})`);
    else console.log("  ✓ la estrella hace nevar y gira");
    const seedBefore = await page.evaluate(() => document.querySelector("[data-snow] .snow-flake")?.getAttribute("style"));
    await star.click();
    await page.waitForTimeout(300);
    const seedAfter = await page.evaluate(() => document.querySelector("[data-snow] .snow-flake")?.getAttribute("style"));
    if (seedBefore !== seedAfter) fail("un segundo toque antes de 8s volvió a empezar la nevada");
    else console.log("  ✓ segundo toque inmediato ignorado (espera de 8s)");

    await context.close();
  }

  // Con reduced-motion: nunca nieva, ni sola ni con la estrella (que no se muestra).
  const reduced = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
  const rp = await reduced.newPage();
  await rp.goto(BASE + "/", { waitUntil: "networkidle" });
  await rp.waitForTimeout(1500);
  const rCount = await rp.locator("[data-snow]").count();
  await rp.goto(BASE + "/clases", { waitUntil: "networkidle" });
  const rStar = await rp.getByRole("button", { name: "Hacer nevar" }).isVisible();
  if (rCount || rStar) fail(`reduced-motion: nieve ${rCount}, estrella visible ${rStar}`);
  else console.log("\nreduced-motion: ✓ sin nieve y sin botón de estrella");
  await reduced.close();

  await browser.close();
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });

await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);

// Park just above the "Cuatro maneras de moverse" index so it is still hidden.
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  const h = [...document.querySelectorAll("h2")].find((e) => e.textContent.includes("Cuatro maneras"));
  window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - window.innerHeight - 40);
});
await page.waitForTimeout(900);

const sample = () =>
  page.evaluate(() => {
    const h = [...document.querySelectorAll("h2")].find((e) => e.textContent.includes("Cuatro maneras"));
    const rule = document.querySelector('[data-rule]:not([data-visible="true"])') ?? document.querySelector("[data-rule]");
    const cs = getComputedStyle(h);
    return {
      heading: {
        vis: h.getAttribute("data-visible") ?? "-",
        opacity: +Number(cs.opacity).toFixed(2),
        clip: cs.clipPath.replace(/px/g, "").slice(0, 34),
        y: cs.transform === "none" ? "none" : cs.transform.split(",").slice(-1)[0].replace(")", "").trim(),
      },
      rule: rule ? getComputedStyle(rule).transform.slice(0, 30) : "-",
    };
  });

console.log("before scroll into view:", JSON.stringify(await sample()));

// Nudge it into view and sample the transition as it plays.
await page.evaluate(() => window.scrollBy(0, 420));
for (const t of [80, 200, 400, 700, 1100, 1600]) {
  await page.waitForTimeout(t === 80 ? 80 : 0);
  const s = await sample();
  console.log(`~${String(t).padStart(4)}ms  opacity ${String(s.heading.opacity).padEnd(5)} clip ${s.heading.clip.padEnd(30)} y ${s.heading.y}`);
  if (t < 1600) await page.waitForTimeout(t === 80 ? 120 : t === 200 ? 200 : t === 400 ? 300 : t === 700 ? 400 : 500);
  if (t === 200 || t === 700) {
    await page.screenshot({ path: path.resolve("screenshots", `motion-${t}ms.png`) });
  }
}

await browser.close();
