# Guía: páginas con scroll, 3D, animaciones y degradés

Todo lo que se investigó y se probó haciendo el portfolio (diciembre 2026), para reusar en otros proyectos.
Complementa `docs/investigacion-portafolio.md` (Gonzalo Pino, scroll-craft, librerías).

---

## 1. Lo que hoy se usa (2026)

- **Animaciones ligadas al scroll con CSS puro** (`animation-timeline`). Andan en Chrome, Edge, Safari 26 y Firefox (desde fines de octubre de 2026). Corren fuera del hilo principal, así que no traban. Es lo primero a probar antes de sumar JavaScript.
- **Escenas pegadas** (pista alta + pantalla `position: sticky`). Es el método de Gonzalo Pino y de casi todos los sitios premiados.
- **Mallas de degradé** que se mueven lento, con blur y grano encima: reemplazan al degradé violeta-azul plano, que ya delata «hecho con IA».
- **Tipografía gigante** que entra por letras o se prende palabra por palabra, con una serif en cursiva para los acentos.
- **3D solo donde suma**: una pieza estrella (esfera de puntos, constelación, objeto). El resto es CSS 3D liviano (inclinaciones, puertas, anillos).
- **Medios que se expanden**: un video o una imagen que crece de tarjeta a pantalla completa con `clip-path`.
- **Riel horizontal** dentro de una escena pegada, para proyectos o tarjetas.
- Siempre con **vista simple** y `prefers-reduced-motion`: lo mismo, quieto.

---

## 2. Motor de escenas (el del portfolio A)

```html
<section class="esc" data-esc style="--alto:300">   <!-- 300 = 3 pantallas de pista -->
  <div class="pantalla"> … </div>                     <!-- sticky, 100svh -->
</section>
```
```css
.esc{height:calc(var(--alto)*1svh);position:relative}
.pantalla{position:sticky;top:0;height:100svh;overflow:hidden}
.algo{transform:translateY(calc((1 - var(--p))*40px));opacity:var(--p)}
/* tramos: arranca en .3 y termina en .5 */
.otro{--k:clamp(0,calc((var(--p) - .3)/.2),1)}
```
- El JS calcula el avance de cada pista (0 a 1) y lo escribe en `--p`. Prende la clase `.on` en lo que tiene `data-desde` / `data-hasta`.
- Usa `requestAnimationFrame` y un `setTimeout` de 120 ms de respaldo.
- Todo lo que se mueve sale de `--p` con `calc()`. Sirve para escenas con muchos pasos (el kanban de Teire, el anillo de videos).
- **Ojo:** si una tarjeta «viaja» a otra columna, dejá un hueco invisible en el destino. Si no, cae encima de otra tarjeta.

---

## 3. CSS scroll-driven animations (sin JS)

```css
/* toda la página */
.progreso{animation:prog linear both;animation-timeline:scroll(root)}
@keyframes prog{from{transform:scaleX(0)}}

/* cada elemento al entrar en pantalla */
.tarjeta{animation:entra linear both;animation-timeline:view();animation-range:entry 0% cover 40%}

/* una línea de tiempo con nombre para toda una escena pegada */
.escena{height:300vh;view-timeline:--esc block}
.hijo{animation:algo linear both;animation-timeline:--esc;animation-range:contain 20% contain 45%}

/* si el navegador no lo soporta */
@supports not (animation-timeline:scroll()){ .hijo{animation:none} }
```

