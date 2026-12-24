/* =========================================================
   Nuestro Fin de Año en Cartagena — Vibras Positivas HM
   App familiar del paseo a Cartagena: 29 de diciembre de 2026 al 2 de enero de 2027.
   Bilingüe (ES/EN). Sin emojis ni íconos: fotos reales de Wikipedia / Wikimedia Commons.
   ========================================================= */
'use strict';

/* ---------- Utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('fam31_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('fam31_' + k, JSON.stringify(v)); } catch (e) {} }
};
let LANG = store.get('lang', (navigator.language || 'es').slice(0, 2) === 'en' ? 'en' : 'es');
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[LANG] ?? o.es ?? ''));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 0) => new Intl.NumberFormat(LANG === 'es' ? 'es-CO' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const cop = n => (n < 0 ? '-$' : '$') + fmt(Math.abs(Math.round(n)));
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return r.json(); }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400); }
const gmaps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const dir = (lat, lon) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
const ZONE = 'America/Bogota';
const PALETTE = ['#0E7C86', '#F2B705', '#E8566C', '#2D7FF9', '#F28C28', '#2FB59A', '#8E5CD9'];
const num = (b, i) => `<b style="color:var(--red);font-family:'Barlow Condensed';font-size:1.3rem;margin-right:8px">${String(i + 1).padStart(2, '0')}</b>${b}`;
const linkBtn = (href, txt, cls = '') => `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${txt}</a>`;
const GUIA = 'https://cartagena-para-latinos.netlify.app/';

/* ---------- Fechas del paseo (hora Colombia) ---------- */
const START = new Date('2026-12-29T00:00:00-05:00');
const END = new Date('2027-01-02T23:59:59-05:00');
const NYE = new Date('2027-01-01T00:00:00-05:00');

/* ---------- Textos de interfaz ---------- */
const T = {
  appName: { es: 'Nuestro Fin de Año', en: 'Our New Year' },
  tagline: { es: 'Cartagena en familia · 29 dic – 2 ene', en: 'Cartagena with family · 29 Dec – 2 Jan' },
  nHome: { es: 'Inicio', en: 'Home' }, nPlan: { es: 'Plan', en: 'Plan' }, nNye: { es: 'El 31', en: 'NYE' }, nList: { es: 'Lista', en: 'List' },
  footNote: {
    es: 'Planes y precios de referencia: confirma cada uno antes de pagar. Para papeles, transporte, salud y emergencias usa la guía Cartagena para Latinos. Mapa en Google Maps. Fotos: Wikipedia / Wikimedia Commons. Clima: Open-Meteo.',
    en: 'Plans and prices are for reference: confirm each before paying. For transport, health and emergencies use the Cartagena for Latinos guide. Maps on Google Maps. Photos: Wikipedia / Wikimedia Commons. Weather: Open-Meteo.'
  },
  updated: { es: 'Información verificada', en: 'Information checked' },
  installT: { es: 'Instala la app en tu celular para tener el plan a la mano en el paseo.', en: 'Install the app on your phone to keep the plan handy on the trip.' },
  install: { es: 'Instalar', en: 'Install' },
  tapClose: { es: '(Toca para cerrar)', en: '(Tap to close)' },
  back: { es: '‹ Volver al inicio', en: '‹ Back to home' }
};
const VERIFIED = '26 oct 2026';

/* ---------- Fotos reales ---------- */
const PH = {
  reloj: ['', 'Torre del Reloj Cartagena'],
  murallas: ['Walls of Cartagena', 'murallas de Cartagena'],
  getsemani: ['Getsemaní', 'Getsemani Cartagena street'],
  rosario: ['Rosario Islands', 'Islas del Rosario Colombia'],
  playablanca: ['', 'Playa Blanca Baru Colombia', 'Baru Colombia beach'],
  lancha: ['', 'lancha Cartagena islas boat', 'boat Rosario Islands'],
  sanfelipe: ['Castillo San Felipe de Barajas', 'Castillo San Felipe de Barajas'],
  bocagrande: ['Bocagrande', 'Bocagrande Cartagena skyline'],
  boquilla: ['', 'La Boquilla Cartagena beach'],
  malecon: ['', 'Gran Malecon del Mar Cartagena', 'Crespo Cartagena skyline', 'Marbella Cartagena', 'Cartagena skyline beach'],
  fireworks: ['', 'fireworks Cartagena Colombia', 'fuegos artificiales Cartagena', 'New Year fireworks'],
  santaclara: ['', 'Sofitel Santa Clara Cartagena', 'Convento de Santa Clara Cartagena'],
  dulces: ['', 'Portal de los Dulces Cartagena', 'dulces tipicos Cartagena'],
  coches: ['', 'Plaza de los Coches Cartagena'],
  sunset: ['', 'Cartagena sunset walls'],
  pescado: ['', 'pescado frito arroz con coco patacon', 'fried fish Colombia coconut rice'],
  canoa: ['', 'La Boquilla manglares canoa', 'mangroves Cartagena canoe'],
  uvas: ['', 'twelve grapes New Year', 'uvas de la suerte'],
  familia: ['', 'family beach Colombia', 'Cartagena beach people'],
  navidad: ['', 'Cartagena Navidad luces', 'Cartagena Christmas lights'],
  cartagena: ['Cartagena, Colombia', 'Cartagena Colombia aerial']
};
const PHOTO_CACHE = store.get('photos', {});
function fbColor(key) { let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; }
const photo = key => `data-ph="${key}" style="--fb:${fbColor(key)}"`;
async function wikiBatch(titles) {
  const out = {};
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=900&titles=' + encodeURIComponent(titles.join('|'));
  try {
    const j = await getJSON(url); const back = {};
    (j.query.normalized || []).forEach(n => back[n.to] = n.from);
    (j.query.redirects || []).forEach(r => back[r.to] = back[r.from] || r.from);
    (j.query.pages || []).forEach(p => { if (p.thumbnail) out[back[p.title] || p.title] = p.thumbnail.source; });
  } catch (e) {}
  return out;
}
async function commonsSearch(q) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&generator=search&gsrnamespace=6&gsrlimit=4&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap') + '&prop=imageinfo&iiprop=url&iiurlwidth=900';
  try {
    const j = await getJSON(url);
    const pages = (j.query && j.query.pages || []).sort((a, b) => (a.index || 0) - (b.index || 0));
    for (const p of pages) { const ii = p.imageinfo && p.imageinfo[0]; if (ii && (ii.thumburl || ii.url)) return ii.thumburl || ii.url; }
  } catch (e) {}
  return null;
}
let photosLoading = null;
async function loadPhotos() {
  if (photosLoading) return photosLoading;
  photosLoading = (async () => {
    const need = Object.keys(PH).filter(k => !PHOTO_CACHE[k]);
    const titles = need.map(k => PH[k][0]).filter(Boolean);
    if (titles.length) { const got = await wikiBatch(titles); need.forEach(k => { if (PH[k][0] && got[PH[k][0]]) PHOTO_CACHE[k] = got[PH[k][0]]; }); }
    const rest = Object.keys(PH).filter(k => !PHOTO_CACHE[k]);
    const firsts = rest.filter(k => PH[k].length <= 2), multi = rest.filter(k => PH[k].length > 2);
    await Promise.all(firsts.map(async k => { const u = await commonsSearch(PH[k][1]); if (u) PHOTO_CACHE[k] = u; }));
    for (const k of multi) for (const q of PH[k].slice(1)) { const u = await commonsSearch(q); if (u && !Object.values(PHOTO_CACHE).includes(u)) { PHOTO_CACHE[k] = u; break; } }
    store.set('photos', PHOTO_CACHE);
  })();
  return photosLoading;
}
function paintPhotos(root = document) {
  $$('[data-ph]', root).forEach(el => {
    const u = PHOTO_CACHE[el.dataset.ph];
    if (u && !el._painted) { const img = new Image(); img.onload = () => { el.style.backgroundImage = `url("${u}")`; el._painted = true; }; img.src = u; }
  });
  heroSetup();
}

