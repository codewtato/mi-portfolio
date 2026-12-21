# Cómo se hizo el portfolio (diciembre 2026)

El proceso completo, de la idea al resultado, para repetirlo en otros proyectos.
Técnicas con código: `docs/guia-web-scroll-3d-degrades.md`. Primera investigación: `docs/investigacion-portafolio.md`.

---

## 1. Cómo se trabajó

- **Todo pasó por el Espacio de Teire «Portafolio».**
  - tato escribía en el chat, muchas veces con captura.
  - Claude escuchaba el chat sin cortar (`wait_for_changes` en bucle) y respondía con capturas, una por cambio.
- **Ciclo corto en cada pedido.**
  1. Contestar en el chat qué se va a hacer.
  2. Hacerlo.
  3. Probarlo con Chrome headless.
  4. Commit.
  5. Mandar la captura y abrir Chrome para que tato lo vea.
- **Reglas:**
  - Nada se publica (main y Vercel) sin que tato lo pida en ese momento.
  - Todo va en la rama `escenas-scroll`.
  - Commits en español.
- **Cuando hay dudas de diseño, se hacen bocetos para comparar** (A, B y C) y tato elige o mezcla.

## 2. Línea de tiempo

| Paso | Qué se hizo | Por qué |
|---|---|---|
| 1 | Investigación de gonzalopino.pages.dev, scroll-craft y el sitio viejo | Era la referencia de «páginas que reaccionan al scroll» |
| 2 | Boceto y primera versión: escenas pegadas con `--p` | Mismo método que Gonzalo, sin librerías |
| 3 | Fondo oscuro con resplandores | A tato no le gusta el fondo claro con grilla de puntos |
| 4 | Sin barra de scroll y sin «creador de Teire» | Demasiado protagonismo |
| 5 | 3D: esfera de puntos WebGL, tarjetas inclinables, anillo de videos | Pedido de sumar 3D |
| 6 | Escena «En video» con videos del canal | Que lo conozcan mejor: muestra código y la cara |
| 7 | Inicio limpio: nombre, rol y «Disponible» | «Demasiada info en el inicio» |
| 8 | Teire al día: el Espacio con agentes, 1.300+ descargas, 50+ herramientas MCP | La info vieja hablaba de 700 descargas y no del Espacio |
| 9 | «En video» solo con programación | Pedido de tato |
| 10 | Recorrido en filas numeradas | No le gustaban los círculos con línea vertical |
| 11 | Bocetos B («La lona») y C («Brasa») | Para no quedarse con una sola idea |
| 12 | **Mezcla A + C** | Le gustaron la estructura del A (la isla, la escena de Teire) y los colores del C |
| 13 | Fichas con mini pantallas, ficha sin caja | La caja vacía con ícono chico no convencía |
| 14 | Arreglos de cortes: letras, fondos entre secciones, stack en celu, nombre del pie | Todo lo que parezca error, se arregla |

## 3. Cómo está armada la página

- **Archivos:**
  - `source/page.html` es la fuente (HTML, CSS y JS en un solo archivo).
  - `python build.py` arma `index.html`: título, meta, og y rutas de `/media`.
  - `npm run build` (Vite) arma `dist/`, que es lo que sirve Vercel.
- **Desarrollo:** `npx vite --port 5179 --strictPort`, en http://localhost:5179.
- **Escenas, en orden:**
  1. Inicio: nombre, rol, esfera 3D y sol.
  2. Qué hago: la frase que se prende.
  3. Teire: maqueta del Espacio, celu, video de la isla y números.
  4. Cómo está hecha: riel con 6 fichas.
  5. Proyectos: tarjetas que se apilan.
  6. En video: anillo 3D.
  7. Stack: la palabra que se parte.
  8. Recorrido.
  9. «¿Hablamos?»
  10. Contacto: formulario y WhatsApp.
- **La isla de arriba:** en cada escena muestra dónde estás y un detalle (por ejemplo «Teire · 1.300+ descargas», «En video · 3 / 8»). Es el toque propio de la página.
- **Vista simple:** el botón «Aa» o `?vista=simple` muestra lo mismo sin animaciones. También se activa sola con `prefers-reduced-motion`.
- **Idiomas:** español e inglés, con el objeto `T` y los atributos `data-t` (texto) y `data-t-aria` (aria-label).
  - `data-t` cambia el `textContent`.
  - Para mezclar estilos dentro de una frase se parte en spans (por ejemplo `role_a` + `<i class="s">Full-Stack</i>` + `role_b`).

## 4. Diseño final («A + C»)

- **Paleta Brasa:**
  - Fondo negro cálido `#0B0A09`, texto crema `#F3EDE4`.
  - Acento brasa `#FF7A45`, con texto oscuro encima.
  - Ámbar `#FFB547`.
  - Coral, lila y el verde de Teire, solo de acento.
- **Letras:**
  - Familjen Grotesk para todo.
  - Instrument Serif en cursiva para los acentos.
  - IBM Plex Mono para los rótulos.
- **Detalles:**
  - Inicio: el sol de degradé que gira detrás de la esfera, con dos órbitas.
  - «¿Hablamos?» y el nombre del pie en degradé.
  - El stack en «papel» `#EFE8DC`, la única escena clara.

## 5. Lo que tato pidió o corrigió (para acertar de entrada la próxima)

- Poca info en el inicio: nombre, rol y disponible.
- No mostrarse como «creador de Teire»: es su proyecto destacado, no su título.
- Datos siempre actualizados: leer el repo y la web del proyecto antes de escribir números.
- Nada que parezca un error:
  - letras cortadas;
  - fondos que terminan en línea recta entre secciones;
  - cosas que se pisan en celu;
  - recortes «artísticos» que se leen como fallas.
- Las tarjetas no deben quedar vacías: cada una tiene que mostrar algo (mini pantallas).
- Probar siempre en celu: ahí aparecen los choques.
- Dejar todo lo investigado y aprendido en el Espacio de Teire, para otros proyectos.

## 6. Cómo se probó

- **El panel de navegador de la app no sirve si está oculto,** porque no dibuja. Se usó Chrome headless por CDP:
  - `prueba3d.mjs`: escenas a 1440×900 y 390×844, con registro de errores de consola.
  - `capturar.mjs`: capturas por fracción del scroll, para los bocetos.
- **Collages:** un HTML con las capturas en grilla y `chrome --headless=new --screenshot`.
- **Antes de cada commit:**
  - sin errores de consola;
  - `npm run build` OK;
  - revisar la captura de compu y de celu.

## 7. Pendiente

- Imagen para redes (`og.png`): todavía muestra el diseño viejo.
- Una foto de tato con buena luz y grabaciones cortas de Teire en uso: es lo que más subiría el nivel.
- Publicar: hacer merge de `escenas-scroll` a `main` solo cuando tato lo pida (Vercel publica `main` solo).
