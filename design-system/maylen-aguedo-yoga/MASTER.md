# Maylen Aguedo — Sistema de diseño

> Fuente única de verdad. Los tokens viven en `app/globals.css` (`@theme`);
> este documento explica **por qué** son así.

---

## 1. Punto de vista

**"El aire entre las posturas."**

El sitio es un **programa impreso**, no una landing de gimnasio: retícula
asimétrica, filetes de 1px que ordenan la página, índices numerados (01–04) y
una tipografía display con mucho aire. La calidez viene del color y del papel
(grano sutil); la fuerza —acroyoga, pilates— viene de la estructura rígida de la
retícula y de los números, no de fotos "dinámicas" ni de gradientes.

**Motivo estructural: el arco.** Toda zona fotográfica está enmarcada en un arco
(puerta/nicho/retroflexión), con un segundo contorno de filete desplazado. Se
repite en la marca (`ArcMark`), en las formas fantasma del fondo y en las
miniaturas de Instagram del pie. Es lo que hace que el sitio no se parezca a
una plantilla.

**Logo de Kusi Nuna** (`components/brand.tsx`). Los PNG de `/public` son sólo la
tinta del logo sobre transparente y se pintan como máscara (`bg-current`): el
color lo da el tema. Cabecera → `KusiNunaMark` (sólo el loto, en `leaf-deep`).
Pie → `KusiNunaLogo` completo en crema, a ≥144px de alto para que «CENTRO DE
YOGA» se lea. Los iconos de pestaña (`app/icon.png`, `app/apple-icon.png`) son
el loto en bark sobre crema.

**Los arcos decorativos de fondo usan `.veil`, nunca un bloque sólido.** Un
bloque se recorta contra el viewport y deja una arista recta: a 768px cortaba
el párrafo del hero por la mitad y se leía como un fallo de renderizado. `.veil`
difumina todos los bordes con una máscara radial.

**La orquídea y la mandala son el mismo idioma, no un injerto** (`components/motifs.tsx`).
La orquídea es una silueta de una sola línea —cinco tépalos en abanico y el punto
del sol de `ArcMark`— y la mandala son dos coronas de pétalos redondeados con
anillos concéntricos. Van como el arco fantasma: enormes, tenues (10–18% del
color), detrás del texto, en una esquina. Reglas aprendidas al colocarlas:
- **La sección con motivo lleva `isolate`.** Un hijo con `-z-10` dentro de una
  banda con fondo propio (`bg-*`) se pinta **debajo** de ese fondo y desaparece.
  `isolate` crea el contexto de apilado para que el `-z-10` quede sobre el fondo
  de la banda pero bajo el contenido. (El arco del hero se salva sólo porque esa
  sección no tiene fondo propio.)
- **Trazo escaso ⇒ trazo que escala.** La mandala es densa y aguanta un filete de
  1.3px que no escala (`non-scaling-stroke`). La orquídea tiene pocas líneas: con
  ese mismo filete se desvanecía al reducir la captura, así que su trazo **escala**
  con el SVG (`orchidStroke`, ≈3px a tamaño real). Sigue siendo línea fina.
- **Sobre bark, usa `-light` al 40–45%**; sobre papel, el color pleno al 12–18%.

**Decisiones deliberadas**
- Sin tarjetas con sombra: la jerarquía la hacen el filete, el número y el aire.
- Sin espejos, sin stock de yoga genérico: los huecos de foto son marcadores
  tipográficos que describen la foto que falta.
- La cursiva de Cormorant es el único "acento" — se reserva para 1 palabra o 1
  línea por bloque. Si aparece en todos lados, deja de significar algo.

---

## 2. Color — orquídea y mandala

Paleta reencarnada: sobre la **misma base cálida de papel**, un **verde de hoja**
ordena la página (filetes, etiquetas, rellenos), un **morado orquídea** es el
único acento (botones, enlaces, números, foco) y un **azul sereno** es la voz
secundaria (bandas tintadas, el taller, acentos tranquilos). La fuerza sigue
siendo la retícula y el aire, no el color: el azul aparece **una vez** por página.

