// Arma index.html (español) y en/index.html (inglés) desde source/pagina.html y source/en.json.
// Corré `npm run armar` después de tocar los textos. Si falta traducir algo, avisa y no escribe nada.
import fs from 'node:fs';

const SITIO = 'https://matiasdagostino.me';
const plantilla = fs.readFileSync('source/pagina.html', 'utf8');
const en = JSON.parse(fs.readFileSync('source/en.json', 'utf8'));
// Nombres propios y tecnologías: se escriben igual en los dos idiomas.
const IGUALES = new Set("Backend,Frontend,Gasista D'Agostino,Viringo's Bar,GitHub,Food Store,BACK,END,FRONT,Java,Spring Boot,Python,FastAPI,Node.js,MySQL,MongoDB,R,TypeScript,JavaScript,React,Tailwind,Vite,HTML,CSS,Linux,Git,Bash,Jira,Trello,Scrum,UTN,Teire,codewtato@gmail.com,WhatsApp,LinkedIn,Email,MATÍAS".split(','));
const usadas = new Set(), faltan = new Set();

const traducir = (texto) => {
    const limpio = texto.trim();
    if (!/\p{L}/u.test(limpio) || limpio.includes('{{') || IGUALES.has(limpio) || /^https?:/.test(limpio)) return texto;
    if (!(limpio in en)) { faltan.add(limpio); return texto; }
    usadas.add(limpio);
    return texto.replace(limpio, () => en[limpio]);
};
const ATRIBUTOS = /\b(aria-label|alt|title|data-e)="([^"]*)"/g;
const META = /(<meta (?:name="description"|property="og:(?:title|description)") content=")([^"]*)/g;
const alIngles = (html) => html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(ATRIBUTOS, (_, a, v) => `${a}="${traducir(v)}"`)
    .replace(META, (_, a, v) => a + traducir(v))
    .replace(/>([^<>]+)</g, (_, v) => `>${traducir(v)}<`);

// En la portada: quien tiene el navegador en otro idioma va al inglés, salvo que ya haya elegido. Los buscadores leen las dos.
const NAVEGADOR = `<script>try{var g=localStorage.getItem('lang');if(!/bot|crawl|spider/i.test(navigator.userAgent)&&(g?g==='en':!/^es/i.test(navigator.language||'es')))location.replace('/en/'+location.search+location.hash)}catch(e){}</script>\n`;
const datos = {
    es: { idioma: 'es', ruta: '/', locale: 'es_AR', otro: 'en', otraRuta: '/en/', otroCorto: 'EN', otroNombre: 'Read in English', idiomaNavegador: NAVEGADOR },
    en: { idioma: 'en', ruta: '/en/', locale: 'en_US', otro: 'es', otraRuta: '/', otroCorto: 'ES', otroNombre: 'Leer en español', idiomaNavegador: '' },
};
const llenar = (html, d) => html.replace(/\{\{(\w+)\}\}/g, (_, k) => k === 'sitio' ? SITIO : d[k]);

const ingles = alIngles(plantilla);
const sobran = Object.keys(en).filter((k) => !usadas.has(k));
if (faltan.size || sobran.length) {
    if (faltan.size) console.error('Falta traducir en source/en.json:\n  ' + [...faltan].join('\n  '));
    if (sobran.length) console.error('Ya no se usan:\n  ' + sobran.join('\n  '));
    process.exit(1);
}
fs.mkdirSync('en', { recursive: true });
fs.writeFileSync('index.html', llenar(plantilla, datos.es));
fs.writeFileSync('en/index.html', llenar(ingles, datos.en));
console.log('Listo: index.html y en/index.html');
