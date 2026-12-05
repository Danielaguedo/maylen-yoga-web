# Pendientes — maylenyoga.com

Última revisión: 4 de diciembre de 2026.

## Hecho

- [x] **Dominio en Vercel.** La URL principal es https://www.maylenyoga.com.
      `maylenyoga.com` redirige con 308 a www.
- [x] **URL centralizada.** `site.url` en `lib/site.ts` vale `https://www.maylenyoga.com`.
      `metadataBase`, canonical, Open Graph, JSON-LD, `/sitemap.xml` y `/robots.txt`
      toman la URL de ahí. No queda ninguna URL `*.vercel.app` en el código.
- [x] **navidad-online fusionada en main** (commit `c6d0231`) y desplegada a producción.
- [x] **Comprobado en producción:** `/`, `/clases` → 200. El sitemap y robots
      muestran www.maylenyoga.com. La promo navideña («Navidad · Precios de
      temporada hasta el 6 de enero») aparece en Inicio y en las tarifas de /clases.

## Pendiente: contenido que tiene que confirmar Maylen

Estos datos son de ejemplo **y ya se ven en producción**:

- [ ] **Tarifas** (`rates` en `lib/content.ts`): son inventadas. Hay que confirmar
      los precios normales y los de Navidad (`promoNavidad.precios`).
- [ ] **Formación** (`training` en `lib/content.ts`): se ve la lista de ejemplo en
      /sobre-maylen («Formación 200h Hatha & Vinyasa», etc.). Hay que cambiarla
      por la real o quitar la sección.
- [ ] **Años enseñando y certificaciones** (`TODO(Maylen)` en `app/page.tsx` y
      `lib/content.ts`). Mientras falten, no se muestran cifras.

Estos datos están ocultos y no corren prisa:

- [ ] **Testimonios** (`testimonials`): son de ejemplo y no se muestran
      (`mostrarTestimonios = false`). Encenderlo cuando haya reseñas reales.
- [ ] **Correo** (`contact.email` en `lib/site.ts`): está vacío y no se pinta
      ningún `mailto:`. Escribirlo cuando exista.

## Pendiente: después de las fiestas

- [ ] La promo se apaga sola el 6 de enero de 2027 (`promoNavidad.hasta`).
      Después, poner `activo: false` o borrar el bloque.
- [ ] Revisar si el taller actual (`tallerActual.activo`) sigue vigente.

## Pendiente: SEO

- [ ] Dar de alta https://www.maylenyoga.com en Google Search Console y enviar
      `/sitemap.xml`.
- [ ] Ajustar el comentario de cabecera de `lib/site.ts` («TODO ANTES DE PUBLICAR»),
      que ya no aplica a la URL.