**Todos los pares están medidos** con `scripts/a11y.mjs`, no estimados. El
`bark`/`sand` neutro se conserva tal cual, así que todo el texto de cuerpo mantiene
sus ratios de antes.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `sand` | `#F7F3EC` | Fondo de página | — |
| `sand-veil` | `#FBF9F5` | Superficie elevada | — |
| `sand-deep` | `#EDE5D8` | Banda alterna | — |
| `sand-muted` | `#CABFB0` | Crema apagado **como texto** sobre bark (pie) | **7.01:1** sobre bark · AA |
| `bark` | `#3A312A` | Títulos y cuerpo | **11.49:1** sobre sand · AAA |
| `bark-soft` | `#6B5F54` | Texto secundario | **5.60:1** sobre sand · AA |
| `leaf` | `#4B8A54` | **Sólo** filetes, iconos y rellenos | 3.75:1 — nunca texto pequeño |
| `leaf-deep` | `#2F6A3F` | Verde cuando es texto | **5.83:1** sobre sand · AA |
| `leaf-veil` | `#E4EFE2` | Banda tintada verde | — |
| `leaf-light` | `#9FC7A4` | Verde sobre bark (pie) | **6.76:1** sobre bark · AA |
| `orchid` | `#6B3F9E` | Relleno de botón | blanco encima **7.42:1** · AA |
| `orchid-deep` | `#6A2F92` | Orquídea como texto · anillo de foco | **7.80:1** sobre sand · AA |
| `orchid-light` | `#C8A6E6` | Orquídea sobre bark | **6.08:1** sobre bark · AA |
| `azure` | `#3F7CB2` | **Sólo** filetes, iconos y rellenos | 4.01:1 — nunca texto pequeño |
| `azure-deep` | `#2F5F89` | Azul como texto | **6.09:1** sobre sand · AA |
| `azure-veil` | `#E4EBF3` | Banda tintada azul | — |
| `azure-light` | `#9FBFDD` | Azul sobre bark | **6.64:1** sobre bark · AA |
| `gold` | `#C9A24A` | **Sólo Temporada navideña**: estrellas, puntos de luz, filetes decorativos | **Nunca texto** (no llega a AA sobre sand) |

### Reglas que no se rompen
1. **`leaf` y `azure` planos nunca son texto pequeño** (3.75 y 4.01:1). Usa
   `leaf-deep` / `azure-deep`. Es el error más fácil de cometer aquí. `orchid`
   plano sí pasa como texto, pero por coherencia el texto morado usa `orchid-deep`.
2. **Sobre `bark` (pie y cierres) usa siempre las variantes `-light`**
   (`leaf-light`, `orchid-light`, `azure-light`) o `sand-muted`. El acento pleno
   sobre oscuro no llega a AA.
3. **Nada de blanco translúcido sobre `orchid`.** `white/75` no llega a AA a 11px.
   Sobre el relleno el texto es blanco pleno; la jerarquía se hace con tamaño y
   tracking, no con opacidad.
4. **El azul es el acento secundario, no un tercer protagonista.** Una banda
   `azure` por página (los horarios en Inicio, la ficha del taller). Si aparece en
   todas las secciones, deja de ser "la voz calmada" y se vuelve ruido.
5. **`gold` existe sólo durante la Temporada navideña (§6e)** y nunca como
   texto ni como relleno de botón: estrellas, los puntos de la guirnalda (que
   alternan con orquídea), el filete de los copos y el punto de la ramita del
   menú. Fuera de temporada no aparece en ninguna página.

---

## 3. Tipografía

**Cormorant Garamond** (display) + **Work Sans** (cuerpo). Ambas variables,
autoalojadas por `next/font` — cero peticiones a Google en producción.

| Rol | Fuente | Ajustes |
|---|---|---|
| Hero | Cormorant 300 | `clamp(3rem, 1.2rem + 8.4vw, 7.5rem)`, `line-height: .92` |
| Display | Cormorant 300 | `clamp(2.25rem, 1.1rem + 5vw, 4.5rem)` |
| Title | Cormorant 300 | `clamp(1.75rem, 1.15rem + 2.6vw, 3rem)` |
| Lead | Work Sans 300 | `clamp(1.25rem, 1.14rem + .5vw, 1.5rem)`, `lh 1.65` |
| Cuerpo | Work Sans 400 | **18px**, `lh 1.65` (`--text-base`) |
| Secundario / notas | Work Sans 400 | **mínimo 16px** — `text-sm` está redefinido a 16px |
| Etiqueta | Work Sans 500 | `text-label`: **13px en móvil → 14px en escritorio**, `uppercase`, `tracking .16em` |

**Lectora de referencia: una persona mayor que lee en el celular.** Por eso el
cuerpo va a 18px, ninguna nota baja de 16px (`text-xs` no se usa) y las
etiquetas no bajan de 13px. El tracking de las etiquetas bajó de .18–.26em a
.16em para que, más grandes, no se alarguen. No volver a tamaños arbitrarios
tipo `text-[0.66rem]`: toda etiqueta es `text-label`.

- Cormorant siempre en **300**. En negrita pierde toda la elegancia.
- Las etiquetas (`Eyebrow`) siempre llevan el filete corto delante. Es el gesto
  que se repite en todo el sitio.
