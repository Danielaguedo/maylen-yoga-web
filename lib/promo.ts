import { promoNavidad, rates, type RateId } from "./content";

/**
 * Promo de temporada — la única fuente de verdad sobre si está vigente.
 *
 * `hasta` lleva su zona horaria (-05:00, Lima), así que la comparación es con
 * un instante absoluto y no depende de dónde corra el servidor. Las páginas que
 * la usan exportan `revalidate`: Next vuelve a evaluar esto en el servidor
 * después del build, y pasada la fecha la promo desaparece sola.
 */
export function promoNavidadActiva(now: number = Date.now()): boolean {
  return promoNavidad.activo && now <= Date.parse(promoNavidad.hasta);
}

/**
 * Temporada navideña (nieve, pinos, `gold`, bandas en leaf-veil): vive y muere
 * con la promo. Un solo interruptor para las dos cosas.
 */
export const temporadaNavidenaActiva = promoNavidadActiva;

/** «6 de enero», en hora de Lima. */
export const promoNavidadHasta = new Intl.DateTimeFormat("es-PE", {
  day: "numeric",
  month: "long",
  timeZone: "America/Lima",
}).format(new Date(promoNavidad.hasta));

/** «Navidad · hasta el 6 de enero» */
export const promoNavidadEtiqueta = `${promoNavidad.etiqueta} · hasta el ${promoNavidadHasta}`;

/** «S/ 220», con espacio de no separación: el símbolo nunca queda solo al final de línea. */
const pen = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", maximumFractionDigits: 0 });
export const soles = (amount: number) => pen.format(amount);

/** Precio normal y, si la promo está activa y la tarifa entra, el de temporada. */
export function precio(id: RateId, promoActiva: boolean): { normal: number; promo?: number } {
  const rate = rates.find((item) => item.id === id);
  if (!rate) throw new Error(`Tarifa desconocida: ${id}`);
  const promo = promoActiva ? promoNavidad.precios[id] : undefined;
  return { normal: rate.price, promo };
}
