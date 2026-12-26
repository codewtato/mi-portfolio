# Portfolio de Matías D'Agostino

Sitio estático publicado en https://matiasdagostino.me (español) y https://matiasdagostino.me/en/ (inglés). Vercel lo despliega solo al hacer push a `main`.

## Cómo editar

- **Textos y estructura:** `source/pagina.html`, en español. El inglés de cada texto está en `source/en.json`.
- **Estilos:** `source/estilo.css`. **Movimiento y videos:** `source/pagina.js` (sus textos van con `L('español', 'inglés')`).
- **Imágenes:** `public/media/`. Las capturas de Teire tienen una versión por idioma (`-es` y `-en`).
- `npm run armar` genera `index.html` y `en/index.html`. No se editan a mano. Si falta traducir algo, avisa y no escribe nada.
- `npm run dev` para verlo en la compu; `npm run build` arma `dist/`, que es lo que sirve Vercel.

## Idioma

La portada se abre en español. Si el navegador está en otro idioma, pasa sola a `/en/`. El botón ES · EN guarda la elección.

## Formulario de contacto

El botón "Enviar mensaje" usa FormSubmit y llega a mi email.

`docs/` tiene la investigación y los bocetos de las versiones anteriores.