- **No usar `text-rendering: optimizeLegibility`**: fuerza una ruta de
  composición lenta a tamaños display y los navegadores ya aplican kerning.
- ⚠️ **Cormorant usa cifras elzevirianas: el «1» se lee como una «I».**
  Un teléfono en la display se leía `+5I 999 999 999`. Reglas:
  - Teléfonos → `font-sans tabular-nums` (nunca la display).
  - Precios y cifras dentro de la display → añadir `lining-nums`
    (Cormorant Garamond sí trae la característica `lnum`; verificado).
  - Los índices editoriales (`IndexNumber`) también: el «01» se leía «OI».
  - Los precios se formatean con `soles()` (`lib/promo.ts`, `Intl.NumberFormat`
    en `PEN`): «S/ 220» con espacio de no separación, nunca a mano.

---

## 4. Movimiento — nivel "susurro"

Todo vive en CSS; el JS (`components/reveal.tsx`) sólo escribe `data-visible`
sobre el DOM vía IntersectionObserver. Sin estado de React, sin re-render.

| Variante | Gesto | Duración |
|---|---|---|
| `wipe` (por defecto) | Máscara `clip-path` que se levanta + 14px de asiento | 1.1s |
| `fade` | Igual sin máscara — para lo que pinta fuera de su caja | 1.1s |
| `rule` | El filete se dibuja de izquierda a derecha (`scaleX`) | 1.2s |
| `draw` | El trazo de un `path` se dibuja solo (`stroke-dashoffset`) | 1.5s |
| arco interior | El campo de la foto asienta desde `scale(1.08)` | 1.7s |

- **`[data-draw]` es el gesto del filete, liberado de la línea recta.** La misma
  idea que `[data-rule]` (un trazo que llega en vez de aparecer), extendida a
  cualquier `path` para que la orquídea y la mandala se dibujen como los filetes.
  `pathLength="1"` en cada trazo normaliza su longitud a 1, así un solo
  `stroke-dasharray` sirve para cualquier forma sin medirla en JS. Anidado bajo un
  padre que se revela, hereda su visibilidad igual que `[data-rule]`. Va también
  en el `<noscript>` y en `prefers-reduced-motion` con su estado final.

- **`data-draw="stretch"` para SVG estirados.** Con `preserveAspectRatio="none"` +
  `non-scaling-stroke` (la guirnalda, el tachado), Chrome mide el trazo en
  pantalla y sale más largo que su `pathLength`: con el guion de 1 el final de
  la guirnalda quedaba sin dibujar a 1440px. La variante usa guion 2.
- **`.breathe`** — los puntos de la guirnalda de temporada respiran sólo con
  `opacity` (0.7 → 0.2 → 0.7, 3.6s, escalonados 600ms) **tres veces y se
  quedan quietos**: un bucle sin fin pasaría de los 5s que las guías permiten
  sin control de pausa. Arranca cuando el padre se revela; con `reduced-motion`
  o sin JS queda quieto en su estado final.
- **Tacto (`.press`, `.press-row`).** Botones, CTAs y filas de tarifa responden
  a `:active` a 0ms con `scale(.98)` y un filete que se enciende
  (`orchid-light` alrededor del botón; el filete inferior de la fila en
  orquídea), y sueltan con la duración del elemento. No depende de hover. Las
  filas de tarifa son enlaces a WhatsApp con su propio mensaje: el feedback
  responde a una acción real, nunca a una fila muerta.
- **Menú móvil:** al abrir, los enlaces entran escalonados (70ms) con el gesto
  wipe (`[data-menu-item]`); en temporada, una ramita de una línea se dibuja
  arriba (`[data-menu-twig]`).
- Nada de inclinación por giroscopio: `Depth` es sólo para cursor fino.

- Easing: `cubic-bezier(.16, 1, .3, 1)` — sale rápido, aterriza lento.
- Escalonado en incrementos de **60–90ms**. Más y se lee como una lista
  cargando; menos y no se percibe.
- Los elementos **sólo se revelan, nunca se vuelven a ocultar**: nada parpadea
  al subir el scroll.
- **Relieve táctil (`components/depth.tsx`, `.depth` en `globals.css`).** Con
  cursor fino, el plano se inclina hacia el puntero: **≤2.5°** en las fotos de
  cabecera (`<PhotoSlot depth>`, sólo hero de Inicio y de `/taller`) y ≤1.5° en
  la ficha del taller. El filete del arco vive 24px más atrás (`translateZ`) y
  se separa de la foto al inclinarse. Sólo `transform`, sin sombras. Sin
  `hover: hover`/`pointer: fine` o con `reduced-motion` no hay listener ni
  transformación: queda plano. No extenderlo al resto de fotos — en todas a la
  vez deja de ser un susurro.