Recetas que funcionaron:
- **Palabras que se prenden:** se parte el texto en `<span class="w" style="--i:N">`. Cada una tiene `animation-range: contain calc(var(--i)*var(--paso)) contain calc(var(--i)*var(--paso) + 6%)`, con `--paso = 88% / cantidad de palabras`.
- **Video que se abre a pantalla completa:** `clip-path: inset(46% 38% 46% 38% round 24px)` → `inset(0 0 0 0 round 0)`.
- **Riel horizontal:** `@keyframes corre{to{transform:translateX(calc(-100% + 100vw))}}` sobre un riel `width:max-content`, dentro de la pantalla pegada.
- **Tiras de miniaturas que corren al revés:** dos filas, una de `0` a `-30%` y otra de `-30%` a `0`, con `view-timeline` de la sección.
- **Contadores en CSS:**
  ```css
  @property --n{syntax:'<integer>';inherits:false;initial-value:0}
  .cuenta{animation:cuenta linear both;animation-timeline:--esc;counter-reset:n var(--n)}
  .cuenta::before{content:counter(n)}
  @keyframes cuenta{to{--n:var(--fin)}}
  ```
  Con `data-fin` y `content:attr(data-fin)` como respaldo. Que empiecen a contar apenas entra el texto: si arrancan tarde, se ve «0+».
- **Barra que se vuelve píldora al bajar:** `animation-timeline:scroll(root); animation-range:0 400px`.
- **Proyectos que se levantan:** `rotateX(55deg) translateY(80px)` → `none`, con `transform-origin:50% 100%` y `perspective` en el padre.

**Trampa:** un selector como `.stat span` también agarra el `<span>` del contador. Usá `.stat > span`.

---

## 4. Degradés y color

**Malla de degradé que respira** (boceto B): varios `radial-gradient` con centros en variables `@property` animadas, más `filter: blur(70px)`.
```css
@property --x1{syntax:'<percentage>';inherits:false;initial-value:20%}
.malla{background:radial-gradient(38% 34% at var(--x1) var(--y1),#1C8F72,transparent 70%), …;
  filter:blur(70px);animation:deriva 18s ease-in-out infinite alternate}
.cielo{animation:tono linear both;animation-timeline:scroll(root)}   /* cambia de tono al bajar */
@keyframes tono{to{filter:hue-rotate(-55deg) brightness(.8)}}
```

**Sol que gira** (boceto C, usado en el portfolio):
```css
@property --ang{syntax:'<angle>';inherits:false;initial-value:0deg}
.sol{border-radius:50%;background:conic-gradient(from var(--ang),#FF6B4A,#FFB547,#FFE3A3,#8B6CFF,#5FD4A0,#FF6B4A);
  filter:blur(52px);animation:gira 14s linear infinite}
@keyframes gira{to{--ang:360deg}}
```

**Grano** (sin imágenes): un SVG con `feTurbulence` como `background-image`, más `mix-blend-mode:overlay` y opacidad entre .07 y .16.

**Texto en degradé:** `background:linear-gradient(...); -webkit-background-clip:text; background-clip:text; color:transparent`. Sumá `padding-bottom:.08em` para que no corte la «g».

**Borde que gira** (botón): un contenedor con `conic-gradient(from var(--ang), …)` y `padding:3px`, y adentro un span con el fondo de la página.

**Paleta «Brasa»** (la elegida para el portfolio):

| Uso | Color |
|---|---|
| Fondo | `#0B0A09` · `#14110F` · superficie `#1B1815` · borde `#2E2924` |
| Texto | crema `#F3EDE4` · suave `#B3AA9E` · tenue `#7A7268` |
| Acento principal | brasa `#FF7A45` (con texto oscuro `#1A120A`, contraste 7:1) |
| Acento claro | ámbar `#FFB547` |
| Extras | coral `#FF6B4A` · lila `#8B6CFF` · verde Teire `#5FD4A0` |
| Papel (escena clara) | `#EFE8DC` |

**Contraste:** blanco sobre coral da ~3.7:1 y no alcanza para texto chico. Sobre acentos cálidos va texto oscuro.

**Tipografías:** Familjen Grotesk (todo), Instrument Serif en cursiva (acentos: «Full-Stack», «de verdad») e IBM Plex Mono (rótulos).

---

## 5. 3D

