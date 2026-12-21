# Investigación: portafolio con escenas que reaccionan al scroll

Hecha el 20/12/2026. Fuentes: la página de Gonzalo Pino recorrida y medida por dentro, el repo scroll-craft, tu sitio actual (matiasdagostino.me), los bocetos anteriores del espacio Teire y búsquedas sobre tendencias y soporte de navegadores.

## 1. Cómo está hecha la página de Gonzalo Pino

**Lo principal: no usa librerías.** No tiene GSAP, Lenis, Three.js ni Locomotive. Es un sitio estático hecho con Vite, publicado en Cloudflare Pages, con unos 126 KB de JavaScript propio y 83 KB de CSS. Todo el efecto sale de un mismo truco que se repite.

**El truco del scroll:**
- Cada sección es una «pista» muy alta (de 4.000 a 6.000 px, unas 5 a 8 pantallas).
- Adentro hay una «pantalla» de 100svh pegada con `position: sticky`. Mientras bajás por la pista, la pantalla se queda quieta y lo de adentro cambia.
- Un poco de JavaScript (IntersectionObserver + requestAnimationFrame) calcula cuánto avanzaste en cada pista y lo pasa a CSS como variables o clases (`--corte`, `se-abre`, `fija`).
- Los títulos se parten en letras (`<span style="--i:3">`) para que entren en ola, cada una con su demora.
- Usa container queries (`cqw`) para que todo escale con el ancho, y `prefers-reduced-motion` para apagar el movimiento.

**Medidas:** 33.900 px de alto (unas 44 pantallas) en 12 escenas: portada, frase, sobre mí, trabajos, nuevo estilo de edición, «también creo» (web, apps, videos con IA), servicios, tarifas, armá tu paquete, marcas y resultados, cierre.

**Escenas que más sirven como idea:**
| Escena | Qué pasa al bajar |
|---|---|
| Portada | Foto en blanco y negro; «Gonzalo Pino» gigante entra letra por letra desde abajo. |
| Salida de la portada | Un panel negro se abre desde el centro y tapa la foto. |
| Frase | «No vendo solo un video…»: texto grande con palabras en cursiva y en azul. |
| Trabajos | La palabra TRABAJOS gigante; después cada video aparece con su marca enorme al lado. |
| Páginas web / apps | Una ventana del navegador o un celu que se arman solos. |
| Tarifas | La palabra «TARI · FAS» se parte en dos y adentro aparecen los precios. |
| Marcas | Logos que flotan alrededor del título. |
| Cierre | Fondo negro, contacto en lista y el nombre gigante cortado arriba. |

**Otros detalles pro:**
- Menú en una píldora fija arriba: Menú · Aa · Contacto.
- Botón «Aa» que cambia a una **vista fácil**: sin animaciones, con botones grandes y WhatsApp fijo abajo. Se recuerda la elección y se puede compartir con `?vista=facil`.
- Colores: `#EDEDED` claro, `#0B0B0D` casi negro y un solo acento azul `#0052FE`.
- Letras: Archivo (variable), IBM Plex Mono para rótulos e Instrument Serif para las palabras en cursiva.
- Buenas etiquetas para compartir en redes (imagen og 1200×630, descripción).

## 2. El repo scroll-craft

- github.com/nateherkai/scroll-craft · licencia MIT · 6.600 estrellas.
- Es un **skill para Claude Code** (también funciona con Codex) para hacer páginas premium que reaccionan al scroll. Se instala como plugin con `/plugin marketplace add nateherkai/scroll-craft` y `/plugin install nateherk-design`.
- Trae un motor (`scrollcraft.js`) que publica el avance de cada escena como `--sc-p` (0 a 1), y «dispositivos» como scrub (un video que avanza cuadro a cuadro con la rueda), pin (pantalla pegada), riel horizontal, conteo de números y textos que entran por línea.
- Lo más valioso son sus reglas de diseño:
  - Pensar primero **qué siente** la persona en cada escena; si dos escenas seguidas dan lo mismo, sobra una.
  - **Un solo momento estrella** (se lleva el mayor espacio y lo mejor del material). En tu caso: Teire.
  - Un **toque propio** que no tenga ningún otro sitio. En tu caso: la isla de Teire como menú.
  - Máximo dos familias de letra, un solo color de acento y nada de negro puro.
  - Evitar lo que delata a una página hecha con IA: grillas de tarjetas iguales, degradados violeta-azul, contadores «01 / 06» y números inventados.
- Trae una revisión automática que recorre la página con un navegador y avisa si hay scroll que no cambia nada, textos con poco contraste o videos trabados.
- Pide Node 18+, ffmpeg completo y Chrome. Solo se probó en Windows (te sirve).

## 3. Tu sitio actual (matiasdagostino.me)

- Unas 5,5 pantallas de alto, fondo claro con grilla de puntos, acento violeta y la letra Familjen Grotesk.
- Tiene: cargador con contador hasta 100, nombre grande, sobre mí, Teire con video de la isla, 4 números (700+ descargas, 79 versiones en 4 semanas, 4 sistemas, 0 publicidad), 6 cosas que construiste, stack en 3 columnas y contacto con formulario.
- El contenido está muy bien. Lo que le falta para parecerse a Gonzalo es el **recorrido con escenas**: hoy las secciones solo aparecen; no se transforman mientras bajás.
- En el espacio Teire hay un boceto anterior («Editorial minimalista, oscuro»). Este boceto nuevo es más ambicioso porque suma el movimiento.

## 4. Tendencias y técnica (2026)

- **Animaciones por scroll con CSS puro** (`animation-timeline: scroll()` y `view()`): Firefox 159 las activó el 27/10/2026 y ya funcionan en Chrome, Edge, Safari 26 y Firefox. Sirven para lo simple (la línea del recorrido, palabras que se prenden). Para lo complejo conviene el mismo método de Gonzalo, con variables de avance.
- Lo que más premian Awwwards y las guías de 2026: tipografía gigante que se mueve con el scroll, transiciones entre secciones y 3D solo donde vale la pena.
- Lo que repiten los mejores portafolios: dicen quién sos en una línea, muestran 3 o 4 proyectos, cuentan el recorrido, tienen un solo botón de contacto claro y cargan rápido.

## 5. Las librerías de tu nota: cuáles sirven

| Librería | ¿Sirve? | Para qué |
|---|---|---|
| Transitions.dev (skill gratis) | Sí | Que Claude aplique bien las transiciones entre estados. |
| Libraries.dev (MIT) | Quizás | «border-beam» para el botón de contacto. Pide React. |
| Arc UI / beUI (MIT) | Quizás | Si el sitio se hace en React; no hacen falta para esto. |
| Evil Charts (MIT) | No por ahora | No hay gráficos en el boceto. |
| Kobra | Cuidado | El paquete gratis es solo para uso personal. Un portafolio para conseguir trabajo puede no entrar. |
| HorizonX | No | Es pago y no hace falta. |

**Conclusión:** la página de Gonzalo demuestra que no hacen falta librerías. Conviene hacerla igual que él (HTML, CSS y un poco de JS propio) con scroll-craft como guía y revisión. Así queda liviana y no depende de nadie.

## 6. ¿Qué tan pro puede quedar?

Puede quedar al mismo nivel que la de Gonzalo. La técnica no es el límite: lo que más pesa es el **material real**. Con una foto tuya con buena luz y grabaciones cortas de Teire en uso, el momento estrella queda al nivel de un sitio premiado. Sin eso, sigue quedando muy bien, pero se apoya solo en tipografía y en la app dibujada en HTML.