### Tres trampas ya pagadas — no reintroducirlas

1. **`inset()` no admite valores negativos.** Un `inset(0 0 -12% 0)` invalida la
   declaración entera y deja el elemento tapado.
2. **El `threshold` del observer debe ser 0.** Chromium aplica el `clip-path`
   del propio elemento al calcular el rectángulo de intersección: mientras está
   oculto su `intersectionRatio` es exactamente 0, así que cualquier umbral
   mayor que 0 es inalcanzable y el contenido no aparece nunca. `isIntersecting`
   sí es `true` con ratio 0. El punto de disparo se ajusta con `rootMargin`.
3. **Lo anidado hereda del padre.** Un elemento dentro de otro que se revela
   queda recortado por el `clip-path` del padre → intersección 0 → su observer
   nunca dispara, y una transición de `clip-path` no vuelve a evaluar el
   observer. Por eso `[data-visible="true"] [data-rule]` y su equivalente para
   `[data-reveal]` existen en `globals.css`.

Las tres fallan **en silencio**: el marcado se ve correcto en el DOM mientras el
visitante no ve nada. Por eso `scripts/shoot.mjs` mide el resultado renderizado
(opacidad y `clip-path` calculados, no el atributo `data-visible`) y termina con
código 1 si algo no llegó a verse.

- `prefers-reduced-motion` recibe el estado final sin transición, y un
  `<noscript>` en el layout garantiza el contenido si el JS falla.

---

## 5. Móvil

Diseñado en sus propios términos, no reducido desde escritorio.

- **Menú**: panel a pantalla completa con los enlaces en Cormorant 30px y
  numerados — es una página, no un desplegable. Bloqueo de scroll, foco
  atrapado, `Escape` cierra, `env(safe-area-inset-bottom)` en el CTA.
- **Contacto**: filas de ≥88px de alto y ancho completo; WhatsApp destacado en
  terracota. El pulgar no tiene que apuntar.
- **Clases**: índice vertical con filetes en móvil; zigzag asimétrico a partir
  de `lg`.
- Todos los objetivos táctiles ≥44px (verificado en el DOM, no a ojo).
- **Botón flotante de WhatsApp** (`components/whatsapp-float.tsx`, `.wa-float`):
  56px, sólo por debajo de `lg`, `bottom` con `env(safe-area-inset-bottom)`.
  Aparece como un reveal (fade + 14px de asiento) cuando el hero salió por
  arriba, y se retira mientras haya en pantalla un CTA principal — los marcados
  con `data-cta` (`<Button cta>` o el atributo a mano en un `<a>`) — y en
  `/contacto`. Oculto usa `visibility: hidden`: no se puede enfocar. Al añadir
  un CTA principal de WhatsApp o contacto, marcarlo con `cta`. **Se aparta
  mientras se hace scroll hacia abajo** (se está leyendo) y vuelve al subir o al
  detenerse (260ms sin scroll). El pie lleva `pb-28` bajo `lg` para que el
  botón nunca tape la última línea.
- **Áreas seguras.** `viewportFit: "cover"` en el layout y
  `env(safe-area-inset-*)` en la cabecera (arriba e izquierda/derecha), el
  panel del menú (`top`), el CTA del menú y el botón flotante. Los heros de
  todas las páginas suman `safe-area-inset-top` a su `padding-top`, o la
  cabecera, más alta bajo el notch, taparía el Eyebrow.
- **Alto de pantalla: `svh`/`dvh`/`lvh`, nunca `vh`.** La barra de Safari
  aparece y desaparece: lo que depende del alto usa `svh` (la foto del hero, el
  404) y la nieve cae hasta `108lvh` para salir siempre de pantalla.
- **Sin columnas largas sin pausa.** Cada ~1,5 pantallas, una foto o un filete
  (la historia de Sobre Maylen lleva uno a mitad). **Cada sección importante
  termina con una acción**: cada clase con «Reservar …» (WhatsApp con su
  mensaje), cada formato con «Pedir …», «En el estudio» con «Cómo llegar», la
  historia con «Escríbele a Maylen».

### Hero de Inicio en móvil (<lg)

Una sola retícula y un solo `<h1>` para todos los tamaños: bajo `lg` la columna
de texto es `display: contents` y sus piezas se ordenan con `order-*`:

1. Eyebrow (en temporada: «Temporada navideña · Arequipa y online»).
2. Foto de Maylen en arco 4:5, `w-[min(78vw,26rem,calc(42svh*0.8))]`,
   anclada al borde derecho y saliendo un poco del margen (`-mr-3`). El ancho
   depende del **alto** de pantalla (`svh`): así el CTA entra en el primer
   pantallazo también en un iPhone SE.