| Opción | Peso | Cuándo |
|---|---|---|
| CSS 3D (`perspective`, `rotateX/Y`, `preserve-3d`) | 0 KB | Inclinaciones con el mouse, puertas, tarjetas que se levantan, anillo de videos. |
| WebGL a mano (sin librerías) | ~3 KB | Una pieza estrella: esfera de puntos, partículas. |
| Three.js / R3F | 150 KB+ | Modelos reales, luces, materiales. Solo si el 3D es el producto. |
| Spline | pesado | Prototipar rápido; para producción conviene exportar o rehacer. |

**Esfera de puntos (WebGL):** 2.600 puntos en una esfera de Fibonacci (1.600 en celu). Sigue al mouse y se deforma y apaga con el `--p` del inicio. Se pausa fuera de pantalla con `IntersectionObserver`. Se apaga en la vista simple, con `prefers-reduced-motion` o sin WebGL. El color se mezcla en el shader: `mix(colorA, colorB, altura)`, más un toque de crema según la profundidad.

**Anillo de videos (CSS 3D):** 8 tarjetas con `rotateY(i*45deg) translateZ(r)`, y el anillo gira `rotateY(p*-315deg)` con el scroll. La de frente se resalta. Al tocar una, se abre un `<dialog>` con un iframe de youtube-nocookie que se arma recién al hacer clic y se borra al cerrar.

**Inclinación con el mouse:** variables `--rx` y `--ry` desde `pointermove`, y `transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))`.

**Notas que flotan en 3D** (boceto B): `transform: translate3d(x,y,z) rotate(r)` dentro de un padre con `perspective:1300px`. Al bajar, se vienen encima (`translateZ` +900 px y se apagan).

---

## 6. Ideas de escena por tipo de contenido

- **Inicio:** nombre gigante que entra por letras, rol en una línea y «Disponible». Nada más: el exceso de info molesta.
- **Frase:** una sola idea grande que se prende palabra por palabra, con 3 o 4 palabras en serif cursiva y en color.
- **Producto estrella (Teire):** una maqueta en HTML que se arma sola al bajar (kanban + chat + cursores de agentes), después el video real, después los números.
- **Constelación** (boceto C): el producto al centro y los agentes o personas alrededor, unidos con líneas punteadas que «caminan» (`stroke-dashoffset`).
- **Proyectos:** tarjetas que se apilan y se levantan, o paneles gigantes en riel horizontal con el número calado (`-webkit-text-stroke`).
- **Videos:** anillo 3D o dos tiras que corren al revés.
- **Stack:** la palabra que se parte en dos, o filas de palabras gigantes que se cruzan (las fuertes en relleno y el resto caladas).
- **Recorrido:** filas numeradas (01–04) con línea fina arriba que se pinta. Los círculos con línea vertical no gustaron.
- **Cierre:** «¿Hablamos?» gigante en degradé y el contacto claro.

---

## 7. Pruebas (cómo verificar que anda)

- El panel de navegador de la app **no renderiza si está oculto**: no corren `requestAnimationFrame` ni los eventos de scroll, y las capturas salen viejas. Para probar en serio se usó **Chrome headless por CDP**:
  - script `prueba3d.mjs`: abre la página, scrollea a cada escena y saca PNG a 1440×900 y 390×844 (celu, `mobile:true`). Registra `Runtime.exceptionThrown` y `console.error`.
  - script `capturar.mjs <carpeta> <url> <prefijo> <ancho> <alto> 0,0.1,0.2…`: capturas por fracción del scroll total, para bocetos sueltos.
- **Collages:** un HTML con una grilla de `<img>` y `chrome --headless=new --screenshot --window-size=…`.
- Probar siempre: escritorio, celu, vista simple, inglés, sin errores en consola, `npm run build`.

---

## 8. Material propio que sirve para cualquier proyecto

**Teire hoy** (v0.40, diciembre 2026, según el repo y useteire.app):
- El centro es **el Espacio**: una lona sin bordes donde personas y agentes de IA (Claude Code, Codex, Gemini, Cursor, Antigravity, Grok) trabajan en vivo.
- **50+ herramientas MCP.** Kanban con tomar tarjeta, entregar con prueba y revisión. Chat con roles (Jefe), planes y permisos por Espacio.
- **1.300+ descargas desde octubre**, más de 100 versiones, 4 sistemas, 0 publicidad.
- Stack: Tauri 2, TypeScript, Supabase.