/* ---------- El plan día por día ---------- */
// Cada parada: [hora, título, detalle, foto, gratis?, lat, lon]
const DAYS = [
  { date: '2026-12-29', t: { es: 'Martes 29: llegada y la ciudad vieja', en: 'Tuesday 29: arrival and the old city' }, ph: 'reloj', stops: [
    [{ es: 'Mañana', en: 'Morning' }, { es: 'Llegada y acomodo en el Airbnb', en: 'Arrive and settle into the Airbnb' }, { es: 'Repartir cuartos, conectar el wifi y guardar la dirección en esta app.', en: 'Hand out rooms, connect the wifi and save the address in this app.' }, 'bocagrande', true],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Mercado para la semana', en: 'Groceries for the week' }, { es: 'Agua, desayunos y lo del 31. Comprar en grupo sale más barato que comer afuera todos los días.', en: 'Water, breakfasts and New Year\'s Eve supplies. Buying as a group beats eating out every day.' }, 'familia', false],
    [{ es: '4:30 p. m.', en: '4:30 pm' }, { es: 'Caminata por la Ciudad Amurallada', en: 'Walk the Walled City' }, { es: 'Entrar por la Torre del Reloj, Plaza de los Coches, Plaza de Santo Domingo y los balcones con flores.', en: 'In through the Clock Tower, Plaza de los Coches, Santo Domingo Square and the flower balconies.' }, 'coches', true, 10.4226, -75.5493],
    [{ es: '5:40 p. m.', en: '5:40 pm' }, { es: 'Atardecer sobre la muralla', en: 'Sunset on the city wall' }, { es: 'Subir a la muralla frente al mar para la foto familiar con el sol cayendo.', en: 'Climb the sea wall for the family photo as the sun goes down.' }, 'sunset', true, 10.4268, -75.5508],
    [{ es: 'Noche', en: 'Evening' }, { es: 'Getsemaní y su plaza', en: 'Getsemaní and its square' }, { es: 'Plaza de la Trinidad con música, comida callejera y las luces de diciembre.', en: 'Trinidad Square with music, street food and the December lights.' }, 'getsemani', true, 10.4206, -75.5460]
  ] },
  { date: '2026-12-30', t: { es: 'Miércoles 30: día de islas', en: 'Wednesday 30: island day' }, ph: 'rosario', stops: [
    [{ es: '7:30 a. m.', en: '7:30 am' }, { es: 'Muelle de La Bodeguita', en: 'La Bodeguita pier' }, { es: 'Llegar temprano con el plan ya pagado. Además del plan se paga la tasa portuaria.', en: 'Arrive early with the trip already paid. The port tax is paid on top.' }, 'lancha', false, 10.4214, -75.5484],
    [{ es: 'Mañana', en: 'Morning' }, { es: 'Islas del Rosario', en: 'Rosario Islands' }, { es: 'Agua cristalina y corales. Los que saben nadar, careteo; los niños, siempre con chaleco.', en: 'Crystal water and coral. Swimmers can snorkel; kids always in life jackets.' }, 'rosario', false, 10.1735, -75.7600],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Playa Blanca y almuerzo', en: 'Playa Blanca and lunch' }, { es: 'Pescado frito con arroz con coco. Preguntar el precio de todo antes de sentarse.', en: 'Fried fish with coconut rice. Ask every price before sitting down.' }, 'playablanca', false, 10.2290, -75.6070],
    [{ es: 'Noche', en: 'Evening' }, { es: 'Descanso en casa', en: 'Rest at home' }, { es: 'El sol del mar cansa. Comida sencilla y a dormir temprano: mañana es el 31.', en: 'Sea sun wears you out. Simple dinner and early night: tomorrow is New Year\'s Eve.' }, 'bocagrande', true]
  ] },
  { date: '2026-12-31', t: { es: 'Jueves 31: el gran día', en: 'Thursday 31: the big day' }, ph: 'fireworks', stops: [
    [{ es: '6:30 a. m.', en: '6:30 am' }, { es: 'Gran Malecón del Mar', en: 'Gran Malecón del Mar' }, { es: 'El nuevo malecón, gratis: caminar, montar bici y la foto del último amanecer del año antes de que pegue el sol.', en: 'The new promenade, free: walk, cycle and catch the last sunrise of the year before the heat.' }, 'malecon', true, 10.4560, -75.5040],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Almuerzo en casa y siesta', en: 'Lunch at home and a nap' }, { es: 'Guardar energías para la noche larga.', en: 'Save energy for the long night.' }, 'familia', true],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Alistarse y los agüeros', en: 'Get ready and the good-luck rituals' }, { es: 'Las 12 uvas, la ropa amarilla, la maleta para viajar en 2027 y las lentejas en el bolsillo.', en: 'The 12 grapes, yellow clothes, the suitcase for 2027 travel and lentils in your pocket.' }, 'uvas', true],
    [{ es: '8:00 p. m.', en: '8:00 pm' }, { es: 'La fiesta del 31', en: 'The New Year\'s Eve party' }, { es: 'Cena y orquesta en vivo en un hotel. Mira la sección "El 31" para escoger entre todos.', en: 'Dinner and live band at a hotel. See the "NYE" section to choose together.' }, 'santaclara', false],
    [{ es: '12:00 a. m.', en: 'Midnight' }, { es: 'Abrazo y fuegos artificiales', en: 'Hugs and fireworks' }, { es: 'El cielo de Cartagena se ilumina sobre la bahía. Abrazo de familia completa.', en: 'The sky over the bay lights up. Whole-family hug.' }, 'fireworks', true]
  ] },
  { date: '2027-01-01', t: { es: 'Viernes 1: descanso y playa', en: 'Friday 1: rest and beach' }, ph: 'boquilla', stops: [
    [{ es: 'Mañana', en: 'Morning' }, { es: 'Dormir hasta tarde', en: 'Sleep in' }, { es: 'Es festivo: muchos negocios abren tarde o no abren.', en: 'It\'s a holiday: many places open late or stay closed.' }, 'familia', true],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Almuerzo en La Boquilla', en: 'Lunch in La Boquilla' }, { es: 'Pueblo de pescadores con playa amplia y pescado frito frente al mar.', en: 'Fishing village with a wide beach and fried fish by the sea.' }, 'pescado', false, 10.4703, -75.4985],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Canoa por los manglares', en: 'Canoe through the mangroves' }, { es: 'Paseo tranquilo en canoa con guías del pueblo. Acordar precio por grupo.', en: 'Calm canoe ride with local guides. Agree a group price.' }, 'canoa', false, 10.4703, -75.4985],
    [{ es: 'Noche', en: 'Evening' }, { es: 'Despedida en casa', en: 'Farewell dinner at home' }, { es: 'Comida de la familia y fotos del viaje.', en: 'Family dinner and trip photos.' }, 'navidad', true]
  ] },
  { date: '2027-01-02', t: { es: 'Sábado 2: último paseo y regreso', en: 'Saturday 2: last outing and home' }, ph: 'sanfelipe', stops: [
    [{ es: '8:00 a. m.', en: '8:00 am' }, { es: 'Castillo San Felipe de Barajas', en: 'San Felipe de Barajas Castle' }, { es: 'La fortaleza más grande que construyó España en América, con túneles. Temprano, antes del calor.', en: 'The largest fortress Spain built in the Americas, with tunnels. Early, before the heat.' }, 'sanfelipe', false, 10.4227, -75.5396],
    [{ es: '10:30 a. m.', en: '10:30 am' }, { es: 'Dulces para llevar', en: 'Sweets to take home' }, { es: 'Portal de los Dulces junto a la Torre del Reloj: cocadas, alegrías y caballitos.', en: 'Portal de los Dulces by the Clock Tower: cocadas, alegrías and caballitos.' }, 'dulces', false, 10.4229, -75.5490],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Entregar el Airbnb y regreso', en: 'Check out and head home' }, { es: 'Revisar cuartos, cargadores y documentos. Buen viaje de regreso.', en: 'Check rooms, chargers and documents. Safe trip home.' }, 'cartagena', true]
  ] }
];

