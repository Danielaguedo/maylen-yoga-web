/**
 * Matriz de dispositivos — la comparten shoot.mjs, a11y.mjs y debug-motion.mjs.
 *
 * Los iPhone usan el perfil de Playwright (UA, densidad, táctil) y su motor
 * por defecto, **WebKit**: en iOS todos los navegadores son WebKit, y
 * `clip-path`, las máscaras y los trazos pueden comportarse distinto que en
 * Chromium. El viewport se fija a mano con las medidas de la pantalla real
 * (el perfil trae el área útil de Safari, más baja).
 *
 *   npx playwright install webkit      (una vez)
 *
 *   DEVICES=iphone-15,desktop node scripts/shoot.mjs   → sólo esos
 */

import { chromium, devices, webkit } from "playwright";

export const DEVICES = [
  { name: "iphone-se", label: "iPhone SE", profile: "iPhone SE (3rd gen)", width: 375, height: 667 },
  { name: "iphone-13-mini", label: "iPhone 13 mini", profile: "iPhone 13 Mini", width: 375, height: 812 },
  { name: "iphone-15", label: "iPhone 15", profile: "iPhone 15", width: 393, height: 852 },
  { name: "iphone-15-pro-max", label: "iPhone 15 Pro Max", profile: "iPhone 15 Pro Max", width: 430, height: 932 },
  { name: "pixel-7", label: "Pixel 7", profile: "Pixel 7", width: 412, height: 915 },
  { name: "galaxy-small", label: "Galaxy pequeño", profile: "Galaxy S24", width: 360, height: 800 },
  { name: "w580", label: "580px", width: 580, height: 900 },
  { name: "tablet", label: "768px", width: 768, height: 1024 },
  { name: "desktop", label: "1440px", width: 1440, height: 900 },
];

/** Filtro opcional por nombre: `DEVICES=iphone-se,desktop`. */
export function selectedDevices() {
  const only = process.env.DEVICES?.split(",").map((s) => s.trim()).filter(Boolean);
  return only?.length ? DEVICES.filter((d) => only.includes(d.name)) : DEVICES;
}

export const engineOf = (device) => (device.profile ? devices[device.profile].defaultBrowserType : "chromium");

/** Opciones de `browser.newContext()` para un dispositivo. */
export function contextOptions(device, extra = {}) {
  const base = device.profile ? { ...devices[device.profile] } : {};
  delete base.defaultBrowserType;
  const size = { width: device.width, height: device.height };
  return { ...base, viewport: size, screen: size, deviceScaleFactor: base.deviceScaleFactor ?? 1, ...extra };
}

/** Un navegador por motor, lanzado sólo si hace falta. */
export function browserPool() {
  const open = new Map();
  return {
    async get(engine) {
      if (!open.has(engine)) open.set(engine, await (engine === "webkit" ? webkit : chromium).launch());
      return open.get(engine);
    },
    async close() {
      await Promise.all([...open.values()].map((b) => b.close()));
    },
  };
}