3. Titular montado sobre el pie de la foto (`-mt-12`, `z-10`); un degradado de
   papel en el último cuarto de la foto le da fondo legible.
4. Una frase de dos líneas a 390px. El párrafo largo, sólo en escritorio.
5. CTA principal (ver abajo), y debajo, compactos, «Kusi Nuna y online por
   Meet · Horarios flexibles» y los avisos de temporada y del taller.

**Requisito medido:** a 390×844 el titular completo y el CTA principal se ven
sin scroll — `npm run shoot` lo comprueba en WebKit y falla si no. Lo que está
en el primer pantallazo usa `<Reveal immediate>` (y la foto `priority`): con el
`rootMargin` de -10% del observer, un CTA en el último 10% de una pantalla baja
se quedaba **oculto** hasta hacer scroll — la caja estaba dentro de pantalla,
pero a opacidad 0. Por eso la medición exige también opacidad plena. Entrada:
la foto asienta desde `scale(1.08)` y el titular entra con el wipe escalonado.

### Jerarquía de CTAs

- **Principal, en todos los tamaños: reservar por WhatsApp** — en Inicio,
  «Reserva tu clase por WhatsApp» (orquídea, ancho completo en móvil, con el
  icono, mensaje `mensajeReserva`). Secundario: «Ver clases y precios».
- Sección de Maylen en Inicio: «Escríbele a Maylen» (WhatsApp) + enlace
  «Conoce su historia».
- Un CTA principal se marca con `cta` / `data-cta` (lo usa el botón flotante).

---

## 6. Fotografía

Las zonas están marcadas con `data-photo-slot` y describen la foto que falta.

```tsx
// Antes
<PhotoSlot caption="Retrato de Maylen en el estudio…" ratio="aspect-[4/5]" />

// Después: guardar en /public/fotos/ y añadir src + alt
<PhotoSlot src="/fotos/maylen-estudio.jpg" alt="Maylen en su estudio"
           caption="Retrato de Maylen en el estudio…" ratio="aspect-[4/5]" />
```

El marco de arco, la máscara y la animación siguen funcionando igual.
Buscar `<PhotoSlot` o `data-photo-slot` lista todas las zonas pendientes.

**La proporción debe coincidir con el pie.** Cada clase declara su `aspect` en
`lib/content.ts` junto a la descripción de la foto. Si el pie dice «horizontal
4:3» y el marco es vertical, la página se descuadra el día que llegue la foto
real. Los cuatro tonos (`sage`, `terra`, `dusk`, `sand`) cambian la **dirección**
del degradado y la posición de la marca, no sólo el matiz: con una variación
sólo de color, cuatro huecos seguidos parecían cuatro cajas vacías iguales.

## 6b. Verificación

```bash
npm run build && npx next start -p 3001
npm run shoot     # capturas + reveals
npm run a11y      # contraste, objetivos táctiles, semántica
```

**Matriz de dispositivos** (`scripts/devices.mjs`, compartida por `shoot`,
`a11y` y `debug-motion`). En iOS todos los navegadores son **WebKit**, así que
los iPhone corren en WebKit (`npx playwright install webkit`, una vez): ahí
`clip-path`, las máscaras y los trazos pueden comportarse distinto.

| Dispositivo | Viewport | Motor |
|---|---|---|
| iPhone SE | 375×667 | WebKit |
| iPhone 13 mini | 375×812 | WebKit |
| iPhone 15 | 393×852 | WebKit |
| iPhone 15 Pro Max | 430×932 | WebKit |
| Pixel 7 | 412×915 | Chromium |
| Galaxy pequeño | 360×800 | Chromium |
| — | 580×900 · 768×1024 · 1440×900 | Chromium |

Perfil de Playwright (UA, densidad, táctil) con el viewport de la pantalla
real. `DEVICES=iphone-15,desktop` limita la corrida.

- **`npm run shoot`** captura 5 rutas × 9 dispositivos en `screenshots/` y
  **falla con código 1** si algún reveal no llegó a verse, si la máscara del
  logo no se aplica, si queda un trazo `data-draw` sin dibujar (tachado,
  guirnalda, motivos) o si a 390×844 el titular y el CTA del hero no se ven
  sin scroll (lo mide al cargar, antes de cualquier scroll). WebKit escribe la
  máscara abierta como `inset(0px 0px 0px 0px)`: el detector de reveals lo
  acepta.
