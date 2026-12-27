/* =========================================================
   Nuestro Fin de Año en Cartagena — Vibras Positivas HM
   App familiar del paseo a Cartagena: 30 de diciembre de 2026 al 2 de enero de 2027.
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
const START = new Date('2026-12-30T00:00:00-05:00');
const END = new Date('2027-01-02T23:59:59-05:00');
const NYE = new Date('2027-01-01T00:00:00-05:00');

/* ---------- Textos de interfaz ---------- */
const T = {
  appName: { es: 'Nuestro Fin de Año', en: 'Our New Year' },
  tagline: { es: 'Cartagena en familia · 30 dic – 2 ene', en: 'Cartagena with family · 30 Dec – 2 Jan' },
  nHome: { es: 'Inicio', en: 'Home' }, nPlan: { es: 'Plan', en: 'Plan' }, nNye: { es: 'El 31', en: 'NYE' }, nList: { es: 'Lista', en: 'List' }, nStay: { es: 'Casa', en: 'Stay' },
  footNote: {
    es: 'Planes y precios de referencia: confirma cada uno antes de pagar. Para papeles, transporte, salud y emergencias usa la guía Cartagena para Latinos. Mapa en Google Maps. Fotos: Wikipedia / Wikimedia Commons; las del apartamento, del anuncio en Booking. Clima: Open-Meteo.',
    en: 'Plans and prices are for reference: confirm each before paying. For transport, health and emergencies use the Cartagena for Latinos guide. Maps on Google Maps. Photos: Wikipedia / Wikimedia Commons; apartment photos from the Booking listing. Weather: Open-Meteo.'
  },
  updated: { es: 'Información verificada', en: 'Information checked' },
  installT: { es: 'Instala la app en tu celular para tener el plan a la mano en el paseo.', en: 'Install the app on your phone to keep the plan handy on the trip.' },
  install: { es: 'Instalar', en: 'Install' },
  tapClose: { es: '(Toca para cerrar)', en: '(Tap to close)' },
  back: { es: '‹ Volver al inicio', en: '‹ Back to home' }
};
const VERIFIED = '25 dic 2026';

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
// Fotos propias del repositorio (carpeta fotos/)
Object.assign(PHOTO_CACHE, { aptPiscina: 'fotos/piscina.jpg', aptSala: 'fotos/sala.jpg', aptCocina: 'fotos/cocina.jpg', aptFachada: 'fotos/fachada.jpg', aptVista: 'fotos/vista.jpg', aptNoche: 'fotos/noche.jpg' });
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
// `car` = aviso de pico y placa de 24 horas (Decreto 0593 de 2026, hasta el 15 de enero de 2027)
const DAYS = [
  { date: '2026-12-30', t: { es: 'Miércoles 30: llegada y la ciudad vieja', en: 'Wednesday 30: arrival and the old city' }, ph: 'reloj',
    car: { es: 'Pico y placa todo el día en Bocagrande, Centro y Getsemaní: hoy no circulan placas terminadas en 5 y 6, desde las 6:00 a. m. hasta las 6:00 a. m. de mañana. También aplica a motos.', en: 'All-day plate restriction in Bocagrande, Centro and Getsemaní: plates ending in 5 and 6 can\'t drive today, from 6:00 am to 6:00 am tomorrow. Motorbikes too.' }, stops: [
    [{ es: 'Al llegar', en: 'On arrival' }, { es: 'Acomodarnos en Bocagrande', en: 'Settle in at Bocagrande' }, { es: 'Repartir cuartos, conectar el wifi y hacer el mercado: agua, desayunos y lo del 31.', en: 'Hand out rooms, connect the wifi and buy groceries: water, breakfasts and New Year\'s Eve supplies.' }, 'aptSala', true],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Primer chapuzón', en: 'First swim' }, { es: 'La playa queda a unos 2 minutos a pie. El mar se puede usar hasta las 6:00 p. m.', en: 'The beach is about a 2-minute walk. Swimming is allowed until 6:00 pm.' }, 'bocagrande', true],
    [{ es: '4:30 p. m.', en: '4:30 pm' }, { es: 'Caminata por la Ciudad Amurallada', en: 'Walk the Walled City' }, { es: 'Entrar por la Torre del Reloj, Plaza de los Coches, Plaza de Santo Domingo y los balcones con flores.', en: 'In through the Clock Tower, Plaza de los Coches, Santo Domingo Square and the flower balconies.' }, 'coches', true, 10.4226, -75.5493],
    [{ es: '5:20 p. m.', en: '5:20 pm' }, { es: 'Atardecer sobre la muralla', en: 'Sunset on the city wall' }, { es: 'Subir a la muralla frente al mar para la foto familiar con el sol cayendo.', en: 'Climb the sea wall for the family photo as the sun goes down.' }, 'sunset', true, 10.4268, -75.5508],
    [{ es: 'Noche', en: 'Evening' }, { es: 'Getsemaní y su plaza', en: 'Getsemaní and its square' }, { es: 'Plaza de la Trinidad con música, comida callejera y las luces de diciembre.', en: 'Trinidad Square with music, street food and the December lights.' }, 'getsemani', true, 10.4206, -75.5460]
  ] },
  { date: '2026-12-31', t: { es: 'Jueves 31: el gran día', en: 'Thursday 31: the big day' }, ph: 'fireworks',
    car: { es: 'Pico y placa todo el día en Bocagrande, Centro y Getsemaní: hoy no circulan placas terminadas en 7 y 8, hasta las 6:00 a. m. del 1 de enero. Incluye el regreso de la fiesta.', en: 'All-day plate restriction in Bocagrande, Centro and Getsemaní: plates ending in 7 and 8 can\'t drive until 6:00 am on 1 January. That includes the ride home from the party.' }, stops: [
    [{ es: '7:00 a. m.', en: '7:00 am' }, { es: 'Castillo San Felipe de Barajas', en: 'San Felipe de Barajas Castle' }, { es: 'Temprano, antes del calor. Con cédula colombiana $33.000; niños de 6 a 13 años $16.000; menores de 6, gratis. Confirmar el horario del 31.', en: 'Early, before the heat. COP 33,000 with a Colombian ID; ages 6–13 COP 16,000; under 6 free. Confirm the hours for the 31st.' }, 'sanfelipe', false, 10.4227, -75.5396],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Almuerzo, piscina y siesta', en: 'Lunch, pool and a nap' }, { es: 'Piscina en la azotea con vista a la bahía. Según el anuncio, abre de 9:30 a. m. a 5:30 p. m.', en: 'Rooftop pool with a bay view. The listing says it opens 9:30 am to 5:30 pm.' }, 'aptPiscina', true],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Alistarse y los agüeros', en: 'Get ready and the good-luck rituals' }, { es: 'Las 12 uvas, la ropa amarilla, la maleta para viajar en 2027 y las lentejas en el bolsillo.', en: 'The 12 grapes, yellow clothes, the suitcase for 2027 travel and lentils in your pocket.' }, 'uvas', true],
    [{ es: '7:00 p. m.', en: '7:00 pm' }, { es: 'Salir para la fiesta', en: 'Leave for the party' }, { es: 'Con tiempo, por los trancones. Mira la sección "El 31" para ver las opciones con orquesta.', en: 'Leave early because of traffic. See the "NYE" section for parties with live bands.' }, 'santaclara', false],
    [{ es: '12:00 a. m.', en: 'Midnight' }, { es: 'Abrazo y fuegos artificiales', en: 'Hugs and fireworks' }, { es: 'También se ven desde Bocagrande, para los que se queden con los niños.', en: 'They can be seen from Bocagrande too, for anyone staying in with the kids.' }, 'fireworks', true]
  ] },
  { date: '2027-01-01', t: { es: 'Viernes 1: descanso y playa', en: 'Friday 1: rest and beach' }, ph: 'boquilla',
    car: { es: 'Es festivo: hoy no hay pico y placa. Las placas terminadas en 7 y 8 pueden salir desde las 6:00 a. m.', en: 'Public holiday: no plate restriction today. Plates ending in 7 and 8 can drive from 6:00 am.' }, stops: [
    [{ es: 'Mañana', en: 'Morning' }, { es: 'Dormir hasta tarde y playa', en: 'Sleep in, then the beach' }, { es: 'Es festivo: muchos negocios abren tarde o no abren. Tener desayuno en casa.', en: 'It\'s a holiday: many places open late or stay closed. Keep breakfast at home.' }, 'bocagrande', true],
    [{ es: 'Mediodía', en: 'Midday' }, { es: 'Almuerzo en La Boquilla', en: 'Lunch in La Boquilla' }, { es: 'Pueblo de pescadores con playa amplia y pescado frito frente al mar. Llamar antes: somos 24.', en: 'Fishing village with a wide beach and fried fish by the sea. Call ahead: there are 24 of us.' }, 'pescado', false, 10.4703, -75.4985],
    [{ es: 'Tarde', en: 'Afternoon' }, { es: 'Canoa por los manglares', en: 'Canoe through the mangroves' }, { es: 'Paseo tranquilo en canoa con guías del pueblo. Acordar precio por grupo.', en: 'Calm canoe ride with local guides. Agree a group price.' }, 'canoa', false, 10.4703, -75.4985],
    [{ es: 'Si quieren islas', en: 'If you want islands' }, { es: 'Islas del Rosario', en: 'Rosario Islands' }, { es: 'Cambia la playa por las islas. Las lanchas salen entre 7:30 y 9:00 a. m.: confirmar que haya salida el 1. Tasa del muelle: $31.500 en efectivo por persona de más de 90 cm.', en: 'Swap the beach for the islands. Boats leave between 7:30 and 9:00 am: confirm they sail on the 1st. Pier tax: COP 31,500 cash for anyone over 90 cm tall.' }, 'rosario', false, 10.4214, -75.5484],
    [{ es: 'Noche', en: 'Evening' }, { es: 'Comida de despedida', en: 'Farewell dinner' }, { es: 'Todos juntos, fotos del viaje y maletas listas.', en: 'Everyone together, trip photos and bags packed.' }, 'aptNoche', true]
  ] },
  { date: '2027-01-02', t: { es: 'Sábado 2: dulces y regreso', en: 'Saturday 2: sweets and home' }, ph: 'dulces',
    car: { es: 'Es sábado: hoy no hay pico y placa.', en: 'It\'s Saturday: no plate restriction today.' }, stops: [
    [{ es: 'Mañana', en: 'Morning' }, { es: 'Último baño de mar', en: 'Last swim in the sea' }, { es: 'Playa corta y desayuno.', en: 'A short beach visit and breakfast.' }, 'aptFachada', true],
    [{ es: '9:30 a. m.', en: '9:30 am' }, { es: 'Dulces para llevar', en: 'Sweets to take home' }, { es: 'Portal de los Dulces junto a la Torre del Reloj: cocadas, alegrías y caballitos.', en: 'Portal de los Dulces by the Clock Tower: cocadas, alegrías and caballitos.' }, 'dulces', false, 10.4229, -75.5490],
    [{ es: 'Antes del mediodía', en: 'Before midday' }, { es: 'Entregar y regreso', en: 'Check out and head home' }, { es: 'Confirmar la hora de salida con el anfitrión. Revisar cuartos, cargadores y documentos.', en: 'Confirm check-out time with the host. Check rooms, chargers and documents.' }, 'cartagena', true]
  ] }
];