/* ---------- Opciones para la noche del 31 ---------- */
const NYE_OPTIONS = [
  { id: 'sofitel', ph: 'santaclara', n: 'Sofitel Legend Santa Clara', where: { es: 'Centro histórico', en: 'Historic centre' }, ok: true,
    d: { es: 'Cena buffet de 8:00 a 11:30 p. m. con música en vivo, fuegos artificiales y fiesta en la Capilla de 12:00 a 3:00 a. m. Traje formal.', en: 'Buffet dinner 8:00–11:30 pm with live music, fireworks and a party in the Chapel from midnight to 3:00 am. Formal dress.' },
    adult: 2100000, child: 800000, priceNote: { es: 'Zona Colonial $2.100.000 adulto · Zona Piscina $2.400.000 · niños de 6 a 12: $800.000', en: 'Colonial Area COP 2.1M adult · Pool Area COP 2.4M · kids 6–12: COP 800k' },
    wa: '573205424176', web: 'https://www.sofitellegendsantaclara.com/offers/new-years-eve-cartagena/' },
  { id: 'americas', ph: 'bocagrande', n: 'Hotel Las Américas', where: { es: 'Zona norte', en: 'North zone' }, ok: false,
    d: { es: 'Su fiesta de Año Nuevo es tradición en Cartagena, con orquestas en vivo y fuegos. El cartel y los precios de 2026 todavía no están publicados: pregúntalos.', en: 'Its New Year party is a Cartagena tradition, with live bands and fireworks. The 2026 line-up and prices aren\'t published yet: ask.' },
    adult: 0, child: 0, priceNote: { es: 'Precio 2026 por confirmar', en: '2026 price to be confirmed' }, q: 'Hotel Las Américas Cartagena' },
  { id: 'hilton', ph: 'bocagrande', n: 'Hilton Cartagena', where: { es: 'El Laguito', en: 'El Laguito' }, ok: false,
    d: { es: 'Celebra Navidad y fin de año con cena y fiesta frente al mar. Pide el programa de 2026.', en: 'Holds Christmas and New Year dinners and a party by the sea. Ask for the 2026 programme.' },
    adult: 0, child: 0, priceNote: { es: 'Precio 2026 por confirmar', en: '2026 price to be confirmed' }, q: 'Hilton Cartagena' },
  { id: 'estelar', ph: 'bocagrande', n: 'Estelar Cartagena de Indias', where: { es: 'Bocagrande', en: 'Bocagrande' }, ok: false,
    d: { es: 'Organiza fiesta de fin de año. Pide el programa de 2026 y si hay precio de grupo.', en: 'Throws a New Year party. Ask for the 2026 programme and any group rate.' },
    adult: 0, child: 0, priceNote: { es: 'Precio 2026 por confirmar', en: '2026 price to be confirmed' }, q: 'Estelar Cartagena de Indias Hotel' },
  { id: 'casa', ph: 'fireworks', n: { es: 'En casa con la familia', en: 'At home with family' }, where: { es: 'El Airbnb', en: 'The Airbnb' }, ok: true,
    d: { es: 'Cena hecha entre todos, música propia y salir a ver los fuegos sobre la bahía o desde la playa de Bocagrande. El plan más económico.', en: 'Dinner made together, our own music and out to watch fireworks over the bay or from Bocagrande beach. The cheapest plan.' },
    adult: 0, child: 0, priceNote: { es: 'Solo el mercado de la cena', en: 'Just the dinner groceries' } }
];

const PACK = [
  { es: 'Documento de identidad de cada uno (y registro civil de los niños)', en: 'Everyone\'s ID (and the kids\' birth certificates)' },
  { es: 'Ropa fresca, vestido de baño y chanclas', en: 'Light clothes, swimsuit and flip-flops' },
  { es: 'Pinta para la noche del 31 (y algo amarillo)', en: 'Outfit for New Year\'s Eve (and something yellow)' },
  { es: 'Bloqueador, gafas, gorra y repelente', en: 'Sunscreen, sunglasses, cap and repellent' },
  { es: 'Medicamentos de cada uno y botiquín básico', en: 'Personal medicines and a basic first-aid kit' },
  { es: 'Cargadores y una extensión para el Airbnb', en: 'Chargers and an extension lead for the Airbnb' },
  { es: 'Efectivo en billetes pequeños para playas y propinas', en: 'Cash in small notes for beaches and tips' },
  { es: 'Bolsa plástica para celulares en la lancha', en: 'Plastic bag for phones on the boat' },
  { es: 'Toalla de playa por persona', en: 'One beach towel each' },
  { es: '12 uvas por persona para la medianoche', en: '12 grapes each for midnight' },
  { es: 'Maleta vacía para dar la vuelta a la cuadra a las 12', en: 'Empty suitcase to walk round the block at midnight' }
];