- **`npm run a11y`** recorre las mismas 45 combinaciones y **falla con código 1**
  ante contraste por debajo de AA, objetivos táctiles menores de 44px, saltos de
  encabezado, desbordamiento horizontal, imágenes sin `alt` o enlaces externos
  sin `rel="noopener"`. Además mide el **texto sobre motivos** (`[data-motif]`:
  copos y pinos) contra el peor caso, un píxel de texto sobre un trazo. Los
  copos fijos cuentan para todo texto de su franja, porque al hacer scroll
  cualquiera les pasa por encima. Verificado en negativo: al degradar
  `--color-bark-soft` a propósito, detecta el fallo y sale con error.
- `node scripts/debug-motion.mjs fab [webkit]` comprueba el botón flotante:
  aparece tras el hero, se aparta al bajar, vuelve al subir y no tapa la
  última línea. `snow webkit` corre la nieve en WebKit.
- `scripts/shoot-sections.mjs <ruta> <ancho>` recorta sección por sección cuando
  hace falta detalle; `scripts/debug-motion.mjs` muestrea la transición en el
  tiempo para comprobar que anima de verdad y no salta. Con `snow`
  (`node scripts/debug-motion.mjs snow`) comprueba la Temporada navideña a 375 y
  1440: que la nieve cae, se desmonta a los ~7s, no vuelve al recargar en la
  misma sesión, que la estrella hace nevar con su espera de 8s, y que con
  `reduced-motion` no hay nieve ni botón. Sale con código 1 si algo falla.

⚠️ **Siempre contra el servidor de producción, y comprobando que arranca.** En
desarrollo Next dibuja su indicador encima del CTA del hero. Y si el puerto ya
está ocupado, `next start` muere con `EADDRINUSE` mientras el proceso viejo
sigue sirviendo el HTML nuevo con un manifiesto antiguo: el CSS da 404 y las
capturas salen sin estilos (páginas 6× más altas). Ante una captura rara,
comprobar primero que la hoja de estilos responde 200.

---

## 6c. El taller — taller regular de fin de semana

`/taller` promociona el taller abierto de acroyoga al aire libre (sábados, Parque
El Maestro). Es la única página con el **azul como firma** (banda `azure`, ficha
de inscripción) y donde la orquídea de una línea aparece más presente.

- Todo el contenido vive en `tallerActual` (`lib/content.ts`). La fecha concreta
  se confirma por WhatsApp, así que la página nunca muestra un día vencido.
- `activo: false` quita `/taller` del `nav` (arrastra cabecera, pie y `sitemap`)
  y la ruta responde 404. Los `ROUTES` de `scripts/a11y.mjs`, `scripts/shoot.mjs`
  y `scripts/shoot-sections.mjs` siguen listándola: quitarla a mano si se apaga.
- `mostrarPromoEnInicio` enciende en el hero de Inicio una línea con filete azul
  que enlaza a `/taller` — un aviso, nunca una segunda banda azul.
- El CTA abre WhatsApp con `whatsappUrl(tallerActual.mensajeWhatsApp)` y el
  número real de `lib/site.ts`; no hay datos de contacto en ninguna otra parte.

---

## 6d. Dónde se practica — presencial y online

**El sitio es de Maylen; Kusi Nuna es el lugar.** Sus clases presenciales son en
el **Centro de Yoga Kusi Nuna — Av. San Martín 207, Alto Libertad, Cerro
Colorado, Arequipa** (`contact.studio` / `contact.location` en `lib/site.ts`,
con `geo` -16.3822279, -71.5749257 en el JSON-LD). Su WhatsApp sigue siendo el
contacto principal en todo; el logo de Kusi Nuna acompaña, no firma.

- **Dirección pública** y botón **«Cómo llegar»** (búsqueda de Google Maps en
  pestaña nueva, `contact.studio.mapsUrl`) en Contacto y en el pie. Sin iframe
  de mapa.
- **Logo de Kusi Nuna:** `KusiNunaMark` en la cabecera a 40px (móvil) / 44px
  (escritorio) en `leaf-deep`, subido 1px para alinearse ópticamente con
  «Maylen Aguedo»; `KusiNunaLogo` completo a 128px junto a la dirección en
  Contacto; y en el hero de Inicio la línea «Clases en el Centro de Yoga Kusi
  Nuna · y online» con la marca pequeña delante, estilo Eyebrow.
- **Kusi Nuna tiene espejos.** Ninguna frase del sitio puede decir lo
  contrario del local. (La regla de §1 «sin espejos» es sobre las fotos.)

> Antes figuraba «Yanahuara, Arequipa» como **dato de ejemplo** del estudio
> (`contact.neighbourhood`, marcado PLACEHOLDER). Ya no existe: el campo se
> reemplazó por `contact.studio` y `contact.location`. El «Yanahuara» que queda
> en `tallerActual.distrito` es real y **está confirmado**: el Parque El Maestro
> está en Umacollo, distrito de Yanahuara.

