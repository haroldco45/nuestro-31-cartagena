/* Cartagena te cuenta — Vibras Positivas HM */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const st = { get(k, d) { try { const v = localStorage.getItem('ctc_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ctc_' + k, JSON.stringify(v)); } catch (e) {} } };
let LANG = st.get('lang', 'es'), VIEW = 'rutas', cur = null, cola = [], abierta = null, pos = null, watch = null, sola = false, vel = st.get('vel', 1), hablo = {};
const vistos = new Set(st.get('vistos', []));
const L = o => o[LANG];
const X = (es, en) => LANG === 'es' ? es : en;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = id => PARADAS.find(p => p.id === id);
const img = f => MEDIOS.fotos[f];
const bg = f => `style="background-image:url('${img(f).replace(/'/g, '%27')}')"`;
const dur = id => MEDIOS[LANG][id].d;
const mm = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const src = (id, l = LANG) => `audio/${l}/${id}.mp3`;
const au = $('#au');
const hoyISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const diaTxt = iso => { const t = new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z')); return t[0].toUpperCase() + t.slice(1); };
const de = r => PARADAS.filter(p => p.r === r);
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3800); }

/* ---------- Vistas ---------- */
const HERO = [99544091, 84690067, 99947677, 100184283, 55672383, 63453897];
function arco(p) { return `<button class="arco ${cur === p.id && !au.paused ? 'son' : ''}" data-id="${p.id}" onclick="abrir('${p.id}')"><span class="ph" ${bg(p.f[0])}>${vistos.has(p.id) ? `<span class="visto">${X('Visitado', 'Visited')}</span>` : `<span class="dur">${mm(dur(p.id))}</span>`}</span><b>${L(p.t)}</b><small>${L(p.s)}</small></button>`; }
function bloqueHoy() {
  const h = hoyISO(), r = RUTAS.find(x => x.fecha === h);
  if (r) return `<div class="hoy"><div class="w"><h2>${X('Hoy', 'Today')}: ${L(r.t)}</h2><p>${L(r.d)}</p><div class="row"><button class="btn" onclick="tocarRuta('${r.id}')">${X('Escuchar la ruta de hoy', 'Play today\'s route')}</button></div></div></div>`;
  const n = Math.round((Date.parse('2026-12-30') - Date.parse(h)) / 864e5);
  if (n > 0) return `<div class="hoy"><div class="w"><h2>${n === 1 ? X('Mañana llegamos a Cartagena', 'Tomorrow we reach Cartagena') : X(`Faltan ${n} días para Cartagena`, `${n} days to Cartagena`)}</h2><p>${X('Vayan descargando la guía con el wifi de la casa. Después habla sola, aunque no haya señal.', 'Download the guide on your home wifi. After that it talks even with no signal.')}</p><div class="row"><button class="btn" onclick="descargar()">${X('Descargar la guía', 'Download the guide')}</button></div></div></div>`;
  return `<div class="hoy"><div class="w"><h2>${X('La guía sigue aquí', 'The guide is still here')}</h2><p>${X('Escuchen de nuevo las historias del viaje cuando quieran.', 'Listen to the trip\'s stories again any time.')}</p></div></div>`;
}
const V = {
  rutas: () => `<div class="hero"><div id="sl">${HERO.map((f, i) => `<div class="slide ${i ? '' : 'on'}" ${bg(f)}></div>`).join('')}</div>
    <div class="lang" role="group" aria-label="Idioma / Language"><button class="${LANG === 'es' ? 'on' : ''}" onclick="idioma('es')">ES</button><button class="${LANG === 'en' ? 'on' : ''}" onclick="idioma('en')">EN</button></div>
    <div class="w"><h1>${X('Cartagena te cuenta', 'Cartagena tells you')}</h1><p>${X('26 historias narradas para escuchar parados en el sitio donde pasaron.', '26 narrated stories to hear right where they happened.')}</p><button class="btn sol" onclick="abrir('bienvenida',1)">${X('Empezar a escuchar', 'Start listening')}</button></div></div>
    ${bloqueHoy()}
    ${RUTAS.map((r, i) => `<section class="ruta"><div class="w">${r.fecha ? `<div class="dia">${diaTxt(r.fecha)}</div>` : ''}<h2>${L(r.t)}</h2><p class="d">${L(r.d)}</p><button class="btn line" onclick="tocarRuta('${r.id}')">${X('Escuchar toda', 'Play all')} (${Math.round(de(r.id).reduce((a, p) => a + dur(p.id), 0) / 60)} min)</button></div><div class="arcada" style="margin-top:18px">${de(r.id).map(arco).join('')}</div></section>${i === 0 ? cercaHTML() : ''}`).join('')}
    <section class="bloque" id="off"><div class="w"><h2>${X('Úsenla sin internet', 'Use it offline')}</h2><p>${X(`Guarda en este celular todas las narraciones y las fotos (unos ${MEDIOS.mb[LANG]} MB). El mapa sí necesita señal.`, `Saves every narration and photo on this phone (about ${MEDIOS.mb[LANG]} MB). The map still needs signal.`)}</p><button class="btn" id="bdes" onclick="descargar()">${X('Descargar la guía', 'Download the guide')}</button><div class="barra" id="bar" hidden><i></i></div></div></section>
    <footer><div class="w"><b>Desarrollada por Vibras Positivas HM — Derechos de Autor Reservados</b><p style="margin-top:8px">${X('Voz generada por computador (Kokoro, licencia Apache 2.0). Historia contrastada con Fortificaciones de Cartagena, Banco de la República, El Universal, Radio Nacional y Wikipedia. Las leyendas se cuentan como leyendas. Mapa: OpenStreetMap.', 'Computer-generated voice (Kokoro, Apache 2.0). History checked against Fortificaciones de Cartagena, Banco de la República, El Universal, Radio Nacional and Wikipedia. Legends are told as legends. Map: OpenStreetMap.')}</p><p style="margin-top:8px"><a href="../">${X('Ver el plan del paseo y la noche del 31', 'See the trip plan and New Year\'s Eve')}</a></p>
    <details><summary>${X('Créditos de las fotos', 'Photo credits')}</summary><ul>${Object.entries(FOTOS).map(([k, f]) => `<li><a href="https://commons.wikimedia.org/?curid=${k}" target="_blank" rel="noopener">${esc(f[0].replace(/\.jpe?g$/i, ''))}</a>, ${esc(f[2])}, ${esc(f[3])}, Wikimedia Commons</li>`).join('')}</ul></details></div></footer>`,
  mapa: () => `<div class="pag"><div class="w"><h1>${X('Mapa', 'Map')}</h1><p>${X('Toquen una foto para escuchar ese lugar.', 'Tap a photo to hear that place.')}</p></div><div id="map"></div></div>`,
  reto: () => { const js = st.get('jug', []), yo = st.get('yo', js[0] && js[0].n), r = st.get('resp', {})[yo] || {};
    return `<div class="pag"><div class="w"><h1>${X('El reto', 'The challenge')}</h1><p>${X('Una pregunta por historia. El que más puso atención, gana. Anoten a los jugadores y vayan pasando el celular.', 'One question per story. Whoever listened best wins. Add the players and pass the phone around.')}</p>
    <form class="addj" onsubmit="return masJug(this)"><input name="n" maxlength="18" placeholder="${X('Nombre del jugador', 'Player\'s name')}" aria-label="${X('Nombre del jugador', 'Player\'s name')}"><button class="btn">${X('Agregar', 'Add')}</button></form>
    <div class="chips">${js.map((j, i) => `<button class="chip ${j.n === yo ? 'on' : ''}" onclick="turno(${i})">${esc(j.n)}: ${puntos(j.n)}</button>`).join('')}</div>
    ${yo ? PARADAS.map(p => pregunta(p, r[p.id])).join('') : `<p class="nota">${X('Agreguen el primer jugador para empezar.', 'Add the first player to start.')}</p>`}</div></div>`; }
};
function render(v = VIEW) {
  VIEW = v; document.documentElement.lang = LANG; $('#main').innerHTML = V[v]();
  $('#tabs').innerHTML = [['rutas', X('Rutas', 'Routes')], ['mapa', X('Mapa', 'Map')], ['reto', X('Reto', 'Quiz')]].map(([k, t]) => `<button class="${k === v ? 'on' : ''}" ${k === v ? 'aria-current="page"' : ''} onclick="render('${k}');scrollTo(0,0)">${t}</button>`).join('');
  if (v === 'mapa') mapa(); if (v === 'rutas') { pintaCerca(); if (st.get('bajada_' + LANG)) listo(); }
  mini();
}
function idioma(l) { if (l === LANG) return; LANG = l; st.set('lang', l); au.pause(); au.removeAttribute('src'); cur = null; cola = []; render(); }
setInterval(() => { const s = $$('#sl .slide'); if (!s.length || document.hidden) return; const i = s.findIndex(x => x.classList.contains('on')); s[i].classList.remove('on'); s[(i + 1) % s.length].classList.add('on'); }, 6500);