const TIPS = [
  { es: 'Fin de año es temporada alta: reservar la lancha a las islas y la fiesta del 31 con semanas de anticipación.', en: 'New Year is high season: book the island boat and the NYE party weeks ahead.' },
  { es: 'Con unas 20 personas, pedir siempre precio de grupo: lanchas, restaurantes, canoas y fiestas.', en: 'With about 20 people, always ask for a group price: boats, restaurants, canoes and parties.' },
  { es: 'Nombrar un tesorero y anotar los gastos comunes en la calculadora de la app.', en: 'Name a treasurer and log shared costs in the app calculator.' },
  { es: 'Los niños, siempre con un adulto asignado en playa y en la lancha.', en: 'Kids always with an assigned adult on the beach and boat.' },
  { es: 'La pólvora en la calle quema: verla de lejos y cuidar a los niños.', en: 'Street fireworks burn: watch from a distance and mind the kids.' },
  { es: 'De noche, moverse por aplicación o en taxis acordando el precio antes.', en: 'At night, travel by app or in taxis with the price agreed first.' },
  { es: 'El 1 de enero es festivo: muchas cosas cierran. Tener comida en casa.', en: '1 January is a holiday: many places close. Keep food at home.' }
];

/* ---------- Vistas ---------- */
const V = {};
const head = (title, sub) => `<button class="back" onclick="go('home')">${L(T.back)}</button><div class="sec-head" style="margin-top:0"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
const TILES = [
  { id: 'guia', href: 'guia/', ph: 'reloj', t: { es: 'Cartagena te cuenta', en: 'Cartagena tells you' }, s: { es: 'Audioguía: 26 historias para oír en cada lugar', en: 'Audio guide: 26 stories to hear at each place' }, w: true },
  { id: 'plan', ph: 'murallas', t: { es: 'El plan día por día', en: 'Day-by-day plan' }, s: { es: '5 días, con horas y cómo llegar', en: '5 days, with times and directions' }, w: true },
  { id: 'nye', ph: 'fireworks', b: { es: 'El 31', en: 'NYE' }, t: { es: 'Dónde pasamos el 31', en: 'Where we spend NYE' }, s: { es: 'Fiestas con orquesta y calculadora', en: 'Parties with live bands and calculator' }, w: true },
  { id: 'money', ph: 'familia', t: { es: 'Cuentas del paseo', en: 'Trip money' }, s: { es: 'Gastos comunes divididos', en: 'Shared costs split' } },
  { id: 'list', ph: 'playablanca', t: { es: 'Lista para empacar', en: 'Packing list' }, s: { es: 'Que no se quede nada', en: 'Leave nothing behind' } },
  { id: 'tips', ph: 'lancha', t: { es: 'Consejos', en: 'Tips' }, s: { es: 'Temporada alta y grupo grande', en: 'High season, big group' } },
  { id: 'sos', ph: 'sanfelipe', t: { es: 'Emergencias y guía', en: 'Emergencies & guide' }, s: { es: '123 y Cartagena para Latinos', en: '123 and Cartagena for Latinos' } }
];

V.home = () => `
  <div class="hero" id="hero"><div class="dots" id="hero-dots"></div><span class="cap" id="hero-cap"></span>
    <div class="in"><span class="kicker">${L({ es: '29 de diciembre – 2 de enero', en: '29 December – 2 January' })}</span>
      <h1>${L({ es: 'Nuestro fin de año en Cartagena', en: 'Our New Year in Cartagena' })}</h1>
      <p>${L({ es: 'Todo el paseo de la familia en un solo lugar: el plan de cada día, dónde pasar el 31, las cuentas y la lista para empacar.', en: 'The whole family trip in one place: each day\'s plan, where to spend New Year\'s Eve, the money and the packing list.' })}</p></div></div>
  <div id="countdown"></div>
  <div class="live">
    <div class="lc dark"><div class="lab">${L({ es: 'Clima en Cartagena', en: 'Cartagena weather' })}</div><div class="big" id="wx-now"><span class="spin"></span></div><div class="sub" id="wx-sub"></div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Hora Colombia', en: 'Colombia time' })}</div><div class="big" id="clk">--:--</div><div class="sub" id="clk-sub"></div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Vamos', en: 'Travelling' })}</div><div class="big" id="people-n">${store.get('people', 20)}</div><div class="sub muted">${L({ es: 'personas (cámbialo en Cuentas)', en: 'people (change it in Money)' })}</div></div>
  </div>
  <div id="today-box"></div>
  <div class="ptiles">${TILES.map(s => `<button class="pt ${s.b ? 'hot' : ''} ${s.w ? 'wide' : ''}" ${s.b ? `data-badge="${esc(L(s.b))}"` : ''} ${photo(s.ph)} onclick="${s.href ? `location.href='${s.href}'` : `go('${s.id}')`}"><b>${L(s.t)}</b><small>${L(s.s)}</small></button>`).join('')}</div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Dirección del Airbnb', en: 'Airbnb address' })}</h3>
    <p class="small muted">${L({ es: 'Guárdala aquí. Si alguien se pierde, la app lo lleva de vuelta o se la muestra a un taxista. Solo queda en tu celular.', en: 'Save it here. If someone gets lost, the app takes them back or shows it to a driver. It stays on your phone only.' })}</p>
    <div class="row mt"><input id="my-addr" placeholder="${L({ es: 'Ej: Edificio, apartamento, calle, barrio', en: 'E.g. building, flat, street, district' })}" value="${esc(store.get('addr', ''))}"><button class="btn red" onclick="saveAddr()">${L({ es: 'Guardar', en: 'Save' })}</button></div>
    <div class="btns"><button class="btn sm" onclick="routeHome()">${L({ es: 'Llévame a casa', en: 'Take me home' })}</button><button class="btn sm ghost" onclick="openShow()">${L({ es: 'Mostrar al taxista', en: 'Show the driver' })}</button><button class="btn sm ghost" onclick="shareApp()">${L({ es: 'Compartir con la familia', en: 'Share with family' })}</button></div>
  </div>`;

let dayTab = 0;
V.plan = () => `
  ${head(L({ es: 'El plan día por día', en: 'Day-by-day plan' }), L({ es: 'Horas aproximadas: se ajustan a la familia. Toca "Cómo llegar" para abrir la ruta.', en: 'Times are approximate: adjust to the family. Tap "Directions" for the route.' }))}
  <div class="tabsx" id="day-tabs">${DAYS.map((d, i) => `<button data-k="${i}" onclick="setDay(${i})">${dateShort(d.date)}</button>`).join('')}</div>
  <div id="day-body" class="mt"></div>`;
function dayBody() {
  const d = DAYS[dayTab];
  return `<div class="hero" style="min-height:200px" ${photo(d.ph)}><div class="in"><span class="kicker">${dateLong(d.date)}</span><h1 style="font-size:2.1rem">${L(d.t)}</h1></div></div>
  <div class="rail">${d.stops.map(s => `<article class="place"><div class="ph" ${photo(s[3])}><span class="pill ${s[4] ? 'free' : 'paid'}">${s[4] ? L({ es: 'Gratis', en: 'Free' }) : L({ es: 'Con costo', en: 'Paid' })}</span></div>
    <div class="bd"><span class="small" style="color:var(--red);font-weight:800;text-transform:uppercase">${L(s[0])}</span><h3>${L(s[1])}</h3><p>${L(s[2])}</p>${s[5] ? `<div class="btns"><a class="btn sm red" href="${dir(s[5], s[6])}" target="_blank" rel="noopener">${L({ es: 'Cómo llegar', en: 'Directions' })}</a></div>` : ''}</div></article>`).join('')}</div>
  <p class="small muted mt">${L({ es: 'Desliza para ver todo el día.', en: 'Swipe to see the whole day.' })}</p>`;
}
function setDay(i) { dayTab = i; const b = $('#day-body'); if (b) { b.innerHTML = dayBody(); paintPhotos(b); } $$('#day-tabs button').forEach(x => x.classList.toggle('on', +x.dataset.k === i)); }

V.nye = () => `
  ${head(L({ es: 'Dónde pasamos el 31', en: 'Where we spend NYE' }), L({ es: 'Opciones con orquesta en vivo para escoger entre todos. Solo el Sofitel ya publicó su precio de 2026: a los demás hay que preguntarles.', en: 'Options with live bands to choose together. Only the Sofitel has published 2026 prices: ask the others.' }))}
  <div class="hero" style="min-height:220px" ${photo('fireworks')}><div class="in"><span class="kicker">${L({ es: 'Jueves 31 de diciembre', en: 'Thursday 31 December' })}</span><h1 style="font-size:2.2rem">${L({ es: 'La noche más esperada', en: 'The most awaited night' })}</h1><p id="nye-left"></p></div></div>
  <div class="status-list">${NYE_OPTIONS.map(o => `<div class="sl reveal" style="align-items:flex-start"><div><b>${esc(L(o.n))}</b> <span class="pill ${o.ok ? 'free' : 'paid'}">${o.ok ? L({ es: 'Confirmado 2026', en: '2026 confirmed' }) : L({ es: 'Por confirmar', en: 'To confirm' })}</span><small>${L(o.where)} · ${L(o.d)}</small><small><b>${L(o.priceNote)}</b></small>
    <div class="btns">${o.wa ? linkBtn(`https://wa.me/${o.wa}?text=${encodeURIComponent('Hola, quiero información de la fiesta de fin de año 2026 para un grupo familiar de ' + store.get('people', 20) + ' personas.')}`, L({ es: 'Preguntar por WhatsApp', en: 'Ask on WhatsApp' }), 'sm red') : ''}${o.web ? linkBtn(o.web, L({ es: 'Ver oferta', en: 'See offer' }), 'sm') : ''}${o.q ? linkBtn(gmaps(o.q), L({ es: 'Ver hotel', en: 'See hotel' }), 'sm') : ''}<button class="btn sm ghost" onclick="proposeNye('${o.id}')">${L({ es: 'Proponer a la familia', en: 'Propose to family' })}</button></div></div></div>`).join('')}</div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Calculadora del 31', en: 'NYE calculator' })}</h3>
    <div class="grid g3">
      <div><label class="f">${L({ es: 'Precio por adulto', en: 'Price per adult' })}</label><input id="n-a" type="number" min="0" step="10000" value="${store.get('nA', 2100000)}" oninput="calcNye()"></div>
      <div><label class="f">${L({ es: 'Precio por niño', en: 'Price per child' })}</label><input id="n-c" type="number" min="0" step="10000" value="${store.get('nC', 800000)}" oninput="calcNye()"></div>
      <div><label class="f">${L({ es: 'Adultos / niños', en: 'Adults / kids' })}</label><div class="row"><input id="n-na" type="number" min="0" value="${store.get('nNA', 14)}" oninput="calcNye()"><input id="n-nc" type="number" min="0" value="${store.get('nNC', 6)}" oninput="calcNye()"></div></div>
    </div>
    <div id="nye-out" class="mt"></div>
    <p class="small muted mt">${L({ es: 'Viene con los precios del Sofitel (zona Colonial). Cambia los valores cuando te den el precio de otro hotel.', en: 'Pre-filled with Sofitel prices (Colonial Area). Change them when another hotel gives you a price.' })}</p>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Agüeros de medianoche', en: 'Midnight good-luck rituals' })}</h3><ul class="small">
    <li>${L({ es: '12 uvas, una por cada campanada, con un deseo cada una.', en: '12 grapes, one per chime, each with a wish.' })}</li>
    <li>${L({ es: 'Ropa interior amarilla para la buena suerte.', en: 'Yellow underwear for good luck.' })}</li>
    <li>${L({ es: 'Dar la vuelta a la cuadra con una maleta para viajar en el año nuevo.', en: 'Walk round the block with a suitcase to travel in the new year.' })}</li>
    <li>${L({ es: 'Lentejas en el bolsillo para la abundancia.', en: 'Lentils in your pocket for abundance.' })}</li>
  </ul></div>`;

V.money = () => `
  ${head(L({ es: 'Cuentas del paseo', en: 'Trip money' }), L({ es: 'Anota los gastos comunes y la app dice cuánto le toca a cada uno. Se guarda en este celular.', en: 'Log shared costs and the app tells everyone their share. Saved on this phone.' }))}
  <div class="card reveal">
    <div class="grid g2"><div><label class="f">${L({ es: '¿Cuántos vamos?', en: 'How many of us?' })}</label><input id="m-p" type="number" min="1" value="${store.get('people', 20)}" oninput="setPeople()"></div>
    <div><label class="f">${L({ es: '¿Cuántas familias?', en: 'How many families?' })}</label><input id="m-f" type="number" min="1" value="${store.get('fams', 5)}" oninput="setPeople()"></div></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Agregar gasto', en: 'Add a cost' })}</h3>
    <div class="grid g2"><div><label class="f">${L({ es: 'Qué fue', en: 'What' })}</label><input id="e-t" placeholder="${L({ es: 'Ej: Airbnb, mercado, lancha', en: 'E.g. Airbnb, groceries, boat' })}"></div>
    <div><label class="f">${L({ es: 'Valor', en: 'Amount' })}</label><input id="e-v" type="number" min="0" step="1000" placeholder="0"></div></div>
    <div class="btns"><button class="btn red" onclick="addExp()">${L({ es: 'Agregar', en: 'Add' })}</button></div>
  </div>
  <div id="exp-out" class="mt2"></div>`;

V.list = () => `
  ${head(L({ es: 'Lista para empacar', en: 'Packing list' }), L({ es: 'Marca lo que ya empacaste. Se guarda en tu celular.', en: 'Tick what you\'ve packed. Saved on your phone.' }))}
  <div class="progress"><i id="chk-bar"></i></div><p class="small muted mt" id="chk-txt"></p>
  <div class="status-list mt">${PACK.map((p, i) => `<label class="chk" id="chk-${i}"><input type="checkbox" onchange="tick(${i},this.checked)"><div><b>${esc(L(p))}</b></div></label>`).join('')}</div>`;

V.tips = () => `
  ${head(L({ es: 'Consejos para el paseo', en: 'Trip tips' }), L({ es: 'Para que el paseo salga bien con un grupo grande en temporada alta.', en: 'So the trip goes well with a big group in high season.' }))}
  <div class="status-list">${TIPS.map((t, i) => `<div class="sl reveal"><div>${num(L(t), i)}</div></div>`).join('')}</div>`;

V.sos = () => `
  ${head(L({ es: 'Emergencias y guía', en: 'Emergencies & guide' }), L({ es: 'Toca un número para llamar.', en: 'Tap a number to call.' }))}
  <div class="sosgrid">
    <a class="sosbtn" href="tel:123"><strong>123</strong><span>${L({ es: 'Emergencias', en: 'Emergencies' })}</span><small>${L({ es: 'Policía, ambulancia, bomberos', en: 'Police, ambulance, fire' })}</small></a>
    <a class="sosbtn ink" href="tel:132"><strong>132</strong><span>${L({ es: 'Cruz Roja', en: 'Red Cross' })}</span><small>${L({ es: 'Ambulancia', en: 'Ambulance' })}</small></a>
  </div>
  <div class="status-list mt2">
    <div class="sl"><div><b>Hospital Infantil Napoleón Franco Pareja</b><small>${L({ es: 'Urgencias para niños. Bocagrande.', en: 'Children\'s ER. Bocagrande.' })}</small></div><a class="call" href="${gmaps('Hospital Infantil Napoleón Franco Pareja Cartagena')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
    <div class="sl"><div><b>Hospital Universitario del Caribe</b><small>${L({ es: 'Urgencias 24 horas. Zaragocilla.', en: '24-hour ER. Zaragocilla.' })}</small></div><a class="call ink" href="${gmaps('Hospital Universitario del Caribe Cartagena')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Guía completa de la ciudad', en: 'Full city guide' })}</h3><p class="small">${L({ es: 'Transcaribe, lugares, mapa, clima, cómo hablar costeño y el nuevo Gran Malecón del Mar.', en: 'Transcaribe, places, map, weather, how to speak costeño and the new Gran Malecón del Mar.' })}</p><div class="btns">${linkBtn(GUIA, 'Cartagena para Latinos', 'red')}</div></div>
  <div class="btns"><button class="btn red block" onclick="openShow()">${L({ es: 'Me perdí: mostrar la dirección', en: 'I\'m lost: show the address' })}</button></div>`;

/* ---------- Fechas ---------- */
const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: ZONE }).format(new Date());
const dUTC = iso => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const dateLong = iso => new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(dUTC(iso));
const dateShort = iso => new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(dUTC(iso));
function tzf(o) { return new Intl.DateTimeFormat(LANG === 'es' ? 'es-CO' : 'en-GB', { timeZone: ZONE, ...o }).format(new Date()); }
function split(ms) { return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60]; }

/* ---------- Cuenta regresiva y "Hoy" ---------- */
function renderCountdown() {
  const now = Date.now(), box = $('#countdown'); if (!box) return;
  let html;
  if (now < START) {
    const [d, h, m] = split(START - now);
    html = `<div class="alert" onclick="go('plan')"><div><span class="kicker" style="background:#fff;color:var(--red)">${L({ es: 'Cuenta regresiva', en: 'Countdown' })}</span><b>${L({ es: 'Falta poco para Cartagena', en: 'Cartagena is almost here' })}</b><div class="small" style="opacity:.92;margin-top:4px">${L({ es: 'Salimos el martes 29 de diciembre. Toca para ver el plan.', en: 'We leave on Tuesday 29 December. Tap to see the plan.' })}</div></div>
      <div class="count"><div><strong>${d}</strong><small>${L({ es: 'días', en: 'days' })}</small></div><div><strong>${h}</strong><small>${L({ es: 'horas', en: 'hours' })}</small></div><div><strong>${m}</strong><small>min</small></div></div></div>`;
  } else if (now < NYE) {
    const [d, h, m] = split(NYE - now);
    html = `<div class="alert" onclick="go('nye')"><div><span class="kicker" style="background:#fff;color:var(--red)">${L({ es: 'Ya estamos en Cartagena', en: 'We\'re in Cartagena' })}</span><b>${L({ es: 'Para el Año Nuevo faltan', en: 'Until New Year' })}</b></div>
      <div class="count"><div><strong>${d}</strong><small>${L({ es: 'días', en: 'days' })}</small></div><div><strong>${h}</strong><small>${L({ es: 'horas', en: 'hours' })}</small></div><div><strong>${m}</strong><small>min</small></div></div></div>`;
  } else if (now <= END) {
    html = `<div class="alert"><div><span class="kicker" style="background:#fff;color:var(--red)">2027</span><b>${L({ es: '¡Feliz Año Nuevo, familia!', en: 'Happy New Year, family!' })}</b></div></div>`;
  } else {
    html = `<div class="alert closed"><div><span class="kicker">${L({ es: 'Recuerdos', en: 'Memories' })}</span><b>${L({ es: 'Qué paseo tan bueno. ¿Repetimos el otro año?', en: 'What a great trip. Same again next year?' })}</b></div></div>`;
  }
  box.innerHTML = html;
  const nl = $('#nye-left'); if (nl) { const ms = NYE - now; nl.textContent = ms > 0 ? (() => { const [d, h] = split(ms); return L({ es: `Faltan ${d} días y ${h} horas para la medianoche.`, en: `${d} days and ${h} hours to midnight.` }); })() : L({ es: '¡Feliz 2027!', en: 'Happy 2027!' }); }
}
function renderToday() {
  const box = $('#today-box'); if (!box) return;
  const i = DAYS.findIndex(d => d.date === todayISO());
  if (i < 0) { box.innerHTML = ''; return; }
  const d = DAYS[i];
  box.innerHTML = `<div class="card dark mt2" style="cursor:pointer" onclick="go('plan');setDay(${i})"><div class="small" style="opacity:.75">${L({ es: 'Hoy', en: 'Today' })} · ${dateLong(d.date)}</div><b style="font-family:'Barlow Condensed';font-size:1.5rem;text-transform:uppercase">${L(d.t)}</b><div class="small" style="opacity:.85">${d.stops.map(s => L(s[1])).join(' · ')}</div></div>`;
}
function buildTicker() {
  const parts = [`<span><i class="dot"></i>${L({ es: 'Hoy', en: 'Today' })}: <b>${tzf({ weekday: 'long', day: 'numeric', month: 'long' })}</b></span>`];
  const now = Date.now();
  if (now < START) parts.push(`<span>${L({ es: 'Para el paseo', en: 'To the trip' })}: <b>${L({ es: split(START - now)[0] + ' días', en: split(START - now)[0] + ' days' })}</b></span>`);
  if (now < NYE) parts.push(`<span>${L({ es: 'Para el Año Nuevo', en: 'To New Year' })}: <b>${L({ es: split(NYE - now)[0] + ' días', en: split(NYE - now)[0] + ' days' })}</b></span>`);
  if (WX) parts.push(`<span>${L({ es: 'Cartagena', en: 'Cartagena' })}: <b>${Math.round(WX.current.temperature_2m)} °C</b></span>`);
  const i = DAYS.findIndex(d => d.date === todayISO()); if (i >= 0) parts.push(`<span>${L({ es: 'Plan de hoy', en: 'Today\'s plan' })}: <b>${L(DAYS[i].t)}</b></span>`);
  parts.push(`<span>${L({ es: 'Emergencias', en: 'Emergencies' })}: <b>123</b></span>`);
  parts.push(`<span>${L({ es: 'Nuevo', en: 'New' })}: <b>Gran Malecón del Mar</b></span>`);
  const t = $('#ticker'); if (t) t.innerHTML = parts.join('');
}
function tickClock() {
  const c = $('#clk'); if (c) c.textContent = tzf({ hour: '2-digit', minute: '2-digit', hour12: false });
  const s = $('#clk-sub'); if (s) s.textContent = tzf({ weekday: 'long', day: 'numeric', month: 'long' });
}

/* ---------- Clima (Open-Meteo) ---------- */
let WX = store.get('wx', null);
const WCODE = c => c === 0 ? { es: 'Despejado', en: 'Clear' } : c <= 3 ? { es: 'Parcialmente nublado', en: 'Partly cloudy' } : c <= 48 ? { es: 'Neblina', en: 'Fog' } : c <= 67 ? { es: 'Lluvia', en: 'Rain' } : c <= 82 ? { es: 'Chubascos', en: 'Showers' } : { es: 'Tormenta', en: 'Thunderstorm' };
async function loadWeather() {
  try { WX = await getJSON('https://api.open-meteo.com/v1/forecast?latitude=10.3910&longitude=-75.4794&current=temperature_2m,apparent_temperature,weather_code&timezone=America%2FBogota'); store.set('wx', WX); paintWeather(); buildTicker(); }
  catch (e) { if (!WX) { const a = $('#wx-now'); if (a) a.textContent = '--'; } }
}
function paintWeather() {
  if (!WX || !WX.current) return; const c = WX.current;
  const a = $('#wx-now'); if (a) a.textContent = Math.round(c.temperature_2m) + ' °C';
  const s = $('#wx-sub'); if (s) s.textContent = L(WCODE(c.weather_code)) + ' · ' + L({ es: 'sensación ', en: 'feels ' }) + Math.round(c.apparent_temperature) + ' °C';
}

/* ---------- El 31 ---------- */
function calcNye() {
  const o = $('#nye-out'); if (!o) return;
  const a = +$('#n-a').value || 0, c = +$('#n-c').value || 0, na = +$('#n-na').value || 0, nc = +$('#n-nc').value || 0;
  store.set('nA', a); store.set('nC', c); store.set('nNA', na); store.set('nNC', nc);
  const tot = a * na + c * nc, fams = store.get('fams', 5);
  o.innerHTML = `<div class="status-list"><div class="sl"><div><b>${L({ es: 'Total de la fiesta', en: 'Party total' })}</b><small>${na} ${L({ es: 'adultos', en: 'adults' })} · ${nc} ${L({ es: 'niños', en: 'kids' })}</small></div><div style="font-family:'Barlow Condensed';font-size:1.6rem;font-weight:800">${cop(tot)}</div></div>
    <div class="sl"><div><b>${L({ es: 'Por familia', en: 'Per family' })}</b><small>${fams} ${L({ es: 'familias', en: 'families' })}</small></div><div style="font-family:'Barlow Condensed';font-size:1.4rem;font-weight:800">${cop(tot / Math.max(1, fams))}</div></div></div>`;
}
function proposeNye(id) {
  const o = NYE_OPTIONS.find(x => x.id === id); if (!o) return;
  const msg = `Familia, propongo pasar el 31 aquí: ${L(o.n)} (${L(o.where)}). ${L(o.priceNote)}. Miren el plan: ${location.origin + location.pathname}#nye`;
  open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

/* ---------- Cuentas ---------- */
function setPeople() {
  const p = Math.max(1, +$('#m-p').value || 1), f = Math.max(1, +$('#m-f').value || 1);
  store.set('people', p); store.set('fams', f); const n = $('#people-n'); if (n) n.textContent = p; renderExp(); calcNye();
}
function addExp() {
  const t = $('#e-t').value.trim(), v = +$('#e-v').value || 0;
  if (!t || v <= 0) { toast(L({ es: 'Escribe qué fue y el valor', en: 'Enter what it was and the amount' })); return; }
  const list = store.get('exp', []); list.push([t, v]); store.set('exp', list);
  $('#e-t').value = ''; $('#e-v').value = ''; renderExp();
}
function delExp(i) { const list = store.get('exp', []); list.splice(i, 1); store.set('exp', list); renderExp(); }
function renderExp() {
  const o = $('#exp-out'); if (!o) return;
  const list = store.get('exp', []), p = store.get('people', 20), f = store.get('fams', 5);
  const tot = list.reduce((s, x) => s + x[1], 0);
  o.innerHTML = `<div class="live" style="margin-top:0"><div class="lc dark"><div class="lab">${L({ es: 'Total gastos comunes', en: 'Total shared costs' })}</div><div class="big">${cop(tot)}</div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Por persona', en: 'Per person' })}</div><div class="big">${cop(tot / p)}</div><div class="sub">${p} ${L({ es: 'personas', en: 'people' })}</div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Por familia', en: 'Per family' })}</div><div class="big">${cop(tot / f)}</div><div class="sub muted">${f} ${L({ es: 'familias', en: 'families' })}</div></div></div>
    <div class="status-list mt">${list.length ? list.map((x, i) => `<div class="sl"><div><b>${esc(x[0])}</b></div><div class="row"><b>${cop(x[1])}</b><button class="btn sm ghost" onclick="delExp(${i})">${L({ es: 'Quitar', en: 'Remove' })}</button></div></div>`).join('') : `<div class="note">${L({ es: 'Todavía no hay gastos. Agrega el Airbnb, el mercado, la lancha y la fiesta del 31.', en: 'No costs yet. Add the Airbnb, groceries, boat and NYE party.' })}</div>`}</div>
    ${list.length ? `<div class="btns"><button class="btn red" onclick="shareExp()">${L({ es: 'Mandar cuentas por WhatsApp', en: 'Send totals on WhatsApp' })}</button></div>` : ''}`;
}
function shareExp() {
  const list = store.get('exp', []), p = store.get('people', 20), f = store.get('fams', 5), tot = list.reduce((s, x) => s + x[1], 0);
  const msg = 'Cuentas del paseo a Cartagena:\n' + list.map(x => `- ${x[0]}: ${cop(x[1])}`).join('\n') + `\n\nTotal: ${cop(tot)}\nPor persona (${p}): ${cop(tot / p)}\nPor familia (${f}): ${cop(tot / f)}`;
  open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

/* ---------- Lista ---------- */
function tick(i, v) { const s = store.get('chk', {}); s[i] = v; store.set('chk', s); restoreChecks(); }
function restoreChecks() {
  const s = store.get('chk', {}); let n = 0;
  PACK.forEach((_, i) => { const el = $('#chk-' + i); if (!el) return; const on = !!s[i]; el.classList.toggle('done', on); $('input', el).checked = on; if (on) n++; });
  const bar = $('#chk-bar'); if (bar) bar.style.width = (n / PACK.length * 100) + '%';
  const t = $('#chk-txt'); if (t) t.textContent = L({ es: `${n} de ${PACK.length} listos`, en: `${n} of ${PACK.length} done` });
}

/* ---------- Dirección y compartir ---------- */
function saveAddr() { const v = $('#my-addr').value.trim(); store.set('addr', v); toast(v ? L({ es: 'Dirección guardada', en: 'Address saved' }) : L({ es: 'Dirección borrada', en: 'Address cleared' })); }
function routeHome() { const a = store.get('addr', ''); if (!a) { toast(L({ es: 'Primero guarda la dirección', en: 'Save the address first' })); go('home'); return; } open('https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(a + ', Cartagena, Colombia'), '_blank', 'noopener'); }
function openShow() {
  const a = store.get('addr', '');
  if (!a) { toast(L({ es: 'Primero guarda la dirección en Inicio', en: 'Save the address on Home first' })); go('home'); return; }
  $('#show-big').innerHTML = 'Buenas, por favor llévenos a esta dirección:<br><span class="small muted" style="font-family:Barlow">Please take us to this address:</span>';
  $('#show-addr').textContent = a; $('#showcard').classList.add('on');
}
function shareApp() {
  const url = location.origin + location.pathname, text = L({ es: 'Familia, aquí está todo el plan del paseo a Cartagena:', en: 'Family, here\'s the whole Cartagena trip plan:' });
  if (navigator.share) navigator.share({ title: L(T.appName), text, url }).catch(() => {});
  else open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
}

/* ---------- Hero ---------- */
const HERO = ['murallas', 'rosario', 'fireworks', 'getsemani', 'malecon', 'playablanca'];
let heroI = 0, heroTimer = null;
function heroSetup() {
  const h = $('#hero'); if (!h) return;
  const ready = HERO.filter(k => PHOTO_CACHE[k]);
  if (!ready.length || h.dataset.n == ready.length) return;
  h.dataset.n = ready.length; $$('.slide', h).forEach(s => s.remove());
  ready.forEach((k, i) => { const s = document.createElement('div'); s.className = 'slide' + (i === 0 ? ' on' : ''); s.style.backgroundImage = `url("${PHOTO_CACHE[k]}")`; h.prepend(s); });
  $('#hero-dots').innerHTML = ready.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  const cap = $('#hero-cap'); if (cap) cap.textContent = L({ es: 'Fotos: Wikimedia Commons', en: 'Photos: Wikimedia Commons' });
  heroI = 0; clearInterval(heroTimer);
  if (ready.length > 1) heroTimer = setInterval(() => {
    const order = $$('#hero .slide').reverse(); if (!order.length) return;
    order[heroI].classList.remove('on'); heroI = (heroI + 1) % order.length; order[heroI].classList.add('on');
    $$('#hero-dots i').forEach((d, i) => d.classList.toggle('on', i === heroI));
  }, 6000);
}

/* ---------- Render y navegación ---------- */
const VIEWS = ['home', 'plan', 'nye', 'money', 'list', 'tips', 'sos'];
let current = 'home';
function render() {
  document.documentElement.lang = LANG;
  $$('[data-t]').forEach(el => { const k = el.dataset.t; if (T[k]) el.textContent = L(T[k]); });
  $('#lang-es').classList.toggle('on', LANG === 'es'); $('#lang-en').classList.toggle('on', LANG === 'en');
  $('#main').innerHTML = VIEWS.map(v => `<section class="view ${v === current ? 'on' : ''}" id="v-${v}">${V[v]()}</section>`).join('');
  $('#upd').textContent = VERIFIED + ' · ' + L({ es: 'hora Colombia', en: 'Colombia time' });
  const ti = DAYS.findIndex(d => d.date === todayISO()); if (ti >= 0 && !render._did) { dayTab = ti; render._did = true; }
  setDay(dayTab); renderCountdown(); renderToday(); restoreChecks(); renderExp(); calcNye();
  paintWeather(); tickClock(); buildTicker(); observeReveal(); paintPhotos();
}
function go(v) {
  if (!VIEWS.includes(v)) v = 'home'; current = v;
  $$('section.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (location.hash.slice(1) !== v) history.replaceState(null, '', v === 'home' ? location.pathname : '#' + v);
  window.scrollTo(0, 0); observeReveal();
}
function setLang(l) { LANG = l; store.set('lang', l); render(); }
function observeReveal() {
  const els = $$('.view.on .reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  els.forEach(e => io.observe(e));
}

/* ---------- PWA y arranque ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; setTimeout(() => $('#install').classList.add('on'), 4000); });
$('#install-btn').addEventListener('click', async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('#install').classList.remove('on'); });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
window.addEventListener('hashchange', () => go(location.hash.slice(1) || 'home'));
current = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
render();
$$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === current));
setTimeout(() => $('#splash').classList.add('off'), 900);
loadWeather();
loadPhotos().then(() => paintPhotos());
setInterval(() => { tickClock(); renderCountdown(); }, 30000);
setInterval(() => { buildTicker(); renderToday(); }, 300000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tickClock(); renderCountdown(); renderToday(); buildTicker(); loadWeather(); } });