/* ---------- Dónde nos quedamos ---------- */
// Dirección pública por decisión de Harold (26 dic 2026). Si alguien guarda otra en su celular (con el número de apartamento), esa manda.
const HOUSE = 'Edificio Portofino, Calle 10 #1-61, Local 5, Bocagrande';
const HOUSE_MAP = 'Edificio Portofino, Calle 10 #1-61, Bocagrande';
const addr = () => store.get('addr', '') || HOUSE;
const STAY = [
  ['aptPiscina', { es: 'Piscina en la azotea', en: 'Rooftop pool' }, { es: 'Pequeña y poco profunda, con vista a la bahía.', en: 'Small and shallow, with a view of the bay.' }],
  ['aptSala', { es: 'Sala', en: 'Living room' }, { es: 'Sofá, barra y equipo de sonido.', en: 'Sofa, breakfast bar and stereo.' }],
  ['aptCocina', { es: 'Cocina y balcón', en: 'Kitchen and balcony' }, { es: 'Nevera grande, comedor y mesa afuera.', en: 'Large fridge, dining table and seating outside.' }],
  ['aptVista', { es: 'Vista de día', en: 'Daytime view' }, { es: 'Bocagrande y el mar.', en: 'Bocagrande and the sea.' }],
  ['aptNoche', { es: 'Vista de noche', en: 'Night view' }, { es: 'La bahía iluminada.', en: 'The bay lit up.' }],
  ['aptFachada', { es: 'Así se ve por fuera', en: 'From the outside' }, { es: 'A pasos de la playa.', en: 'Steps from the beach.' }]
];
const NEAR = [
  [{ es: 'Playa de Bocagrande', en: 'Bocagrande beach' }, { es: '2 min a pie', en: '2 min walk' }, 'Playa de Bocagrande Cartagena'],
  [{ es: 'Centro comercial Plaza Bocagrande', en: 'Plaza Bocagrande mall' }, { es: '6 min a pie', en: '6 min walk' }, 'Centro Comercial Plaza Bocagrande Cartagena'],
  [{ es: 'Torre del Reloj', en: 'Clock Tower' }, { es: '4 min en carro', en: '4 min drive' }, 'Torre del Reloj Cartagena'],
  [{ es: 'Aeropuerto', en: 'Airport' }, { es: '17 min en carro', en: '17 min drive' }, 'Aeropuerto Rafael Núñez Cartagena']
];