/* ---------- Reproductor ---------- */
function tocar(id, desde = 0) {
  if (MEDIOS[LANG][id].x) return toast('The English voice for this story is on its way. You can read it meanwhile.');
  cur = id; au.src = src(id); au.playbackRate = vel; if (desde) au.addEventListener('loadedmetadata', () => { au.currentTime = desde; }, { once: true });
  au.play().catch(e => { if (e.name === 'NotAllowedError') toast(X('Toquen el botón amarillo para escuchar', 'Tap the yellow button to listen')); });
  const p = P(id);
  if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: L(p.t), artist: 'Cartagena te cuenta', album: 'Vibras Positivas HM', artwork: [{ src: img(p.f[0]) }] }); }
  mini();
}
function tocarRuta(r) { const ids = de(r).map(p => p.id); cola = ids.slice(1); abrir(ids[0]); tocar(ids[0]); }
function pausa() { if (!cur || !au.src) return tocar(abierta || 'bienvenida'); au.paused ? au.play().catch(() => {}) : au.pause(); }
function salto(s) { if (cur) au.currentTime = Math.max(0, Math.min((au.duration || 1) - .2, au.currentTime + s)); }
function siguiente() { const i = PARADAS.findIndex(p => p.id === (abierta || cur)); const n = cola.length ? cola.shift() : PARADAS[(i + 1) % PARADAS.length].id; if (abierta) abrir(n); tocar(n); }
function velocidad() { vel = vel === 1 ? 1.25 : vel === 1.25 ? .85 : 1; au.playbackRate = vel; st.set('vel', vel); const b = $('#vel'); if (b) b.textContent = vel + 'x'; }
if ('mediaSession' in navigator) { const m = navigator.mediaSession, h = (a, f) => { try { m.setActionHandler(a, f); } catch (e) {} }; h('play', () => au.play()); h('pause', () => au.pause()); h('nexttrack', siguiente); h('seekbackward', () => salto(-10)); h('seekforward', () => salto(10)); }
au.addEventListener('timeupdate', () => {
  const d = au.duration || (cur && dur(cur)) || 1, k = au.currentTime / d * 100; const pr = $('.mini .pr'); if (pr) pr.style.width = k + '%';
  if (abierta && abierta === cur) { const r = $('#rng'); if (r && !r._m) r.value = k; const a = $('#ta'); if (a) { a.textContent = mm(au.currentTime); $('#tb').textContent = mm(d); }
    const ms = MEDIOS[LANG][cur].m; let i = ms.length - 1; while (i > 0 && au.currentTime < ms[i] - .1) i--; const ps = $$('.par'); if (ps[i] && !ps[i].classList.contains('on')) { ps.forEach((x, j) => x.classList.toggle('on', j === i)); const y = ps[i].getBoundingClientRect(); if (i && !$('#sheet')._t) $('#sheet').scrollBy({ top: y.top - innerHeight * .35, behavior: 'smooth' }); } }
});
['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, estado));
au.addEventListener('error', () => { if (au.getAttribute('src')) toast(X('No se pudo cargar el audio. Revisen la señal o descarguen la guía.', 'Audio could not load. Check your signal or download the guide.')); });
au.addEventListener('ended', () => { if (cola.length) { const n = cola.shift(); if (abierta) abrir(n); setTimeout(() => tocar(n), 900); } });
function estado() { const s = !au.paused && !au.ended; $('#mini').classList.toggle('son', s); const b = $('#pbig'); if (b) { const y = s && abierta === cur; b.classList.toggle('son', y); b.setAttribute('aria-label', y ? X('Pausar', 'Pause') : X('Escuchar', 'Play')); } $$('.arco').forEach(a => a.classList.toggle('son', s && a.dataset.id === cur)); }
function mini() { const m = $('#mini'); if (!cur || abierta) { m.hidden = true; return; } const p = P(cur); m.hidden = false; m.innerHTML = `<span class="im" ${bg(p.f[0])}></span><button class="tt" onclick="abrir('${cur}')"><b>${L(p.t)}</b><small>${L(p.s)}</small></button><button class="pl" onclick="pausa()" aria-label="${X('Escuchar o pausar', 'Play or pause')}"></button><span class="pr"></span>`; estado(); }

/* ---------- Parada ---------- */
let sf; function abrir(id, play) {
  const p = P(id), s = $('#sheet'), nueva = !abierta; abierta = id; s._t = 0;
  s.innerHTML = `<button class="cerrar" onclick="history.back()">${X('Cerrar', 'Close')}</button><div class="foto">${p.f.map((f, i) => `<div class="slide ${i ? '' : 'on'}" ${bg(f)}></div>`).join('')}<div class="tx"><h2>${L(p.t)}</h2><p>${L(p.s)}</p></div></div>
  <div class="texto">${p.n ? `<div class="nota">${L(p.n)}</div>` : ''}${p[LANG].map((t, i) => `<button class="par" onclick="irA(${i})">${esc(t)}</button>`).join('')}
  <div class="row" style="margin-top:18px">${p.c ? `<a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.c}">${X('Cómo llegar', 'Directions')}</a><button class="btn line" id="bvis" onclick="visto('${id}')">${vistos.has(id) ? X('Visitado', 'Visited') : X('Ya lo visitamos', 'Mark as visited')}</button>` : ''}</div>
  <div id="pq">${pregSola(p)}</div></div>
  <div class="ctrl"><div class="in"><input id="rng" type="range" min="0" max="100" step=".1" value="0" aria-label="${X('Avance', 'Progress')}"><div class="t"><span id="ta">0:00</span><span id="tb">${mm(dur(id))}</span></div><div class="bt"><button id="vel" onclick="velocidad()" aria-label="${X('Velocidad', 'Speed')}">${vel}x</button><button onclick="salto(-10)">-10 s</button><button class="pl big" id="pbig" onclick="botonGrande()"></button><button onclick="salto(10)">+10 s</button><button onclick="siguiente()">${X('Otra', 'Next')}</button></div></div></div>`;
  s.scrollTop = 0; s.classList.add('on'); s.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
  if (nueva) history.pushState({ p: 1 }, '');
  const r = $('#rng'); r.oninput = () => { r._m = 1; }; r.onchange = () => { const k = r.value / 100; r._m = 0; if (cur !== id) tocar(id, dur(id) * k); else au.currentTime = (au.duration || dur(id)) * k; };
  clearInterval(sf); sf = setInterval(() => { const a = $$('.foto .slide'); if (a.length < 2) return; const i = a.findIndex(x => x.classList.contains('on')); a[i].classList.remove('on'); a[(i + 1) % a.length].classList.add('on'); }, 9000);
  mini(); estado(); if (play) { cola = []; tocar(id); }
}
function botonGrande() { if (cur === abierta) pausa(); else { cola = []; tocar(abierta); } }
function irA(i) { const t = MEDIOS[LANG][abierta].m[i]; $('#sheet')._t = 0; if (cur === abierta) { au.currentTime = t; au.play().catch(() => {}); } else tocar(abierta, t); }
$('#sheet').addEventListener('touchmove', () => { const s = $('#sheet'); s._t = 1; clearTimeout(s._tt); s._tt = setTimeout(() => { s._t = 0; }, 7000); }, { passive: true });
addEventListener('popstate', () => { if (!abierta) return; abierta = null; clearInterval(sf); const s = $('#sheet'); s.classList.remove('on'); s.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); if (VIEW !== 'mapa') { const y = scrollY; render(); scrollTo(0, y); } else mini(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && abierta) history.back(); });
function visto(id) { vistos.has(id) ? vistos.delete(id) : vistos.add(id); st.set('vistos', [...vistos]); const b = $('#bvis'); if (b) b.textContent = vistos.has(id) ? X('Visitado', 'Visited') : X('Ya lo visitamos', 'Mark as visited'); }

/* ---------- Reto ---------- */
const orden = id => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1]][h % 5]; };
const ops = (p, r, f) => orden(p.id).map(i => `<button class="op ${r === undefined ? '' : i === 0 ? 'ok' : i === r ? 'no' : ''}" ${r === undefined ? `onclick="${f}('${p.id}',${i})"` : 'disabled'}>${esc(p.q[LANG][1][i])}</button>`).join('');
const pregunta = (p, r) => `<div class="preg" id="q-${p.id}"><div class="de">${L(p.t)}</div><h3>${esc(p.q[LANG][0])}</h3>${ops(p, r, 'responde')}</div>`;
const pregSola = (p, r) => `<div class="preg" style="border:0"><div class="de">${X('Pregunta para la familia', 'A question for the family')}</div><h3>${esc(p.q[LANG][0])}</h3>${ops(p, r, 'prueba')}</div>`;
function prueba(id, i) { $('#pq').innerHTML = pregSola(P(id), i); toast(i ? X('Casi. Escuchen otra vez.', 'Close. Listen again.') : X('Correcto', 'Correct')); }
const puntos = n => Object.values(st.get('resp', {})[n] || {}).filter(x => x === 0).length;
function masJug(f) { const n = f.n.value.trim(); if (n) { const j = st.get('jug', []); if (!j.some(x => x.n === n)) j.push({ n }); st.set('jug', j); st.set('yo', n); render(); } return false; }
function turno(i) { st.set('yo', st.get('jug', [])[i].n); render(); }
function responde(id, i) { const yo = st.get('yo'), r = st.get('resp', {}); (r[yo] = r[yo] || {})[id] = i; st.set('resp', r); const y = scrollY; render(); scrollTo(0, y); toast(i ? X('Casi', 'Close') : X('Un punto para ', 'One point for ') + yo); }

/* ---------- Mapa y ubicación ---------- */
let M, yoM; function mapa() {
  M = L_map(); if (pos) ponYo();
}
function L_map() {
  const LF = window.L_leaflet, m = LF.map('map', { zoomControl: false }).setView([10.4236, -75.5475], 15);
  LF.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(m);
  PARADAS.filter(p => p.c).forEach(p => LF.marker(p.c, { title: L(p.t), icon: LF.divIcon({ className: '', iconSize: [34, 42], iconAnchor: [17, 42], html: `<div class="pin ${vistos.has(p.id) ? 'vi' : ''}" ${bg(p.f[0])}></div>` }) }).addTo(m).bindPopup(`<b>${L(p.t)}</b><button class="btn sol" onclick="abrir('${p.id}',1)">${X('Escuchar', 'Listen')}</button>`, { offset: [0, -36] }));
  yoM = null; return m;
}
function ponYo() { const LF = window.L_leaflet; if (!M || VIEW !== 'mapa') return; if (yoM) yoM.setLatLng(pos); else yoM = LF.marker(pos, { icon: LF.divIcon({ className: '', iconSize: [20, 20], html: '<div class="yo"></div>' }) }).addTo(M); }
const dist = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371000; };
const RADIO = { popa: 250, bahia: 900, rosario: 5000, baru: 1500, malecon: 900, boquilla: 900, bocagrande: 700, sanfelipe: 130 };
const cercaHTML = () => `<section class="bloque"><div class="w"><h2>${X('¿Qué tenemos cerca?', 'What is near us?')}</h2><p>${X('Con la ubicación prendida, la guía les dice qué hay alrededor. Si activan la segunda opción, empieza a hablar cuando lleguen a cada sitio, con la app abierta en pantalla.', 'With location on, the guide tells you what is around. Turn on the second option and it starts talking when you reach each place, with the app open on screen.')}</p><button class="btn" onclick="ubicar()">${X('Ver lo más cercano', 'Show the closest')}</button><button class="sw" role="switch" aria-checked="${sola}" onclick="hablarSola(this)"><i></i>${X('Que hable sola al llegar', 'Talk by itself on arrival')}</button><ul class="cerca" id="cerca"></ul></div></section>`;
function ubicar() {
  if (!navigator.geolocation) return toast(X('Este celular no da la ubicación', 'This phone gives no location'));
  if (watch !== null) return pintaCerca(); toast(X('Buscando dónde están...', 'Finding where you are...'));
  watch = navigator.geolocation.watchPosition(g => { pos = [g.coords.latitude, g.coords.longitude]; pintaCerca(); prec = g.coords.accuracy; ponYo(); }, e => { if (e.code === 1) { navigator.geolocation.clearWatch(watch); watch = null; toast(X('Den permiso de ubicación en el navegador para usar esto', 'Allow location in the browser to use this')); } }, { enableHighAccuracy: true, maximumAge: 8000, timeout: 30000 });
}
const orden2 = () => PARADAS.filter(p => p.c).map(p => ({ p, d: dist(pos, p.c) })).sort((a, b) => a.d - b.d);
function pintaCerca() { const u = $('#cerca'); if (!u || !pos) return; const o = orden2(); u.innerHTML = (o[0].d > 60000 ? `<li><p>${X('Todavía están lejos de Cartagena. Allá les muestro lo que tengan al lado.', 'You are still far from Cartagena. Once there I will show what is next to you.')}</p></li>` : o.slice(0, 4).map(({ p, d }) => `<li><button onclick="abrir('${p.id}',1)">${L(p.t)}<span>${d < 1000 ? Math.round(d / 10) * 10 + ' m' : (d / 1000).toFixed(1).replace('.', X(',', '.')) + ' km'}</span></button></li>`).join('')); }
let prec = 999, callada = 0, abriendo = false; au.addEventListener('pause', () => { if (cur) callada = Date.now(); });
setInterval(() => { if (sola && pos && !abriendo && prec < 120 && Date.now() - callada > 15000) llegada(); }, 2500);
let candado; async function hablarSola(b) {
  sola = !sola; b.setAttribute('aria-checked', sola);
  if (sola) { if (!cur) { au.src = src('bienvenida', 'es'); au.muted = true; abriendo = true; au.play().then(() => { if (!cur) au.pause(); }).catch(() => {}).finally(() => { au.muted = false; abriendo = false; }); } ubicar(); try { candado = await navigator.wakeLock.request('screen'); } catch (e) {} toast(X('Listo. Caminen con la app abierta y yo les aviso.', 'Ready. Walk with the app open and I will speak up.')); }
  else if (candado) { candado.release(); candado = null; }
}
document.addEventListener('visibilitychange', async () => { if (sola && !document.hidden) try { candado = await navigator.wakeLock.request('screen'); } catch (e) {} });
function llegada() { if (!au.paused) return; const c = orden2().find(({ p, d }) => d < (RADIO[p.id] || 45) && !hablo[p.id]); if (!c) return; hablo[c.p.id] = 1; vistos.add(c.p.id); st.set('vistos', [...vistos]); cola = []; abrir(c.p.id); tocar(c.p.id); }

/* ---------- Sin internet ---------- */
let bajando = false; async function descargar() {
  if (!('caches' in window)) return toast(X('Este navegador no permite guardar la guía', 'This browser cannot save the guide'));
  if (bajando) return; if (VIEW !== 'rutas') render('rutas'); bajando = true; $('#off').scrollIntoView({ behavior: 'smooth' });
  const l = LANG, A = await caches.open('ctc-audio'), F = await caches.open('ctc-fotos');
  const lista = [...PARADAS.filter(p => !MEDIOS[l][p.id].x).map(p => [A, new URL(src(p.id, l), location.href).href]), ...Object.values(MEDIOS.fotos).map(u => [F, u])]; let n = 0, mal = 0, malA = 0;
  const pinta = () => { const b = $('#bar'); if (b) { b.hidden = false; b.firstChild.style.width = n / lista.length * 100 + '%'; $('#bdes').textContent = X('Descargando', 'Downloading') + ' ' + Math.round(n / lista.length * 100) + ' %'; } }; pinta();
  const trab = async () => { while (lista.length > i) { const [c, u] = lista[i++]; try { if (!await c.match(u)) { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); } } catch (e) { mal++; if (c === A) malA++; } n++; pinta(); } }; let i = 0;
  await Promise.all([trab(), trab(), trab()]); bajando = false; try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  if (malA) { if ($('#bdes')) $('#bdes').textContent = X('Seguir descargando', 'Resume download'); toast(X(`Faltaron ${malA} audios. Toquen otra vez.`, `${malA} audios are missing. Tap again.`)); }
  else { st.set('bajada_' + l, 1); listo(); toast(X('Guía guardada. Ya funciona sin internet.', 'Guide saved. It now works offline.')); }
}
function listo() { const b = $('#bdes'); if (b) b.textContent = X('Guía guardada en este celular', 'Guide saved on this phone'); }
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