- **Instagram real:** `@maylenaguedoflores`
  (`https://www.instagram.com/maylenaguedoflores/`), en `contact` y en el
  JSON-LD (`sameAs`). Las miniaturas del pie son fotos reales de
  `/public/fotos` en sus arcos, bajo el título «Fotos de clase» y con un enlace
  «Más en Instagram»: nada que se haga pasar por un post.

**Online y presencial son la misma práctica en dos lugares, no dos servicios.**
- `/clases` tiene una sección corta numerada, «Dos lugares, la misma práctica»:
  `01 En el estudio` (Kusi Nuna, grupal) y `02 Desde tu casa` (en vivo por Google
  Meet, horario a elección). Los textos viven en `modalidades` (`lib/content.ts`).
- La modalidad se lee en la **etiqueta pequeña de cada tarifa**
  («PRESENCIAL · VÁLIDO DOS MESES», «ONLINE POR MEET · HORARIO A TU ELECCIÓN»),
  no en una tabla aparte. Cada `rate` declara su `modalidad`.
- Pago: «Se paga por Yape; te paso los datos por WhatsApp» (`pago`). El CTA
  sigue siendo WhatsApp; para online hay mensaje prellenado (`mensajeOnline`).

## 6e. Temporada navideña

**Excepción acotada al MASTER.** Mientras `promoNavidad` esté `activo` y
vigente, el sitio se permite lo que el resto del año no: el token `gold`, nieve,
pinos y bandas en verde. Todo se enciende y se apaga con el mismo interruptor
(`temporadaNavidenaActiva()` en `lib/promo.ts`, que es la vigencia de la
promo). Sigue sin haber banda de oferta, emojis ni rojo.

**Vencimiento en servidor:** `app/layout.tsx` exporta `revalidate = 60` y Next
usa el más bajo entre layout y página, así que **todas** las rutas se regeneran
como mucho cada minuto — la temporada toca el pie, el menú y la nieve, que
viven en el layout. Pasada `hasta` (hora de Lima) todo vuelve solo. Como todo
ISR, la primera visita tras el vencimiento puede recibir la copia anterior
mientras se regenera; la nieve además comprueba `hasta` en el cliente.

- **Nieve** (`components/snow.tsx`, cargado por `SnowLoader` con `import()`
  dinámico: el chunk sólo se pide cuando va a nevar). Overlay `fixed`,
  `pointer-events-none`, `aria-hidden`. Copos de una línea (seis brazos con
  rama en V) en `sand-veil` sobre un filete `gold` tenue, para que se lean en
  el papel claro. **24 en escritorio, 12 en móvil.** Caen ~5–6s con
  `transform` (translateY + deriva + giro) y `opacity`, y el overlay se
  desmonta a los 7s. **Una vez por sesión** (`sessionStorage`, en try/catch: si
  falla, se da por vista). Con `prefers-reduced-motion`, nunca.
- **Estrella** en el extremo de la guirnalda (`SnowStar`):
  `<button aria-label="Hacer nevar">` de 44px; vuelve a nevar como mucho una vez
  cada 8s y gira con un brillo `gold`. Con `reduced-motion` el botón no existe
  (no puede nevar) y queda una estrella quieta y decorativa.
- **Pinos** (`Pines`, `components/motifs.tsx`): dos siluetas de una línea, el
  mismo idioma que la orquídea (trazo que escala, `pathLength`, `data-draw`),
  como marca de agua en una esquina del hero de Inicio, de `#tarifas` y del pie.
  Cada una de esas secciones lleva `isolate`. Opacidades **medidas** con
  `a11y`: `leaf` al **18%** sobre papel (al 20% la frase del hero a 768px quedaba
  en 4.46:1) y `leaf-light` al **16%** sobre bark (al 40% el texto claro del pie
  bajaba a 2.9:1). En el pie, en móvil van arriba a la derecha, junto al logo.