**Canal de YouTube** (@MatiasDagostino-c4y), videos de programación:

| ID | Duración | Tema |
|---|---|---|
| `_TogzDXgydc` | 8:02 | Food Store, entrega final (Programación 4) |
| `q6uBtucuSU8` | 19:54 | Food Store, backend y frontend |
| `1jd7qIaboiU` | 14:18 | Food Store, catálogo y carrito |
| `8cQjU15Impg` | 13:04 | Refactoring con pruebas (Metodología de Sistemas II) |
| `B-gp8vWoR1g` | 7:25 | Programación orientada a objetos |
| `Nve0rOlY0BQ` | 11:19 | Java y JPA |
| `1os7mgmLZAw` | 14:47 | Trabajo final de Programación 2 (en grupo) |
| `BQmNQFKR354` | 12:02 | Algoritmos de búsqueda y ordenamiento |

- Miniaturas: `https://i.ytimg.com/vi/ID/hqdefault.jpg` (viene en 4:3 con barras; recortar centrando) o `mqdefault.jpg` (16:9, 320×180).
- La lista completa sale del feed RSS del canal y de la página de videos.

---

## 9. Bocetos guardados (en `docs/bocetos/`)

- **A** (la página real, `source/page.html`): escenas con `--p`, la isla como menú, el Espacio de Teire y el anillo de videos.
- **B · «La lona»** (`boceto-b-lona.html`): el portfolio como un Espacio de Teire, con malla de degradé, notas en 3D y kanban.
- **C · «Brasa»** (`boceto-c-brasa.html`): sol que gira, frase que se prende, constelación de agentes, video que se abre y riel horizontal.
- **Elegido:** A con la piel de C (paleta brasa, sol, serif en cursiva, «¿Hablamos?»).
- Los `.src.html` llevan marcas `{{ICONO}}` y `{{TH_id}}`. `armar_boceto.py` las reemplaza por el ícono y las miniaturas en data URI, para que cada boceto sea un solo archivo.

---

## 10. Fuentes

- WebKit, guía de scroll-driven animations con CSS: https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- MDN, líneas de tiempo: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations/Timelines
- Chrome, scroll-driven animations: https://developer.chrome.com/docs/css-ui/scroll-driven-animations
- Chrome, scroll-triggered animations (lo que viene): https://developer.chrome.com/blog/scroll-triggered-animations
- Casos reales (redBus y otros): https://developer.chrome.com/blog/css-ui-ecommerce-sda
- Josh Comeau, animation-timeline: https://joshwcomeau.com/animation/scroll-driven-animations
- Smashing Magazine, introducción: https://smashingmagazine.com/2024/12/introduction-css-scroll-driven-animations/
- 6 patrones en producción: https://dev.to/raxxostudios/css-scroll-driven-animations-6-patterns-i-ship-in-2026-4bm6
- Codrops, scroll y tipografía cinética: https://tympanus.net/codrops/tag/scroll
- Codrops, distorsión y grano con shaders: https://tympanus.net/codrops/2024/07/18/how-to-create-distortion-and-grain-effects-on-scroll-with-shaders-in-three-js/
- Awwwards, sitios con scroll: https://www.awwwards.com/websites/scrolling/ · con WebGL: https://www.awwwards.com/websites/webgl/
- Mallas de degradé listas: https://21st.dev/community/components/prayaniwork/mesh-gradient · css-mesh (CSS puro): https://unpkg.com/css-mesh@0.7.1/README.md
- Tendencias de degradés en CSS 2026: https://dev.to/will_indie/css-gradient-trends-in-2026-and-how-developers-actually-use-them-3hec
- Referencia de escenas: https://gonzalopino.pages.dev · skill scroll-craft: https://github.com/nateherkai/scroll-craft