/* ---------- Opciones para la noche del 31 ---------- */
const NYE_OPTIONS = [
  { id: 'sofitel', ph: 'santaclara', n: 'Sofitel Legend Santa Clara', where: { es: 'Centro histórico', en: 'Historic centre' }, ok: true,
    d: { es: 'Cena buffet de 8:00 a 11:30 p. m. con música en vivo, fuegos artificiales y fiesta en la Capilla de 12:00 a 3:00 a. m. Traje formal.', en: 'Buffet dinner 8:00–11:30 pm with live music, fireworks and a party in the Chapel from midnight to 3:00 am. Formal dress.' },
    adult: 2100000, child: 800000, priceNote: { es: 'Zona Colonial $2.100.000 adulto · Zona Piscina $2.400.000 · niños de 6 a 12: $800.000', en: 'Colonial Area COP 2.1M adult · Pool Area COP 2.4M · kids 6–12: COP 800k' },
    wa: '573205424176', web: 'https://www.sofitellegendsantaclara.com/offers/new-years-eve-cartagena/' },
  { id: 'baluarte', ph: 'murallas', n: 'Baluarte San Francisco Javier', where: { es: 'Sobre la muralla, Centro', en: 'On the city wall, Centro' }, ok: true,
    d: { es: 'De 8:00 p. m. a 2:00 a. m., con orquesta en vivo, DJ, buffet, brindis y fuegos artificiales.', en: '8:00 pm to 2:00 am, with live band, DJ, buffet, toast and fireworks.' },
    adult: 1950000, child: 950000, priceNote: { es: 'Zona 1 $1.950.000 · Zona 2 $2.150.000 · VIP $2.350.000 · niños de 5 a 12: $950.000 · menores de 5 no pagan', en: 'Zone 1 COP 1.95M · Zone 2 COP 2.15M · VIP COP 2.35M · ages 5–12 COP 950k · under 5 free' },
    wa: '573042091627', web: 'https://colombialuxurygroup.com/ano-nuevo-en-cartagena/' },
  { id: 'americas', ph: 'boquilla', n: 'Hotel Las Américas', where: { es: 'Zona norte', en: 'North zone' }, ok: true,
    d: { es: 'Gran Cena San Silvestre. Confirma cupo, horario y orquesta con el hotel.', en: 'San Silvestre gala dinner. Confirm space, times and band with the hotel.' },
    adult: 1400000, child: 700000, priceNote: { es: 'Desde $1.400.000 adulto · niños de 7 a 12 desde $700.000 · menores de 7 no pagan', en: 'From COP 1.4M adult · ages 7–12 from COP 700k · under 7 free' }, web: 'https://colombialuxurygroup.com/ano-nuevo-en-cartagena/', q: 'Hotel Las Américas Cartagena' },
  { id: 'hilton', ph: 'aptNoche', n: 'Hilton Cartagena', where: { es: 'El Laguito, cerca de Bocagrande', en: 'El Laguito, near Bocagrande' }, ok: true,
    d: { es: 'Fiesta de San Silvestre "Paraíso Antillano", 7:00 p. m. Es la más cercana al apartamento. Pregunta precio, orquesta y cupo para el grupo.', en: '"Paraíso Antillano" New Year\'s Eve party, 7:00 pm. The closest one to the apartment. Ask about price, band and group space.' },
    adult: 0, child: 0, priceNote: { es: 'Precio por confirmar', en: 'Price to be confirmed' }, web: 'https://cartagenasocial.club/navidad-en-cartagena/', q: 'Hilton Cartagena' },
  { id: 'estelar', ph: 'bocagrande', n: 'Estelar Cartagena de Indias', where: { es: 'Bocagrande', en: 'Bocagrande' }, ok: false,
    d: { es: 'Organiza fiesta de fin de año. Pide el programa de 2026 y si hay precio de grupo.', en: 'Throws a New Year party. Ask for the 2026 programme and any group rate.' },
    adult: 0, child: 0, priceNote: { es: 'Precio 2026 por confirmar', en: '2026 price to be confirmed' }, q: 'Estelar Cartagena de Indias Hotel' },
  { id: 'casa', ph: 'fireworks', n: { es: 'En casa con la familia', en: 'At home with family' }, where: { es: 'El apartamento', en: 'The apartment' }, ok: true,
    d: { es: 'Cena hecha entre todos, música propia y salir a ver los fuegos sobre la bahía o desde la playa de Bocagrande. El plan más económico.', en: 'Dinner made together, our own music and out to watch fireworks over the bay or from Bocagrande beach. The cheapest plan.' },
    adult: 0, child: 0, priceNote: { es: 'Solo el mercado de la cena', en: 'Just the dinner groceries' } }
];

const PACK = [
  { es: 'Documento de identidad de cada uno (y registro civil de los niños)', en: 'Everyone\'s ID (and the kids\' birth certificates)' },
  { es: 'Ropa fresca, vestido de baño y chanclas', en: 'Light clothes, swimsuit and flip-flops' },
  { es: 'Pinta para la noche del 31 (y algo amarillo)', en: 'Outfit for New Year\'s Eve (and something yellow)' },
  { es: 'Bloqueador, gafas, gorra y repelente', en: 'Sunscreen, sunglasses, cap and repellent' },
  { es: 'Medicamentos de cada uno y botiquín básico', en: 'Personal medicines and a basic first-aid kit' },
  { es: 'Cargadores y una extensión para el apartamento', en: 'Chargers and an extension lead for the apartment' },
  { es: 'Efectivo en billetes pequeños para playas y propinas', en: 'Cash in small notes for beaches and tips' },
  { es: 'Bolsa plástica para celulares en la lancha', en: 'Plastic bag for phones on the boat' },
  { es: 'Toalla de playa por persona', en: 'One beach towel each' },
  { es: '12 uvas por persona para la medianoche', en: '12 grapes each for midnight' },
  { es: 'Maleta vacía para dar la vuelta a la cuadra a las 12', en: 'Empty suitcase to walk round the block at midnight' }
];

