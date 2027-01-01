(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, todos = function (q, d) { return [].slice.call((d || document).querySelectorAll(q)); };
  var lim = function (v, a, b) { return v < a ? a : v > b ? b : v; }, tr = function (v, a, b) { return lim((v - a) / (b - a), 0, 1); }, mez = function (a, b, t) { return a + (b - a) * t; };
  var quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, EN = document.documentElement.lang === 'en', L = function (es, en) { return EN ? en : es; }, body = document.body, vw = innerWidth, vh = innerHeight;

  /* el dibujo va copiado (no con <use>) para que las caras se puedan cambiar */
  todos('use').forEach(function (u) { var g = $('cuerpo').cloneNode(true); g.removeAttribute('id'); u.replaceWith(g); });

  /* 1 · palabra que rota y teclado */
  var IC = { apps: '<rect x="5" y="2" width="14" height="20" rx="4" fill="#5FD4A0"/><circle cx="12" cy="18" r="1.4" fill="#0C0C0E"/>', 'páginas': '<rect x="2" y="4" width="20" height="16" rx="4" fill="#7FB2FF"/><path d="M2 9.500h20" stroke="#0C0C0E" stroke-width="2"/>', APIs: '<path d="M8 5l-6 7 6 7M16 5l6 7-6 7" fill="none" stroke="#FFD23F" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>', sistemas: '<rect x="3" y="3" width="18" height="7.500" rx="3" fill="#C79BFF"/><rect x="3" y="13.500" width="18" height="7.500" rx="3" fill="#C79BFF"/>' };
  var NOM = { 'páginas': 'websites', sistemas: 'systems' };
  var rota = $('rota'), ks = Object.keys(IC), ri = 0;
  function rotar() { var a = rota.offsetWidth; rota.style.width = ''; rota.classList.remove('va'); rota.innerHTML = '<svg viewBox="0 0 24 24">' + IC[ks[ri]] + '</svg><span>' + L(ks[ri], NOM[ks[ri]] || ks[ri]) + '</span>'; var b = rota.offsetWidth; if (a && !quieto) { rota.style.width = a + 'px'; void rota.offsetWidth; } rota.style.width = b + 'px'; rota.classList.add('va'); ri = (ri + 1) % ks.length; }
  rotar(); if (!quieto) setInterval(function () { if (!document.hidden && scrollY < vh) rotar(); }, 2300);
  'MATÍAS'.split('').forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.className = 'tk'; b.textContent = l; b.setAttribute('aria-label', L('Tecla ', 'Key ') + l); b.addEventListener('pointerdown', function () { apretar(b); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') apretar(b); }); $('tecl').appendChild(b); });
  var tks = todos('.tk'), tkI = 2, despierto = 0;
  function apretar(b) { tkI = tks.indexOf(b); despierto = performance.now(); setTimeout(function () { b.classList.add('ap'); setTimeout(function () { b.classList.remove('ap'); }, 190); }, 150); salto = 1; }
  document.addEventListener('keydown', function (e) { if (e.target.closest('input,textarea') || scrollY > vh * .6 || e.ctrlKey || e.metaKey) return; var k = e.key.toUpperCase(), c = tks.filter(function (b) { return b.textContent === k || (k === 'I' && b.textContent === 'Í'); }); if (c.length) apretar(c.length > 1 && tks.indexOf(c[0]) === tkI ? c[1] : c[0]); });

  /* títulos que escribe el cursor */
  var tips = todos('.tip'); tips.forEach(function (h) { var t = h.textContent; h.setAttribute('aria-label', t); h.innerHTML = t.split(' ').map(function (p) { return '<span class="pal" aria-hidden="true">' + p.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</span>'; }).join(' '); h._l = todos('.pal>span', h); h._n = quieto ? h._l.length : 0; if (quieto) h._l.forEach(function (s) { s.classList.add('ya'); }); });

  /* 2 · palabras, 3 · día, 5 · celu */
  var pals = todos('#pals b'), txts = todos('#txts>div'), fotos = todos('#vent img'), cielos = todos('.cielo'), todoH = $('todo');
  var VID = [
    ['_TogzDXgydc', L('Food Store, entrega final', 'Food Store, final delivery'), L('Programación 4, trabajo final. 8 minutos.', 'Programming 4, final project. 8 minutes, in Spanish.'), '#F1E9DA'], ['q6uBtucuSU8', L('Food Store, backend y frontend', 'Food Store, backend and frontend'), L('Programación 4. 20 minutos.', 'Programming 4. 20 minutes, in Spanish.'), '#62B6FF'],
    ['1jd7qIaboiU', L('Food Store, catálogo y carrito', 'Food Store, catalog and cart'), L('Programación 4. 14 minutos.', 'Programming 4. 14 minutes, in Spanish.'), '#FFD23F'], ['8cQjU15Impg', L('Refactoring con pruebas', 'Refactoring with tests'), L('Metodología de Sistemas II, trabajo final. 13 minutos.', 'Systems Methodology II, final project. 13 minutes, in Spanish.'), '#6FDDA6'],
    ['B-gp8vWoR1g', L('Programación orientada a objetos', 'Object-oriented programming'), L('Programación 4, parcial. 7 minutos.', 'Programming 4, midterm. 7 minutes, in Spanish.'), '#FF8FC0'], ['Nve0rOlY0BQ', L('Java y JPA', 'Java and JPA'), L('Programación, parcial. 11 minutos.', 'Programming, midterm. 11 minutes, in Spanish.'), '#B79BFF']], NV = VID.length;
  /* el almanaque de los videos: fv dice qué hoja está adelante (con decimales mientras cambia) */
  $('fichas').innerHTML = VID.map(function (v, i) { return '<div class="fi" style="--k:' + v[3] + '"><div class="fo"><img src="/media/v' + (i + 1) + '.webp" width="880" height="660" alt=""><b></b></div><div class="fd"><h3>' + v[1] + '</h3><p>' + v[2] + '</p></div></div>'; }).join('');
  var fic = todos('.fi'), canal = -1, fv = 0, pasoT = 0, vidP = 0, almU = '', INI = .1, FIN = .97;
  function apagar() { var f = document.querySelector('.fi iframe'); if (f) f.remove(); $('vid').classList.remove('anda'); $('vVer').textContent = L('Reproducir', 'Play'); }
  function poner(n) {
    if (n === canal) return; var primera = canal < 0; canal = n; apagar(); fic.forEach(function (c, i) { c.classList.toggle('va', i === n); });
    if (!primera && !quieto) salto = 1;
  }
  function verVideo() { if ($('vid').classList.contains('anda')) { apagar(); return; } var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + VID[canal][0] + '?autoplay=1&rel=0'; f.title = VID[canal][1]; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; fic[canal].querySelector('.fo').appendChild(f); $('vid').classList.add('anda'); $('vVer').textContent = L('Parar', 'Stop'); }
  /* en el celular son una fila: al bajar corre de costado, con una pausa en cada tarjeta. Deslizar con el dedo lleva a la de al lado */
  var fila = $('fichas'), paso = 0, filU = -1, FI = .05, FF = .95, tx0 = 0, ty0 = 0;
  fila.addEventListener('touchstart', function (e) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
  fila.addEventListener('touchend', function (e) { var t = e.changedTouches[0], dx = t.clientX - tx0; if (vw < 821 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - ty0)) irA(lim(canal + (dx < 0 ? 1 : -1), 0, NV - 1)); }, { passive: true });
  function correr(p) {
    var raw = tr(p, FI, FF) * (NV - 1), n = Math.min(NV - 2, Math.floor(raw)), f = tr(raw - n, .2, .8), meta = n + f * f * (3 - 2 * f);
    if (filU < 0) fv = meta; fv += (meta - fv) * (quieto ? 1 : Math.min(1, pasoT * 14)); if (Math.abs(meta - fv) < .002) fv = meta;
    if (!paso) paso = fic[1].offsetLeft - fic[0].offsetLeft; if (fv !== filU) { filU = fv; fila.style.transform = 'translate3d(' + -fv * paso + 'px,0,0)'; }
    poner(Math.round(fv));
  }
  function irA(n) { var e = $('videos'); if (vw < 821) { scrollTo({ top: e.offsetTop + (FI + n / (NV - 1) * (FF - FI)) * (e.offsetHeight - vh), behavior: quieto ? 'auto' : 'smooth' }); return; } scrollTo({ top: e.offsetTop + (INI + (n + .35) / NV * (FIN - INI)) * (e.offsetHeight - vh), behavior: quieto ? 'auto' : 'smooth' }); }
  $('vVer').addEventListener('click', function () { if (vw > 820 && vidP < INI) irA(0); else verVideo(); }); $('vSig').addEventListener('click', function () { irA((canal + 1) % NV); });
  fic.forEach(function (c, i) { c.addEventListener('click', function () { if (i === canal) verVideo(); else irA(i); }); });
  function almanaque(p) {
    if (vw < 821) { vidP = 0; correr(p); return; }
    var suave = function (t) { return t * t * (3 - 2 * t); }, raw = tr(p, INI, FIN) * NV, n = Math.min(NV - 1, Math.floor(raw)), meta = n < NV - 1 ? n + suave(tr(raw - n, .5, 1)) : n, su = suave(tr(p, .018, .085));
    vidP = p; fv += (meta - fv) * (quieto || Math.abs(meta - fv) > 2 ? 1 : Math.min(1, pasoT * 10)); if (Math.abs(meta - fv) < .001) fv = meta;
    var clave = fv + '|' + su + '|' + p.toFixed(3) + '|' + vh; if (clave === almU) return; almU = clave;
    var t = tr(p, .004, .026); $('vH').style.opacity = 1 - t; $('vH').style.transform = 'translateY(' + -t * 14 + 'svh)'; $('alm').style.transform = su < 1 ? 'translateY(' + (1 - su) * 52 + 'svh)' : 'none';
    /* la hoja pasada gira por los anillos: viene hacia adelante, sube y cae atrás. Las que siguen asoman por abajo */
    fic.forEach(function (c, i) { var d = i - fv, at = Math.max(0, d); c.style.visibility = d <= -1 || d > 3.5 ? 'hidden' : 'visible'; c.style.transform = 'translate3d(0,' + Math.min(at, 3) * 6 + 'px,' + -at * 2 + 'px)' + (d < 0 ? ' rotateX(' + -d * 350 + 'deg)' : ''); c.style.setProperty('--so', lim(at * .2, 0, .5)); });
    poner(Math.min(NV - 1, Math.floor(fv + .72)));
  }
  var capas = todos('.capa'), pelds = todos('.peld'), peld = -1;
  var teP = -1; function av(id) { var e = $(id); return lim((scrollY - e.offsetTop) / (e.offsetHeight - vh), 0, 1); }
  function color(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(mez(v, b[i], t)); }).join() + ')'; }
  var LO = [[111, 178, 106], [92, 166, 92], [122, 62, 92], [14, 20, 52]], LO2 = [[78, 150, 84], [62, 138, 72], [84, 36, 72], [8, 12, 36]];
  function escenas() {
    var p = av('palabras'), k = Math.min(5, Math.floor(p * 6.2)); pals.forEach(function (b, i) { b.classList.toggle('va', i === k); b.classList.toggle('fue', i < k); }); $('pre').style.opacity = k > 4 ? 0 : 1; todoH._ok = k > 4;
    if (k < 5 && todoH._n && !quieto) { todoH._n = 0; todoH._l.forEach(function (s) { s.classList.remove('ya'); }); }
    p = av('teire'); if (p !== teP) { teP = p; var e = p < .16 ? 0 : p < .42 ? 1 : p < .7 ? 2 : 3; txts.forEach(function (d, i) { d.classList.toggle('va', i === e); }); fotos.forEach(function (f, i) { f.classList.toggle('va', i <= Math.max(0, e - 1)); });
    var h = mez(8, 23.5, p), s = [tr(p, .3, .42), tr(p, .5, .62), tr(p, .68, .8)]; s.forEach(function (v, i) { cielos[i + 1].style.opacity = v; });
    $('hora').textContent = ('0' + (h | 0)).slice(-2) + ':' + ('0' + ((h % 1) * 6 | 0) * 10).slice(-2);
    var q = s[2] > .5, a = q ? tr(p, .72, 1) * .45 + .1 : p / .74, as = $('astro'); as.style.transform = 'translate(' + mez(-.06, .96, a) * vw + 'px,' + (vh * .62 - Math.sin(lim(a, 0, 1) * Math.PI) * vh * .3) + 'px)'; as.style.background = q ? '#F3F0FF' : color([255, 226, 120], [255, 190, 110], s[1]); as.style.boxShadow = q ? '0 0 90px #aab4ff88' : '0 0 110px #ffe9a8bb'; as.style.opacity = Math.abs(s[2] - .5) * 2;
    $('estr').style.opacity = s[2]; var i = s[2] > 0 ? 2 : s[1] > 0 ? 1 : 0; todos('.loma').forEach(function (l, n) { var L = n ? LO2 : LO; l.style.setProperty('--l', color(L[i], L[i + 1], s[i])); }); $('dia').style.setProperty('--td', p > .55 ? '#FFFDF8' : '#16243A');
    $('vent').style.transform = 'translateY(' + (1 - tr(p, 0, .15)) * (vw < 821 ? 85 : 34) + 'svh)'; } /* solo si cambió: escribir la hora en cada cuadro obligaba a rehacer toda la página */
    almanaque(av('videos')); $('stk').classList.toggle('abre', capas[0].querySelector('.corte').getBoundingClientRect().top < vh * .8);
    p = av('stack'); var c = Math.min(2, Math.floor(p * 3)); capas.forEach(function (e, i) { e.classList.toggle('va', i === c); });
    p = av('recorrido'); var g = Math.min(3, Math.floor(p * 4.4)); if (g !== peld) { if (peld >= 0) salto = 1; peld = g; pelds.forEach(function (e, i) { e.classList.toggle('va', i <= g); }); $('escal').style.setProperty('--v', g); }
  }

  /* el cursor: siempre va al último lugar que entró en pantalla */
  var cur = $('cur'), curG = $('curG'), paradas = todos('.tk:nth-child(3),#hora,.tip:not(.solo),.pos,.pre,#fr,.corte,.peld,.txts'), P = { x: vw * .5, y: vh * .8, h: 84, vx: 0, vy: 0 }, ancla = {}, ojos = todos('.ojos'), ojoU = 1, salto = 0, ratX = 0, ratY = 0, ultT = 0;
  addEventListener('pointermove', function (e) { ratX = e.clientX; ratY = e.clientY; }, { passive: true });
  function destino() {
    var r, m = null, falta = null;
    paradas.forEach(function (e) { r = e.getBoundingClientRect(); if (e.id === 'todo' && !e._ok) return; if (e.id === 'vH' && vidP > .012) return; if (e.id === 'fr') { if (vidP > 0 && r.bottom > 40) m = e; return; } if (e.classList.contains('pre') && todoH._ok) return; if (e.id === 'hora' || e.classList.contains('txts')) return; if (e.className === 'corte' && !e.closest('.va')) return; if (e.className.indexOf('peld') === 0 && e !== pelds[peld]) return; if (r.top < vh * (e.classList.contains('bote') ? .93 : .8) && r.bottom > 40) { if (e._l && e._n < e._l.length && !falta) falta = e; m = e; } });
    if (falta) m = falta; /* primero termina el título que está escribiendo */
    var t = $('teire').getBoundingClientRect(); if (t.top < vh * .4 && t.bottom > vh * .6) { r = $('vent').getBoundingClientRect(); if (vw < 821) { var ir = document.querySelector('.ir').getBoundingClientRect(); return { x: ir.right - 26, y: ir.top + 3, h: 58, e: $('teire') }; } /* en el celular se para en el botón: arriba taparía el texto */ return { x: r.right - vw * .09, y: r.top + 6, h: 84, e: $('teire') }; }
    if (!m || m.classList.contains('tk')) { r = tks[tkI].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .16, h: vw < 821 ? 62 : Math.min(104, r.height * .4), e: $('inicio') }; }
    r = m.getBoundingClientRect();
    if (m.classList.contains('tip')) { var l = m._l[Math.max(0, m._n - 1)].getBoundingClientRect(), f = parseFloat(getComputedStyle(m).fontSize) * .86, x = (m._n ? l.right : l.left) + f * .42; if (x > vw - f * .36) x = vw - f * .36; return { x: x, y: l.top + l.height * .93, h: f, e: m, tip: 1 }; }
    if (m.classList.contains('pre')) return { x: r.right + 34, y: r.bottom, h: 62, e: m };
    if (m.id === 'fr') { /* parado arriba del almanaque; cuando se va, salta al borde de la sección que sube */
      var b = $('stack').getBoundingClientRect().top, alto = vw < 821 || vh < 700 ? 56 : 74; if (b < vh * .9) return { x: vw / 2, y: b + 3, h: alto, e: $('stack') };
      return { x: r.left + r.width / 2, y: r.top + 3, h: alto, e: m };
    }
    if (m.className === 'corte') { var u = parseFloat(getComputedStyle(m).fontSize) * .8; return { x: r.left + r.width / 2, y: r.top + r.height * .97, h: u, e: m }; }
    if (m.className.indexOf('peld') === 0) return { x: r.left + r.width / 2, y: r.top + 2, h: vw < 821 ? 66 : 96, e: m };
    if (m.id === 'arriba') { var g = $('pieN').getBoundingClientRect(); return { x: g.left + g.width * .74, y: g.top + g.height * .2, h: Math.min(130, vw * .13), e: m }; }
    return { x: r.left + r.width / 2, y: r.top + r.height * .42, h: Math.min(110, r.width * .5), e: m };
  }
  var est = $('estado'), secs = todos('section'), raf = false;
  function cuadro(now) {
    if (document.hidden) { raf = false; return; }
    var dt = lim((now - ultT) / 1000 || .016, .001, .3), pasos = Math.ceil(dt / .016), pt = dt / pasos; ultT = now; pasoT = dt; escenas();
    var d = destino(), h = d.e;
    /* si el lugar donde está parado se mueve con la página, va pegado: si no, queda atrasado y pisa el texto */
    var an = d.tip ? h.getBoundingClientRect() : pelds.indexOf(h) >= 0 ? $('escal').getBoundingClientRect() : { left: d.x, top: d.y };
    var don = h.id === 'inicio' ? tks[tkI] : h; if (ancla.e === don) { P.x += an.left - ancla.x; P.y += an.top - ancla.y; } ancla = { e: don, x: an.left, y: an.top };
    if (d.tip && h._n < h._l.length) { h._t = (h._t || 0) + dt; var cerca = Math.hypot(P.x - d.x, P.y - d.y) < Math.max(260, vw * .3); while (cerca && h._t > .034 && h._n < h._l.length) { h._l[h._n++].classList.add('ya'); h._t -= .034; } h._t = Math.min(h._t, .3); }
    tips.forEach(function (t) { if (t.classList.contains('solo') && t._n < t._l.length && t.getBoundingClientRect().top < vh * .86) { t._t = (t._t || 0) + dt; while (t._t > .034 && t._n < t._l.length) { t._l[t._n++].classList.add('ya'); t._t -= .034; } } if (t !== h && t._n < t._l.length && t.getBoundingClientRect().bottom < vh * .3 && t.id !== 'todo') { t._n = t._l.length; t._l.forEach(function (s) { s.classList.add('ya'); }); } });
    var w = d.tip ? 190 : 95, a = d.tip ? 26 : 16; for (; pasos > 0; pasos--) { P.vx += ((d.x - P.x) * w - P.vx * a) * pt; P.vy += ((d.y - P.y) * w - P.vy * a) * pt; P.x += P.vx * pt; P.y += P.vy * pt; P.h += (d.h - P.h) * Math.min(1, pt * 9); }
    if (quieto) { P.x = d.x; P.y = d.y; P.h = d.h; P.vx = P.vy = 0; }
    salto = Math.max(0, salto - dt * 2.9); var br = Math.sin(salto * Math.PI) * 74, v = Math.hypot(P.vx, P.vy), es = lim(v / 5200, 0, .2), in_ = lim(P.vx / 130, -24, 24), k = P.h / 84;
    /* por fuera se mueve de a píxeles enteros; el tamaño y el giro van en el dibujo vectorial: si no, el navegador estira una imagen y el ojo se pixela */
    var cx = P.x - 30, cy = P.y - 84 - br, ix = Math.round(cx), iy = Math.round(cy); cur.style.transform = 'translate(' + ix + 'px,' + iy + 'px)';
    curG.setAttribute('transform', 'translate(' + (cx - ix + 30) + ' ' + (cy - iy + 84) + ') rotate(' + in_ + ') scale(' + k * (1 - es) + ' ' + k * (1 + es + Math.sin(now / 520) * .014) + ') translate(-30 -84)');
    var dx = v > 160 ? P.vx : ratX - P.x, dy = v > 160 ? P.vy : ratY - P.y + P.h * .6, m = Math.hypot(dx, dy) || 1; cur.style.setProperty('--px', dx / m * 3 + 'px'); cur.style.setProperty('--py', dy / m * 4 + 'px');
    /* el parpadeo se escribe en el dibujo: como animación de CSS, el ojo se dibujaba aparte del cuerpo y salía pixelado */
    var pe = now % 4200 / 252, ce = pe < 1 && !quieto ? 1 - Math.sin(pe * Math.PI) * .92 : 1; if (ce !== ojoU) { ojoU = ce; ojos.forEach(function (o) { o.setAttribute('transform', 'translate(0 ' + 32 * (1 - ce) + ') scale(1 ' + ce + ')'); }); }
    var s = secs[0]; secs.forEach(function (e) { if (e.offsetTop <= scrollY + vh * .5) s = e; });
    var du = s.id === 'inicio' && !despierto && !ratX && scrollY < 30, tx = du ? L('Durmiendo', 'Asleep') : d.tip && h._n < h._l.length ? L('Escribiendo', 'Typing') : s.id === 'inicio' ? L('Despierto', 'Awake') : s.dataset.e; cur.classList.toggle('duerme', du); if (est.textContent !== tx) est.textContent = tx;
    requestAnimationFrame(cuadro);
  }
  function andar() { if (!raf && !document.hidden) { raf = true; ultT = performance.now(); requestAnimationFrame(cuadro); } }
  document.addEventListener('visibilitychange', andar);
  function medir() { vw = innerWidth; vh = innerHeight; paso = 0; teP = filU = -1; almU = ''; if (vw > 820) $('fichas').style.transform = ''; var n = $('pieN'); n.style.cssText = 'width:max-content;font-size:100px'; var w = n.offsetWidth; n.style.cssText = ''; n.style.setProperty('--pie', (vw * .93) / w * 100 + 'px'); rota.style.width = ''; }
  addEventListener('resize', medir); medir(); if (document.fonts) document.fonts.ready.then(medir);

  /* enlaces y contacto */
  $('idi').addEventListener('click', function () { try { localStorage.setItem('lang', this.hreflang); } catch (e) { } });
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); scrollTo({ top: document.querySelector(a.hash).offsetTop, behavior: quieto ? 'auto' : 'smooth' }); });
  $('mail').addEventListener('click', function () { var b = this; navigator.clipboard.writeText('codewtato@gmail.com').then(function () { b.textContent = L('Copiado', 'Copied'); setTimeout(function () { b.textContent = 'codewtato@gmail.com'; }, 1500); }, function () { location.href = 'mailto:codewtato@gmail.com'; }); });
  var form = $('form'); form.addEventListener('submit', function (e) {
    e.preventDefault(); var m = null; todos('[required]', form).forEach(function (f) { var ok = f.value.trim() && f.checkValidity(); f.setAttribute('aria-invalid', !ok); if (!ok && !m) m = f; }); if (m) { $('est').textContent = L('Completá nombre, email y mensaje.', 'Fill in your name, email and message.'); m.focus(); return; }
    $('env').disabled = true; $('est').textContent = L('Enviando…', 'Sending…');
    fetch('https://formsubmit.co/ajax/codewtato@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: form.nombre.value.trim(), email: form.email.value.trim(), message: form.mensaje.value.trim(), _subject: 'Portfolio', _honey: form._honey.value, _captcha: 'false' }) }).then(function (r) { return r.json().then(function (d) { return r.ok && String(d.success) === 'true'; }); }).catch(function () { return false; }).then(function (ok) { $('env').disabled = false; if (ok) form.reset(); $('est').textContent = ok ? L('Mensaje enviado. Te respondo a la brevedad.', 'Message sent. I’ll get back to you soon.') : L('No se pudo enviar. Probá por WhatsApp.', 'It could not be sent. Try WhatsApp.'); });
  });
  andar();
})();