- **Copos de fondo** (`BackgroundFlakes`): el papel de la temporada. Una capa
  `fixed`, `-z-10`, `pointer-events-none`, `aria-hidden` con 7 copos de una
  línea (6 brazos con dos pisos de rama en V, trazo que escala, el punto del sol
  al centro), de 96 a 320px, repartidos sin simetría y **nunca detrás del
  titular del hero**; en móvil, 4 y más pequeños. Sólo giran, ≥120s por vuelta
  (`.flake-turn`); con `reduced-motion`, quietos. La nieve que cae es el
  evento; los copos, el papel.
  - **Color: `azure` al 10%.** Se probó contra `leaf` al 12% en captura: en
    verde los copos se fundían con el halo verde del hero y con los pinos (que
    también son `leaf`) y se leían como una maraña; en azul se separan como
    «papel frío» de la estructura verde y dicen invierno. Es además el menos
    saturado de los dos.
  - Se ven a través del hero y de las secciones `sand`, que ya **no pintan
    fondo propio** (el papel es el del `<body>`, mismo color); las bandas
    tintadas los tapan, como un encarte. Sobre bark (el pie) van copos locales
    (`BarkFlakes`) en `sand-muted` al 15%.
  - **Excepción al «nada de bucles >5s»:** el giro es tan lento (≈2–3°/s) que
    no se percibe como movimiento, es puramente decorativo y se detiene con
    `reduced-motion`.
- **Guirnalda y estrella, más presentes:** puntos de 8px que respiran entre
  0.9 y 0.3 de opacidad; estrella de 28px con relleno `gold` al 40%.
- **Eyebrow del hero de Inicio:** «Temporada navideña · Arequipa y online».
- **Bandas:** la banda `sand-deep` de Inicio («Qué practicamos») y la de Clases
  («Cómo practicar») pasan a `leaf-veil`. Por eso «Dos lugares» va sobre papel
  con un filete arriba: dos bandas verdes seguidas se fundirían.

- **Datos:** `promoNavidad` en `lib/content.ts` — `activo`, `hasta` (ISO con
  zona `-05:00`), `etiqueta`, `precios` (por `id` de tarifa; las demás no
  cambian) y `textoPromo`.
- **Vencimiento en servidor:** `promoNavidadActiva()` (`lib/promo.ts`) compara
  con el instante de `hasta`. `/` y `/clases` exportan `revalidate = 60`, así
  que Next la vuelve a evaluar después del build y, pasada la fecha (hora de
  Lima), todo vuelve solo a precios normales. Como todo ISR, la primera visita
  tras el vencimiento puede recibir la copia anterior mientras se regenera.
- **Tachado** (`components/price.tsx`): `<del>` precio viejo + `<ins>` nuevo,
  con `sr-only` para que se lea «Antes S/ 220, ahora S/ 180». Un trazo fino,
  ligeramente irregular, en `orchid-deep`, que se dibuja (`data-draw="stretch"`).
  Precios en la display con `lining-nums`.
- **Etiqueta:** una sola `Eyebrow` en orquídea sobre la lista —
  «Navidad · hasta el 6 de enero» (la fecha sale de `hasta` con `Intl`).
- **Guirnalda** (`Garland`, `components/motifs.tsx`): una línea en `leaf` al
  16% que cuelga en seis caídas sobre `#tarifas`, con un punto de luz en cada
  una que alterna `gold` y orquídea y respira tres veces. La estrella cierra
  el extremo derecho. La sección lleva `isolate`.
- **Aviso en Inicio:** la misma pastilla de una línea que el del taller, pero
  en verde de hoja (chip `leaf-deep`), para no duplicar el azul. Si conviven,
  el de temporada va primero y el del taller debajo (`mt-3`). Enlaza a
  `/clases#tarifas`.
- **Otra temporada:** copiar el objeto, cambiar `etiqueta`, `hasta` y `precios`.
  Para apagarla antes de tiempo, `activo: false`.

## 7. Antipatrones

- Sombras difusas y tarjetas flotantes → aquí ordena el filete.
- Cursiva de Cormorant en párrafos largos.
- Los tres colores saturados a la vez: la orquídea es **acento** (una vez por
  sección) y el azul es la **voz secundaria** (una banda por página). El verde
  hace la estructura; los otros dos puntúan.
- Motivos florales gruesos o stock: la orquídea y la mandala son línea fina, de
  fondo, en el idioma del arco. Nunca ilustración protagonista.
- Emojis como iconos → SVG en línea (`components/icons.tsx`).
- Promos de temporada como banda, con emojis o con rojo (§6e). La nieve, los
  pinos y `gold` existen sólo dentro de la Temporada navideña y se apagan con
  ella; fuera de §6e no se reutilizan.
- `gold` como color de texto, o cualquier bucle de animación que dure más de
  5s sin pausa (única excepción: el giro imperceptible de los copos de fondo,
  §6e).
- Medir sólo la caja de algo «en el primer pantallazo»: un reveal puede estar
  dentro de pantalla y a opacidad 0 (§5, hero móvil).
- `100vh` en móvil: usar `svh`/`dvh`/`lvh`.
- Quitar el anillo de foco.
- Animar `width`/`height` → sólo `transform`, `opacity`, `clip-path` y
  `stroke-dashoffset` (nunca el grosor del trazo).