const TIPS = [
  { es: 'Fin de año es temporada alta: confirmar ya la fiesta del 31 y, si van a las islas, la lancha.', en: 'New Year is high season: confirm the NYE party now, and the boat if you\'re going to the islands.' },
  { es: 'Somos 24: pedir siempre precio de grupo: lanchas, restaurantes, canoas y fiestas.', en: 'There are 24 of us: always ask for a group price: boats, restaurants, canoes and parties.' },
  { es: 'Dividirse en grupos de 6, cada uno con un adulto responsable, y ponerles a los niños una manilla con un celular.', en: 'Split into groups of 6, each with a responsible adult, and give kids a wristband with a phone number.' },
  { es: 'Si van en van o buseta, preguntarle al conductor por el permiso y la ruta: el transporte especial tiene vías restringidas en temporada.', en: 'If you travel by van or minibus, ask the driver about permits and route: special transport is restricted on some roads in high season.' },
  { es: 'Nombrar un tesorero y anotar los gastos comunes en la calculadora de la app.', en: 'Name a treasurer and log shared costs in the app calculator.' },
  { es: 'Los niños, siempre con un adulto asignado en playa y en la lancha.', en: 'Kids always with an assigned adult on the beach and boat.' },
  { es: 'La pólvora en la calle quema: verla de lejos y cuidar a los niños.', en: 'Street fireworks burn: watch from a distance and mind the kids.' },
  { es: 'De noche, moverse por aplicación o en taxis acordando el precio antes.', en: 'At night, travel by app or in taxis with the price agreed first.' },
  { es: 'El 1 de enero es festivo: muchas cosas cierran. Tener comida en casa.', en: '1 January is a holiday: many places close. Keep food at home.' }
];

/* ---------- Cartagena a tu lado (Secretaría de Turismo, atuladocartagena.com) ---------- */
const ATL = 'https://atuladocartagena.com/';
const CHAT_WA = '573042511127';
const CHAT_ASK = [
  [{ es: 'Tarifa de taxi', en: 'Taxi fare' }, 'Hola, ¿cuál es la tarifa oficial de taxi desde Bocagrande (Calle 10) hasta el Centro Histórico?'],
  [{ es: 'Paseo en coche', en: 'Carriage ride' }, 'Hola, ¿cuál es la tarifa oficial del paseo en coche por el Centro Histórico?'],
  [{ es: 'Me cobraron de más', en: 'I was overcharged' }, 'Hola, quiero reportar un cobro excesivo a un turista. Fue en: ']
];
const CAT = [
  [{ es: 'Bocagrande, Playa 2', en: 'Bocagrande, Beach 2' }, { es: 'Frente al Hotel Cartagena Plaza, en nuestro mismo barrio. Todos los días, 8:00 a. m. a 6:00 p. m.', en: 'Opposite Hotel Cartagena Plaza, in our own district. Every day, 8:00 am to 6:00 pm.' }, 'Hotel Cartagena Plaza Bocagrande Cartagena'],
  [{ es: 'Plaza de la Paz', en: 'Plaza de la Paz' }, { es: 'Frente a la Torre del Reloj. Todos los días, 9:00 a. m. a 6:00 p. m.', en: 'Opposite the Clock Tower. Every day, 9:00 am to 6:00 pm.' }, 'Plaza de la Paz Torre del Reloj Cartagena'],
  [{ es: 'Muelle de la Bodeguita', en: 'La Bodeguita Pier' }, { es: 'Frente a la puerta 3, donde salen las lanchas. Lunes a viernes, 8:00 a. m. a 7:00 p. m.; sábados hasta las 5:00 p. m.', en: 'Opposite gate 3, where the boats leave. Monday to Friday, 8:00 am to 7:00 pm; Saturdays until 5:00 pm.' }, 'Muelle de la Bodeguita Cartagena']
];
const CARE = [
  { es: 'Preguntar cuánto cuesta y dejarlo acordado antes de comer, subirse o recibir cualquier servicio.', en: 'Ask the price and agree it before eating, boarding or accepting any service.' },
  { es: 'Leer la cuenta completa antes de pagarla.', en: 'Read the whole bill before paying it.' },
  { es: 'Para las islas, salir únicamente de un muelle autorizado.', en: 'For the islands, leave only from an authorised pier.' },
  { es: 'Contratar paseos solo con operadores autorizados.', en: 'Book tours only with authorised operators.' },
  { es: 'Sacar plata en cajeros de banco y cambiar moneda en casas autorizadas.', en: 'Use bank ATMs and change money at authorised exchange offices.' },
  { es: 'No aceptar comida ni trago de desconocidos.', en: 'Don\'t accept food or drinks from strangers.' },
  { es: 'Celulares, bolsos y cámaras, siempre a la vista en la playa.', en: 'Keep phones, bags and cameras in sight on the beach.' },
  { es: 'Al apartamento solo entra gente conocida y registrada en la recepción.', en: 'Only people we know, registered at reception, come up to the apartment.' }
];
const CALLS = [
  [{ es: 'Bomberos', en: 'Fire brigade' }, { es: 'Incendios y rescates', en: 'Fire and rescue' }, '119'],
  [{ es: 'Urgencias médicas (CRUED)', en: 'Medical emergencies (CRUED)' }, { es: 'Centro regulador de urgencias', en: 'Emergency coordination centre' }, '125'],
  [{ es: 'Guardacostas', en: 'Coast Guard' }, { es: 'Emergencia en el mar. En la lancha: radio VHF, canal 16', en: 'Emergency at sea. On the boat: VHF radio, channel 16' }, '146'],
  [{ es: 'Tránsito (DATT)', en: 'Traffic (DATT)' }, { es: 'Choques y problemas en la vía', en: 'Crashes and road problems' }, '133']
];
const callRow = (n, d, tel, txt) => `<div class="sl"><div><b>${L(n)}</b><small>${L(d)}</small></div><a class="call" href="tel:${tel}">${txt || tel}</a></div>`;

