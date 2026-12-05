# Pendientes — maylenyoga.com

Última revisión: 4 de diciembre de 2026.

## Hecho

- [x] **Dominio en Vercel.** La URL principal es https://www.maylenyoga.com.
      `maylenyoga.com` redirige con 308 a www.
- [x] **URL centralizada.** `site.url` en `lib/site.ts` vale `https://www.maylenyoga.com`.
      `metadataBase`, canonical, Open Graph, JSON-LD, `/sitemap.xml` y `/robots.txt`
      toman la URL de ahí. No queda ninguna URL `*.vercel.app` en el código.
- [x] **Correo publicado:** `maylen@maylenyoga.com` (`contact.email` en `lib/site.ts`).
      Aparece en Contacto, en el pie y en el JSON-LD (`email`).
- [x] **Sesión privada confirmada:** S/ 70 normal, S/ 50 en Navidad (antes 90 → 60).
      El mensaje de WhatsApp de la fila se arma con el precio vigente.
- [x] **Formación oculta** en /sobre-maylen con `mostrarFormacion = false`
      (`lib/content.ts`). La lista `training` sigue en el código, lista para activarse.

## Pendiente: correo

- [ ] **Confirmar que el alias `maylen@` existe en Zoho.** El dominio ya tiene los MX
      de Zoho, pero desde el código no se puede saber si el alias está creado.
      Si no lo está, crearlo en Zoho Mail o cambiar `contact.email` a
      `maylen.aguedo@maylenyoga.com`. Probar enviando un correo de prueba.

## Pendiente: contenido que tiene que confirmar Maylen

- [ ] **Formación y certificados.** Cuando Maylen pase sus certificados reales,
      reemplazar `training` en `lib/content.ts` y poner `mostrarFormacion = true`.
- [ ] **Texto de presentación de /sobre-maylen.** La cabecera («casi una década
      practicando y varios años enseñando») y «La historia» («Me formé en hatha y
      vinyasa, después en pilates… y por último en acroyoga») hablan de su
      trayectoria. Hay que confirmarlo con Maylen o ajustarlo.
- [ ] **Años enseñando y certificaciones en Inicio** (`TODO(Maylen)` en `app/page.tsx`
      y `lib/content.ts`). Mientras falten, no se muestran cifras.
- [ ] **Resto de tarifas** (`rates` en `lib/content.ts`): clase suelta (35),
      pack de 4 (120), pack de 8 (220 → 180 en Navidad) y clase online (50 → 40 en
      Navidad). Siguen sin confirmar y ya se ven en producción.
- [ ] **Testimonios** (`testimonials`): son de ejemplo y no se muestran
      (`mostrarTestimonios = false`). Encenderlo cuando haya reseñas reales.

## Pendiente: después de las fiestas

- [ ] La promo se apaga sola el 6 de enero de 2027 (`promoNavidad.hasta`).
      Después, poner `activo: false` o borrar el bloque.
- [ ] Revisar si el taller actual (`tallerActual.activo`) sigue vigente.

## Pendiente: SEO

- [ ] Dar de alta https://www.maylenyoga.com en Google Search Console y enviar
      `/sitemap.xml`.
- [ ] Ajustar el comentario de cabecera de `lib/site.ts` («TODO ANTES DE PUBLICAR»),
      que ya no aplica a la URL ni al correo.