/* ---------- Vistas ---------- */
const V = {};
const head = (title, sub) => `<button class="back" onclick="go('home')">${L(T.back)}</button><div class="sec-head" style="margin-top:0"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
const TILES = [
  { id: 'registro', href: 'registro/', lp: 'fotos/sala.jpg', t: { es: 'Registro adelantado', en: 'Early check-in' }, s: { es: 'Deja listos los datos que pide la recepción', en: 'Get the details reception asks for ready' }, w: true, b: { es: 'Llénalo ya', en: 'Do it now' } },
  { id: 'guia', href: 'guia/', ph: 'reloj', t: { es: 'Cartagena te cuenta', en: 'Cartagena tells you' }, s: { es: 'Audioguía: 26 historias para oír en cada lugar', en: 'Audio guide: 26 stories to hear at each place' }, w: true },
  { id: 'ciudad', ph: 'bocagrande', t: { es: 'Cartagena a tu lado', en: 'Cartagena by your side' }, s: { es: 'Tarifas, puntos de información y a quién acudir', en: 'Fares, info points and who to turn to' }, w: true, b: { es: 'Canales oficiales', en: 'Official' } },
  { id: 'plan', ph: 'murallas', t: { es: 'El plan día por día', en: 'Day-by-day plan' }, s: { es: '4 días, con horas y cómo llegar', en: '4 days, with times and directions' }, w: true },
  { id: 'stay', ph: 'aptPiscina', t: { es: 'Dónde nos quedamos', en: 'Where we\'re staying' }, s: { es: 'Fotos, piscina y qué queda cerca', en: 'Photos, pool and what\'s nearby' }, w: true },
  { id: 'nye', ph: 'fireworks', b: { es: 'El 31', en: 'NYE' }, t: { es: 'Dónde pasamos el 31', en: 'Where we spend NYE' }, s: { es: 'Fiestas con precios y calculadora', en: 'Parties with live bands and calculator' }, w: true },
  { id: 'money', ph: 'familia', t: { es: 'Cuentas del paseo', en: 'Trip money' }, s: { es: 'Gastos comunes divididos', en: 'Shared costs split' } },
  { id: 'list', ph: 'playablanca', t: { es: 'Lista para empacar', en: 'Packing list' }, s: { es: 'Que no se quede nada', en: 'Leave nothing behind' } },
  { id: 'tips', ph: 'lancha', t: { es: 'Consejos', en: 'Tips' }, s: { es: 'Temporada alta y grupo grande', en: 'High season, big group' } },
  { id: 'sos', ph: 'sanfelipe', t: { es: 'Emergencias y guía', en: 'Emergencies & guide' }, s: { es: '123 y Cartagena para Latinos', en: '123 and Cartagena for Latinos' } }
];

V.home = () => `
  <div class="hero" id="hero"><div class="dots" id="hero-dots"></div><span class="cap" id="hero-cap"></span>
    <div class="in"><span class="kicker">${L({ es: '30 de diciembre – 2 de enero', en: '30 December – 2 January' })}</span>
      <h1>${L({ es: 'Nuestro fin de año en Cartagena', en: 'Our New Year in Cartagena' })}</h1>
      <p>${L({ es: 'Todo el paseo de la familia en un solo lugar: el plan de cada día, dónde pasar el 31, las cuentas y la lista para empacar.', en: 'The whole family trip in one place: each day\'s plan, where to spend New Year\'s Eve, the money and the packing list.' })}</p></div></div>
  <div id="countdown"></div>
  <div class="live">
    <div class="lc dark"><div class="lab">${L({ es: 'Clima en Cartagena', en: 'Cartagena weather' })}</div><div class="big" id="wx-now"><span class="spin"></span></div><div class="sub" id="wx-sub"></div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Hora Colombia', en: 'Colombia time' })}</div><div class="big" id="clk">--:--</div><div class="sub" id="clk-sub"></div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Vamos', en: 'Travelling' })}</div><div class="big" id="people-n">${store.get('people', 24)}</div><div class="sub muted">${L({ es: 'personas (cámbialo en Cuentas)', en: 'people (change it in Money)' })}</div></div>
  </div>
  <div id="today-box"></div>
  <div class="ptiles">${TILES.map(s => `<button class="pt ${s.b ? 'hot' : ''} ${s.w ? 'wide' : ''}" ${s.b ? `data-badge="${esc(L(s.b))}"` : ''} ${s.lp ? `style="background-image:url(${s.lp})"` : photo(s.ph)} onclick="${s.href ? `location.href='${s.href}'` : `go('${s.id}')`}"><b>${L(s.t)}</b><small>${L(s.s)}</small></button>`).join('')}</div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Dirección del apartamento', en: 'Apartment address' })}</h3>
    <p class="small muted">${L({ es: 'Si alguien se pierde, la app lo lleva de vuelta o se la muestra a un taxista. Puedes agregarle el número de apartamento: ese cambio solo queda en tu celular.', en: 'If someone gets lost, the app takes them back or shows it to a driver. You can add the apartment number: that change stays on your phone only.' })}</p>
    <div class="row mt"><input id="my-addr" placeholder="${L({ es: 'Ej: Edificio, apartamento, calle, barrio', en: 'E.g. building, flat, street, district' })}" value="${esc(addr())}"><button class="btn red" onclick="saveAddr()">${L({ es: 'Guardar', en: 'Save' })}</button></div>
    <div class="btns"><button class="btn sm" onclick="routeHome()">${L({ es: 'Llévame a casa', en: 'Take me home' })}</button><button class="btn sm ghost" onclick="openShow()">${L({ es: 'Mostrar al taxista', en: 'Show the driver' })}</button><button class="btn sm ghost" onclick="shareApp()">${L({ es: 'Compartir la app', en: 'Share the app' })}</button><button class="btn sm red" onclick="shareAddr()">${L({ es: 'Mandar la dirección a la familia', en: 'Send the address to family' })}</button></div>
  </div>`;

V.ciudad = () => `
  ${head(L({ es: 'Cartagena a tu lado', en: 'Cartagena by your side' }), L({ es: 'Los canales de la Secretaría de Turismo para saber precios, pedir información o reclamar.', en: 'The Tourism Office channels to check prices, get information or complain.' }))}
  <div class="hero" style="min-height:220px" ${photo('coches')}><div class="in"><span class="kicker">${L({ es: 'Antes de subirse o pagar', en: 'Before you board or pay' })}</span><h1 style="font-size:2.1rem">${L({ es: 'Pregunta la tarifa oficial', en: 'Ask for the official fare' })}</h1></div></div>
  <div class="card"><h3>${L({ es: 'Chat de la ciudad por WhatsApp', en: 'City chat on WhatsApp' })}</h3>
    <p class="small">${L({ es: 'Informa tarifas de taxis y coches y recibe reportes de abusos o documentos perdidos. Toca una pregunta y sale escrita. 304 251 1127.', en: 'Gives taxi and carriage fares and takes reports of overcharging or lost documents. Tap a question and it comes pre-written in Spanish. +57 304 251 1127.' })}</p>
    <div class="btns">${CHAT_ASK.map((q, i) => linkBtn(`https://wa.me/${CHAT_WA}?text=${encodeURIComponent(q[1])}`, L(q[0]), i ? 'sm' : 'sm red')).join('')}</div></div>
  <div class="card mt2"><h3>${L({ es: 'Consulta de precios con Catalina', en: 'Check prices with Catalina' })}</h3>
    <p class="small">${L({ es: 'La asistente virtual de la Alcaldía para saber cuánto deben cobrar.', en: 'The city\'s virtual assistant, to know what things should cost.' })}</p>
    <div class="btns">${linkBtn('https://catalina.cartagena.gov.co/', L({ es: 'Abrir Catalina', en: 'Open Catalina' }), 'sm red')}</div></div>
  <div class="sec-head"><h2>${L({ es: 'Puntos de información', en: 'Information points' })}</h2></div>
  <div class="status-list">${CAT.map(c => `<div class="sl"><div><b>${L(c[0])}</b><small>${L(c[1])}</small></div><a class="call ink" href="${gmaps(c[2])}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>`).join('')}</div>
  <p class="small muted mt">${L({ es: 'El 1 de enero es festivo: confirma antes por el chat si abren.', en: '1 January is a holiday: check on the chat first whether they open.' })}</p>
  <div class="sec-head"><h2>${L({ es: 'Para que no nos tumben', en: 'So we don\'t get ripped off' })}</h2></div>
  <div class="status-list">${CARE.map((t, i) => `<div class="sl"><div>${num(L(t), i)}</div></div>`).join('')}</div>
  <div class="sec-head"><h2>${L({ es: 'Si toca reclamar', en: 'If we need to complain' })}</h2></div>
  <div class="status-list">
    ${callRow({ es: 'Policía Nacional', en: 'National Police' }, { es: 'Cobros abusivos, robo o pérdida de documentos', en: 'Overcharging, theft or lost documents' }, '123')}
    ${callRow({ es: 'Casa del Consumidor (SIC)', en: 'Consumer office (SIC)' }, { es: 'Quejas contra un negocio. 01 8000 910 165', en: 'Complaints about a business. 01 8000 910 165' }, '018000910165', L({ es: 'Llamar', en: 'Call' }))}
    <div class="sl"><div><b>${L({ es: 'Denuncia virtual', en: 'Online police report' })}</b><small>${L({ es: 'Página de la Policía', en: 'Police website' })}</small></div><a class="call ink" href="https://adenunciar.policia.gov.co/adenunciar/" target="_blank" rel="noopener">${L({ es: 'Abrir', en: 'Open' })}</a></div>
  </div>
  <div class="card mt2"><h3>${L({ es: 'Más de la Secretaría de Turismo', en: 'More from the Tourism Office' })}</h3>
    <div class="btns">${linkBtn(ATL + (LANG === 'es' ? '' : 'home/'), 'atuladocartagena.com', 'sm red')}${linkBtn(ATL + 'wp-content/uploads/2026/01/ES_CityMapCTG.pdf', L({ es: 'Mapa de la ciudad', en: 'City map' }), 'sm')}${linkBtn(ATL + 'wp-content/uploads/2025/12/canales-atencion.pdf', L({ es: 'Todos los canales', en: 'All channels' }), 'sm')}${linkBtn('https://www.visitcartagena.com.co/', 'Visit Cartagena', 'sm')}</div>
    <p class="small muted mt">${L({ es: 'Datos de atuladocartagena.com, consultados el 26 de diciembre de 2026. Esta app es de la familia, no de la Alcaldía.', en: 'Data from atuladocartagena.com, checked on 26 December 2026. This is a family app, not a city government one.' })}</p></div>`;

let dayTab = 0;
V.plan = () => `
  ${head(L({ es: 'El plan día por día', en: 'Day-by-day plan' }), L({ es: 'Horas aproximadas: se ajustan a la familia. Toca "Cómo llegar" para abrir la ruta.', en: 'Times are approximate: adjust to the family. Tap "Directions" for the route.' }))}
  <div class="tabsx" id="day-tabs">${DAYS.map((d, i) => `<button data-k="${i}" onclick="setDay(${i})">${dateShort(d.date)}</button>`).join('')}</div>
  <div id="day-body" class="mt"></div>`;
function dayBody() {
  const d = DAYS[dayTab];
  return `<div class="hero" style="min-height:200px" ${photo(d.ph)}><div class="in"><span class="kicker">${dateLong(d.date)}</span><h1 style="font-size:2.1rem">${L(d.t)}</h1></div></div>
  <div class="note ${/7 y 8, hasta|5 y 6, desde/.test(d.car.es) ? 'red' : 'ok'}" style="margin-bottom:12px"><b>${L({ es: 'Si van en carro', en: 'If you drive' })}.</b> ${L(d.car)}</div>
  <div class="rail">${d.stops.map(s => `<article class="place"><div class="ph" ${photo(s[3])}><span class="pill ${s[4] ? 'free' : 'paid'}">${s[4] ? L({ es: 'Gratis', en: 'Free' }) : L({ es: 'Con costo', en: 'Paid' })}</span></div>
    <div class="bd"><span class="small" style="color:var(--red);font-weight:800;text-transform:uppercase">${L(s[0])}</span><h3>${L(s[1])}</h3><p>${L(s[2])}</p>${s[5] ? `<div class="btns"><a class="btn sm red" href="${dir(s[5], s[6])}" target="_blank" rel="noopener">${L({ es: 'Cómo llegar', en: 'Directions' })}</a></div>` : ''}</div></article>`).join('')}</div>
  <p class="small muted mt">${L({ es: 'Desliza para ver todo el día.', en: 'Swipe to see the whole day.' })}</p>`;
}
function setDay(i) { dayTab = i; const b = $('#day-body'); if (b) { b.innerHTML = dayBody(); paintPhotos(b); } $$('#day-tabs button').forEach(x => x.classList.toggle('on', +x.dataset.k === i)); }

V.stay = () => `
  ${head(L({ es: 'Dónde nos quedamos', en: 'Where we\'re staying' }), L({ es: 'Apartamentos en Bocagrande, del 30 de diciembre al 2 de enero.', en: 'Apartments in Bocagrande, 30 December to 2 January.' }))}
  <div class="card" style="margin-bottom:16px"><h3>Apartamentos en Edificio Portofino</h3><p>Calle 10 #1-61, Local 5, Bocagrande<br>Cartagena de Indias, 130015</p>
    <div class="btns"><button class="btn sm red" onclick="routeHome()">${L({ es: 'Llévame a casa', en: 'Take me home' })}</button><button class="btn sm ghost" onclick="openShow()">${L({ es: 'Mostrar al taxista', en: 'Show the driver' })}</button><button class="btn sm ghost" onclick="shareAddr()">${L({ es: 'Mandar por WhatsApp', en: 'Send on WhatsApp' })}</button></div></div>
  <div class="rail">${STAY.map(x => `<article class="place"><div class="ph" ${photo(x[0])}></div><div class="bd"><h3>${L(x[1])}</h3><p>${L(x[2])}</p></div></article>`).join('')}</div>
  <p class="small muted mt">${L({ es: 'Desliza para ver todas las fotos. Fotos del anuncio en Booking: los apartamentos que nos toquen pueden variar.', en: 'Swipe to see every photo. Photos from the Booking listing: our apartments may differ.' })}</p>
  <div class="sec-head"><h2>${L({ es: 'Qué queda cerca', en: 'What\'s nearby' })}</h2></div>
  <div class="status-list">${NEAR.map(n => `<div class="sl"><div><b>${L(n[0])}</b><small>${L(n[1])}</small></div><a class="call ink" href="${gmaps(n[2])}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>`).join('')}</div>
  <div class="note mt2">${L({ es: 'Piscina: la abren de 9:30 a. m. a 5:30 p. m. según el anuncio. Los niños, siempre con un adulto al lado.', en: 'Pool: open 9:30 am to 5:30 pm according to the listing. Kids always with an adult beside them.' })}</div>`;

V.nye = () => `
  ${head(L({ es: 'Dónde pasamos el 31', en: 'Where we spend NYE' }), L({ es: 'Opciones con orquesta en vivo para escoger entre todos. Precios vistos el 25 de diciembre: confirma cupo antes de pagar, que quedan pocos días.', en: 'Options with live bands to choose together. Prices seen on 25 December: confirm space before paying, time is short.' }))}
  <div class="hero" style="min-height:220px" ${photo('fireworks')}><div class="in"><span class="kicker">${L({ es: 'Jueves 31 de diciembre', en: 'Thursday 31 December' })}</span><h1 style="font-size:2.2rem">${L({ es: 'La noche más esperada', en: 'The most awaited night' })}</h1><p id="nye-left"></p></div></div>
  <div class="status-list">${NYE_OPTIONS.map(o => `<div class="sl reveal" style="align-items:flex-start"><div><b>${esc(L(o.n))}</b> <span class="pill ${o.ok ? 'free' : 'paid'}">${o.ok ? L({ es: 'Confirmado 2026', en: '2026 confirmed' }) : L({ es: 'Por confirmar', en: 'To confirm' })}</span><small>${L(o.where)} · ${L(o.d)}</small><small><b>${L(o.priceNote)}</b></small>
    <div class="btns">${o.wa ? linkBtn(`https://wa.me/${o.wa}?text=${encodeURIComponent('Hola, quiero información de la fiesta de fin de año 2026 para un grupo familiar de ' + store.get('people', 24) + ' personas.')}`, L({ es: 'Preguntar por WhatsApp', en: 'Ask on WhatsApp' }), 'sm red') : ''}${o.web ? linkBtn(o.web, L({ es: 'Ver oferta', en: 'See offer' }), 'sm') : ''}${o.q ? linkBtn(gmaps(o.q), L({ es: 'Ver hotel', en: 'See hotel' }), 'sm') : ''}<button class="btn sm ghost" onclick="proposeNye('${o.id}')">${L({ es: 'Proponer a la familia', en: 'Propose to family' })}</button></div></div></div>`).join('')}</div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Calculadora del 31', en: 'NYE calculator' })}</h3>
    <div class="grid g3">
      <div><label class="f">${L({ es: 'Precio por adulto', en: 'Price per adult' })}</label><input id="n-a" type="number" min="0" step="10000" value="${store.get('nA', 2100000)}" oninput="calcNye()"></div>
      <div><label class="f">${L({ es: 'Precio por niño', en: 'Price per child' })}</label><input id="n-c" type="number" min="0" step="10000" value="${store.get('nC', 800000)}" oninput="calcNye()"></div>
      <div><label class="f">${L({ es: 'Adultos / niños', en: 'Adults / kids' })}</label><div class="row"><input id="n-na" type="number" min="0" value="${store.get('nNA', 24)}" oninput="calcNye()"><input id="n-nc" type="number" min="0" value="${store.get('nNC', 0)}" oninput="calcNye()"></div></div>
    </div>
    <div id="nye-out" class="mt"></div>
    <p class="small muted mt">${L({ es: 'Viene con los precios del Sofitel (zona Colonial). Pon cuántos son adultos y cuántos niños, y cambia los valores cuando te den otro precio.', en: 'Pre-filled with Sofitel prices (Colonial Area). Enter how many are adults and kids, and change prices when you get another quote.' })}</p>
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
    <div class="grid g2"><div><label class="f">${L({ es: '¿Cuántos vamos?', en: 'How many of us?' })}</label><input id="m-p" type="number" min="1" value="${store.get('people', 24)}" oninput="setPeople()"></div>
    <div><label class="f">${L({ es: '¿Cuántas familias?', en: 'How many families?' })}</label><input id="m-f" type="number" min="1" value="${store.get('fams', 5)}" oninput="setPeople()"></div></div>
  </div>
  <div class="card mt2 reveal">
    <h3>${L({ es: 'Agregar gasto', en: 'Add a cost' })}</h3>
    <div class="grid g2"><div><label class="f">${L({ es: 'Qué fue', en: 'What' })}</label><input id="e-t" placeholder="${L({ es: 'Ej: apartamento, mercado, lancha', en: 'E.g. apartment, groceries, boat' })}"></div>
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
  <div class="status-list mt2">${CALLS.map(c => callRow(...c)).join('')}</div>
  <div class="status-list mt2">
    <div class="sl"><div><b>Nuevo Hospital de Bocagrande</b><small>${L({ es: 'Calle 5A #6-49, Castillogrande, cerca del apartamento. 320 542 1973', en: 'Calle 5A #6-49, Castillogrande, near the apartment. +57 320 542 1973' })}</small></div><a class="call" href="tel:+573205421973">${L({ es: 'Llamar', en: 'Call' })}</a></div>
    <div class="sl"><div><b>Hospital Infantil Napoleón Franco Pareja</b><small>${L({ es: 'Urgencias para niños. Bocagrande.', en: 'Children\'s ER. Bocagrande.' })}</small></div><a class="call" href="${gmaps('Hospital Infantil Napoleón Franco Pareja Cartagena')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
    <div class="sl"><div><b>Hospital Universitario del Caribe</b><small>${L({ es: 'Urgencias 24 horas. Zaragocilla.', en: '24-hour ER. Zaragocilla.' })}</small></div><a class="call ink" href="${gmaps('Hospital Universitario del Caribe Cartagena')}" target="_blank" rel="noopener">${L({ es: 'Mapa', en: 'Map' })}</a></div>
  </div>
  <div class="card mt2 reveal"><h3>${L({ es: 'Guía completa de la ciudad', en: 'Full city guide' })}</h3><p class="small">${L({ es: 'Transcaribe, lugares, mapa, clima, cómo hablar costeño y el nuevo Gran Malecón del Mar.', en: 'Transcaribe, places, map, weather, how to speak costeño and the new Gran Malecón del Mar.' })}</p><div class="btns">${linkBtn(GUIA, 'Cartagena para Latinos', 'red')}</div></div>
  <div class="btns"><button class="btn block" onclick="go('ciudad')">${L({ es: 'Tarifas oficiales, información y reclamos', en: 'Official fares, information and complaints' })}</button></div>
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
    html = `<div class="alert" onclick="go('plan')"><div><span class="kicker" style="background:#fff;color:var(--red)">${L({ es: 'Cuenta regresiva', en: 'Countdown' })}</span><b>${L({ es: 'Falta poco para Cartagena', en: 'Cartagena is almost here' })}</b><div class="small" style="opacity:.92;margin-top:4px">${L({ es: 'Nos vemos allá el miércoles 30 de diciembre. Toca para ver el plan.', en: 'We\'ll be there on Wednesday 30 December. Tap to see the plan.' })}</div></div>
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
  const list = store.get('exp', []), p = store.get('people', 24), f = store.get('fams', 5);
  const tot = list.reduce((s, x) => s + x[1], 0);
  o.innerHTML = `<div class="live" style="margin-top:0"><div class="lc dark"><div class="lab">${L({ es: 'Total gastos comunes', en: 'Total shared costs' })}</div><div class="big">${cop(tot)}</div></div>
    <div class="lc sea"><div class="lab">${L({ es: 'Por persona', en: 'Per person' })}</div><div class="big">${cop(tot / p)}</div><div class="sub">${p} ${L({ es: 'personas', en: 'people' })}</div></div>
    <div class="lc c3"><div class="lab">${L({ es: 'Por familia', en: 'Per family' })}</div><div class="big">${cop(tot / f)}</div><div class="sub muted">${f} ${L({ es: 'familias', en: 'families' })}</div></div></div>
    <div class="status-list mt">${list.length ? list.map((x, i) => `<div class="sl"><div><b>${esc(x[0])}</b></div><div class="row"><b>${cop(x[1])}</b><button class="btn sm ghost" onclick="delExp(${i})">${L({ es: 'Quitar', en: 'Remove' })}</button></div></div>`).join('') : `<div class="note">${L({ es: 'Todavía no hay gastos. Agrega el apartamento, el mercado, la lancha y la fiesta del 31.', en: 'No costs yet. Add the apartment, groceries, boat and NYE party.' })}</div>`}</div>
    ${list.length ? `<div class="btns"><button class="btn red" onclick="shareExp()">${L({ es: 'Mandar cuentas por WhatsApp', en: 'Send totals on WhatsApp' })}</button></div>` : ''}`;
}
function shareExp() {
  const list = store.get('exp', []), p = store.get('people', 24), f = store.get('fams', 5), tot = list.reduce((s, x) => s + x[1], 0);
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
const mapHome = () => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent((store.get('addr', '') || HOUSE_MAP) + ', Cartagena, Colombia');
function routeHome() { open(mapHome(), '_blank', 'noopener'); }
function shareAddr() {
  open('https://wa.me/?text=' + encodeURIComponent(L({ es: 'Familia, aquí nos quedamos en Cartagena: ', en: 'Family, this is where we are staying in Cartagena: ' }) + addr() + '. ' + L({ es: 'Cómo llegar: ', en: 'Directions: ' }) + mapHome()), '_blank', 'noopener');
}
function readAddrLink() {
  if (!location.hash.startsWith('#casa=')) return false;
  let a = ''; try { a = decodeURIComponent(location.hash.slice(6)).trim().slice(0, 200); } catch (e) {}
  history.replaceState(null, '', location.pathname);
  const old = store.get('addr', '');
  if (a && a !== old && confirm(L({ es: '¿Guardar esta dirección del apartamento?', en: 'Save this apartment address?' }) + '\n\n' + a)) { store.set('addr', a); toast(L({ es: 'Dirección guardada', en: 'Address saved' })); }
  return true;
}
function openShow() {
  const a = addr();
  $('#show-big').innerHTML = 'Buenas, por favor llévenos a esta dirección:<br><span class="small muted" style="font-family:Barlow">Please take us to this address:</span>';
  $('#show-addr').textContent = a; $('#showcard').classList.add('on');
}
function shareApp() {
  const url = location.origin + location.pathname, text = L({ es: 'Familia, aquí está todo el plan del paseo a Cartagena:', en: 'Family, here\'s the whole Cartagena trip plan:' });
  if (navigator.share) navigator.share({ title: L(T.appName), text, url }).catch(() => {});
  else open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
}

/* ---------- Hero ---------- */
const HERO = ['aptPiscina', 'murallas', 'rosario', 'fireworks', 'getsemani', 'malecon', 'playablanca'];
let heroI = 0, heroTimer = null;
function heroSetup() {
  const h = $('#hero'); if (!h) return;
  const ready = HERO.filter(k => PHOTO_CACHE[k]);
  if (!ready.length || h.dataset.n == ready.length) return;
  h.dataset.n = ready.length; $$('.slide', h).forEach(s => s.remove());
  ready.forEach((k, i) => { const s = document.createElement('div'); s.className = 'slide' + (i === 0 ? ' on' : ''); s.style.backgroundImage = `url("${PHOTO_CACHE[k]}")`; h.prepend(s); });
  $('#hero-dots').innerHTML = ready.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  const cap = $('#hero-cap'); if (cap) cap.textContent = L({ es: 'Fotos: Wikimedia Commons y Booking', en: 'Photos: Wikimedia Commons and Booking' });
  heroI = 0; clearInterval(heroTimer);
  if (ready.length > 1) heroTimer = setInterval(() => {
    const order = $$('#hero .slide').reverse(); if (!order.length) return;
    order[heroI].classList.remove('on'); heroI = (heroI + 1) % order.length; order[heroI].classList.add('on');
    $$('#hero-dots i').forEach((d, i) => d.classList.toggle('on', i === heroI));
  }, 6000);
}

/* ---------- Render y navegación ---------- */
const VIEWS = ['home', 'ciudad', 'plan', 'stay', 'nye', 'money', 'list', 'tips', 'sos'];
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
window.addEventListener('hashchange', () => { if (readAddrLink()) { render(); go('stay'); return; } go(location.hash.slice(1) || 'home'); });
const cameWithAddr = readAddrLink();
current = cameWithAddr ? 'stay' : VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
render();
$$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === current));
setTimeout(() => $('#splash').classList.add('off'), 900);
loadWeather();
loadPhotos().then(() => paintPhotos());
setInterval(() => { tickClock(); renderCountdown(); }, 30000);
setInterval(() => { buildTicker(); renderToday(); }, 300000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tickClock(); renderCountdown(); renderToday(); buildTicker(); loadWeather(); } });
