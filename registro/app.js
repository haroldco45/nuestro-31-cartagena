/* Registro adelantado — Vibras Positivas HM. Los datos viven solo en este celular; no hay servidor ni analítica. */
'use strict';
const KEY = 'registro31', WA = '573117700431', URL_APP = 'https://nuestro-31-cartagena.netlify.app/registro/';
const IN = '2026-12-30', OUT = '2027-01-02', PURGE = Date.parse('2027-01-06T00:00:00-05:00'), HEAD = 'REGISTRO DE HUÉSPEDES';
const $ = s => document.querySelector(s), main = $('#main'), dlg = $('#dlg');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), b => b.toString(36).padStart(2, '0')).join('').toUpperCase();
const blank = () => ({ fam: { code: rid(), name: '', phone: '', email: '', city: '', addr: '', from: '', reason: 'Vacaciones', arrive: IN, leave: OUT, hour: '', plate: '' }, people: [], group: {}, apt: '', total: 24, place: '', ck: {} });
let S = blank();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { S = { ...S, ...o, fam: { ...S.fam, ...o.fam } }; } } catch (e) {}
let purged = false;
if (Date.now() > PURGE && (S.people.length || Object.keys(S.group).length)) { S = blank(); purged = true; }
let warned = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!warned) { warned = true; toast(T('Este navegador no deja guardar. Abre el enlace en Chrome o Safari.', 'This browser can’t save. Open the link in Chrome or Safari.')); } } };
if (purged) save();
let EN = false; try { EN = (localStorage.getItem(KEY + 'l') || (navigator.language || 'es').slice(0, 2)) === 'en'; } catch (e) {}
const T = (es, en) => EN ? en : es;
const TYPES = { CC: ['Cédula de ciudadanía', 'Colombian ID card (adult)'], TI: ['Tarjeta de identidad', 'Colombian ID card (minor)'], RC: ['Registro civil', 'Birth certificate'], PA: ['Pasaporte', 'Passport'], CE: ['Cédula de extranjería', 'Foreigner ID'], PPT: ['PPT', 'PPT permit'] };
const REASONS = { 'Vacaciones': 'Vacation', 'Visita a familiares': 'Visiting family', 'Trabajo': 'Work', 'Salud': 'Health', 'Otro': 'Other' };
const SEX = { F: ['Femenino', 'Female'], M: ['Masculino', 'Male'], X: ['Otro', 'Other'] };

/* ---------- Reglas ---------- */
const bd = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return null; const d = new Date(+m[3], m[2] - 1, +m[1]); return d.getDate() == m[1] && d.getMonth() == m[2] - 1 && +m[3] > 1900 && d <= new Date() ? d : null; };
const age = p => { const b = bd(p.b); if (!b) return null; const [y, m, d] = (S.fam.arrive || IN).split('-').map(Number); return y - b.getFullYear() - ((m - 1 < b.getMonth() || (m - 1 === b.getMonth() && d < b.getDate())) ? 1 : 0); };
const minor = p => { const a = age(p); return a !== null && a < 18; };
const dmy = s => (s || '').split('-').reverse().join('/');
const iso = s => /^\d{2}\/\d{2}\/\d{4}$/.test(s) ? s.split('/').reverse().join('-') : '';
function missP(p) {
  const e = {};
  if (!p.n?.trim()) e.n = T('Faltan los nombres', 'First name missing');
  if (!p.a?.trim()) e.a = T('Faltan los apellidos', 'Last name missing');
  if (!p.t) e.t = T('Elige el tipo de documento', 'Choose the ID type');
  if (!p.d) e.d = T('Falta el número', 'Number missing');
  else if (['CC', 'TI'].includes(p.t) && !/^\d{5,11}$/.test(p.d)) e.d = T('Revisa el número: solo dígitos, entre 5 y 11', 'Check the number: digits only, 5 to 11');
  if (!bd(p.b)) e.b = T('Escribe la fecha así: 05/08/1990', 'Write it as day/month/year: 05/08/1990');
  else if (p.t === 'CC' && age(p) < 18) e.t = T('Por la fecha de nacimiento es menor de edad: no lleva cédula', 'Birth date says this is a minor: can’t have a cédula');
  else if (p.t === 'TI' && age(p) >= 18) e.t = T('Al llegar ya tiene 18: lleva cédula o su contraseña', 'Will be 18 on arrival: needs the cédula or its receipt');
  if (!p.g) e.g = T('Elige una opción', 'Choose one');
  if (!p.c?.trim()) e.c = T('Falta la nacionalidad', 'Nationality missing');
  if (minor(p)) { if (!p.w) e.w = T('Elige con quién viaja', 'Choose who they travel with'); if (!p.r?.trim()) e.r = T('Falta el adulto responsable', 'Responsible adult missing'); if (p.w === 'otro' && !p.k?.trim()) e.k = T('Falta el parentesco', 'Relationship missing'); }
  return e;
}
const FREQ = { name: ['Nombre de la familia', 'Family name'], phone: ['Celular', 'Mobile'], city: ['Ciudad donde viven', 'Home city'], addr: ['Dirección de la casa', 'Home address'], from: ['Ciudad de donde salen', 'City you travel from'], arrive: ['Día de llegada', 'Arrival day'], leave: ['Día de salida', 'Departure day'] };
const missF = f => Object.keys(FREQ).filter(k => !String(f[k] || '').trim());
const full = p => `${p.n || ''} ${p.a || ''}`.trim() || T('Sin nombre', 'No name');

/* ---------- Mensaje: legible para la recepción y también lo lee la app ---------- */
const clean = s => String(s || '').replace(/[\r\n*_~]+/g, ' ').trim();
function msg(f, ps) {
  const L = [`*${HEAD}*`, `CÓDIGO: ${f.code}`, `FAMILIA: ${clean(f.name)}`, `CELULAR: ${clean(f.phone)}`];
  if (f.email) L.push(`CORREO: ${f.email.trim()}`);
  L.push(`RESIDENCIA: ${clean(f.city)}`, `DIRECCIÓN: ${clean(f.addr)}`, `PROCEDENCIA: ${clean(f.from)}`, `MOTIVO: ${f.reason}`, `LLEGADA: ${dmy(f.arrive)}${f.hour ? ' ' + f.hour : ''}`, `SALIDA: ${dmy(f.leave)}`);
  if (f.plate) L.push(`PLACA: ${clean(f.plate)}`);
  ps.forEach((p, i) => {
    L.push('', `*HUÉSPED ${i + 1}*${i ? '' : ' (titular)'}`, `NOMBRES: ${clean(p.n)}`, `APELLIDOS: ${clean(p.a)}`, `DOCUMENTO: ${p.t} ${p.d}`, `NACIMIENTO: ${p.b}`, `SEXO: ${p.g}`, `NACIONALIDAD: ${clean(p.c)}`);
    if (minor(p)) L.push(`MENOR VIAJA CON: ${p.w === 'otro' ? 'otro adulto' : 'padre o madre'}`, `RESPONSABLE: ${clean(p.r)}`, ...(p.w === 'otro' ? [`PARENTESCO: ${clean(p.k)}`] : []));
  });
  return L.join('\n') + '\n\nFIN DEL REGISTRO';
}
function parse(txt) {
  return txt.replace(/[*\u200e\u200f\u202a-\u202e]/g, '').split(HEAD).slice(1).map(b => {
    b = b.split('FIN DEL REGISTRO')[0];
    const f = {}, people = []; let p = null;
    for (const raw of b.split(/\r?\n/)) {
      const l = raw.trim(); if (/^HUÉSPED \d+/.test(l)) { people.push(p = { id: rid() }); continue; }
      const m = /^([A-ZÁÉÍÓÚÑ ]+):\s*(.*)$/.exec(l); if (!m) continue;
      const v = m[2].trim().slice(0, 160);
      const fk = { 'CÓDIGO': 'code', FAMILIA: 'name', CELULAR: 'phone', CORREO: 'email', RESIDENCIA: 'city', 'DIRECCIÓN': 'addr', PROCEDENCIA: 'from', MOTIVO: 'reason', PLACA: 'plate' }[m[1]];
      const pk = { NOMBRES: 'n', APELLIDOS: 'a', NACIMIENTO: 'b', SEXO: 'g', NACIONALIDAD: 'c', RESPONSABLE: 'r', PARENTESCO: 'k' }[m[1]];
      if (!p) { if (fk) f[fk] = v; else if (m[1] === 'LLEGADA') { const [d, ...h] = v.split(' '); f.arrive = iso(d); f.hour = h.join(' '); } else if (m[1] === 'SALIDA') f.leave = iso(v); }
      else if (pk) p[pk] = v;
      else if (m[1] === 'DOCUMENTO') { const [t, ...d] = v.split(' '); p.t = t; p.d = d.join(' '); }
      else if (m[1] === 'MENOR VIAJA CON') p.w = v === 'otro adulto' ? 'otro' : 'padres';
    }
    return f.code && /^[A-Z0-9]{4,12}$/.test(f.code) && people.length ? { fam: f, people } : null;
  }).filter(Boolean);
}
const groups = () => { const g = Object.values(S.group).filter(x => x.fam.code !== S.fam.code); if (S.people.length) g.unshift({ fam: S.fam, people: S.people, apt: S.apt, mine: true }); return g; };

/* ---------- Utilidades de pantalla ---------- */
let tt; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3800); }
const field = (k, lab, val, o = {}) => `<label class="f ${o.err ? 'bad' : ''}"><span>${lab}</span>${o.opts ? `<select data-k="${k}">${o.opts.map(([v, t]) => `<option value="${esc(v)}" ${v === (val || '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : `<input data-k="${k}" value="${esc(val)}" ${o.a || ''}>`}${o.err ? `<small class="err">${o.err}</small>` : ''}${o.h ? `<small>${o.h}</small>` : ''}</label>`;
const waOpen = (t, to = '') => { const w = window.open(`https://wa.me/${to}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); };
async function copy(t) { try { await navigator.clipboard.writeText(t); toast(T('Copiado', 'Copied')); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); toast(ok ? T('Copiado', 'Copied') : T('No se pudo copiar', 'Couldn’t copy')); } }
const shareText = async t => { if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; } } waOpen(t); };
const openDlg = (title, html) => { dlg.innerHTML = `<div class="dh"><h3>${title}</h3><button data-act="close">${T('Cerrar', 'Close')}</button></div><div class="db">${html}</div>`; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };

/* ---------- Vistas ---------- */
let tab = 'familia', tried = false;
const V = {
  familia() {
    const f = S.fam, mf = tried ? missF(f) : [], e = k => mf.includes(k) ? T('Falta este dato', 'This is missing') : '';
    const F = (k, a, o = {}) => field(k, T(...FREQ[k]), f[k], { a, err: e(k), ...o });
    return `<section><h2>${T('Quiénes vienen', 'Who’s coming')}</h2><p>${T('Agrega a cada persona, incluidos los bebés. La primera queda como titular.', 'Add every person, babies included. The first one is the main guest.')}</p>
    ${S.people.length ? `<ul class="ps">${S.people.map((p, i) => { const n = Object.keys(missP(p)).length; return `<li><button class="p" data-act="edit" data-i="${i}"><b>${esc(full(p))}</b><small>${i ? '' : T('Titular. ', 'Main guest. ')}${p.t ? esc(p.t + ' ' + (p.d || '')) : ''}${age(p) !== null ? `, ${age(p)} ${T('años', 'yrs')}` : ''}</small><span class="st ${n ? 'no' : ''}">${n ? T(n === 1 ? 'Falta 1 dato' : `Faltan ${n} datos`, `${n} missing`) : T('Completo', 'Complete')}</span></button></li>`; }).join('')}</ul>` : ''}
    <button class="btn ${S.people.length ? 'line' : ''}" data-act="add">${S.people.length ? T('Agregar otra persona', 'Add another person') : T('Agregar la primera persona', 'Add the first person')}</button></section>
    <section id="ffam"><h2>${T('Datos de la familia', 'Family details')}</h2><p>${T('Se llenan una sola vez y sirven para todos.', 'Fill them once; they apply to everyone.')}</p>
    ${F('name', `autocomplete="off" placeholder="${T('Ej.: Marín González', 'E.g. Marín González')}"`)}
    <div class="two">${F('phone', 'type="tel" inputmode="tel" autocomplete="tel"')}${field('email', T('Correo (opcional)', 'Email (optional)'), f.email, { a: 'type="email" autocomplete="email"' })}</div>
    <div class="two">${F('city', 'autocomplete="address-level2"')}${F('from', '')}</div>
    ${F('addr', 'autocomplete="street-address"')}
    <div class="two">${F('arrive', 'type="date"')}${F('leave', 'type="date"')}</div>
    <div class="two">${field('hour', T('Hora aproximada', 'Approx. time'), f.hour, { a: 'type="time"' })}${field('plate', T('Placa del carro', 'Car plate'), f.plate, { a: 'autocapitalize="characters" maxlength="10"', h: T('Si vienen en carro', 'If you drive') })}</div>
    ${field('reason', T('Motivo del viaje', 'Reason for travel'), f.reason, { opts: Object.entries(REASONS).map(([k, v]) => [k, T(k, v)]) })}</section>
    <section><h2>${T('Enviar', 'Send')}</h2><p>${T('Se abre WhatsApp con todo escrito y Harold lo reúne para la recepción.', 'WhatsApp opens with everything written and Harold gathers it for reception.')}</p>
    <div id="faltan"></div>
    <button class="btn sol" data-act="send">${T('Enviar a Harold por WhatsApp', 'Send to Harold on WhatsApp')}</button>
    <button class="btn line" data-act="show">${T('Mostrar en la recepción', 'Show at reception')}</button>
    <button class="link" data-act="wipe">${T('Borrar mis datos de este celular', 'Delete my data from this phone')}</button></section>`;
  },
  documentos() {
    const rows = [];
    S.people.forEach(p => {
      const N = esc(full(p));
      if (minor(p)) {
        rows.push([p.id + 'd', N, (p.t === 'PA' || p.t === 'CE' || p.t === 'PPT') ? T(`${TYPES[p.t][0]}, original`, `Original ${TYPES[p.t][1]}`) : age(p) >= 7 ? T('Tarjeta de identidad original', 'Original tarjeta de identidad') : T('Registro civil de nacimiento', 'Birth certificate')]);
        if (p.t !== 'RC') rows.push([p.id + 'r', N, T('Copia del registro civil, que muestra quiénes son los padres', 'Copy of the birth certificate, which names the parents')]);
        if (p.w === 'otro') rows.push([p.id + 'a', N, T('Autorización escrita de los padres, autenticada en notaría, con copia de sus cédulas', 'Written, notarized permission from the parents, with copies of their IDs')]);
      } else rows.push([p.id + 'd', N, p.t && p.t !== 'CC' ? T(`${TYPES[p.t]?.[0]}, original`, `Original ${TYPES[p.t]?.[1]}`) : T('Cédula original, en la mano y no en la maleta', 'Original ID card, in hand and not in the suitcase')]);
    });
    const gen = [['reserva', T('Confirmación de la reserva', 'Booking confirmation'), T('En el celular o impresa', 'On the phone or printed')], ['manilla', T('Plata para manillas', 'Money for wristbands'), T('Varios edificios de Cartagena cobran manilla por persona. Pregunten antes si aquí aplica y cuánto vale.', 'Several Cartagena buildings charge a wristband per person. Ask beforehand whether it applies here and the cost.')], ['carro', T('Placa y cupo de parqueadero', 'Car plate and parking spot'), T('Confirmen cuántos carros reciben', 'Confirm how many cars they take')]];
    const ck = ([k, a, b]) => `<label class="ck"><input type="checkbox" data-ck="${k}" ${S.ck[k] ? 'checked' : ''}><span><b>${a}</b><br>${b}</span></label>`;
    const solo = S.people.filter(p => minor(p) && p.w === 'otro');
    return `<section><h2>${T('Qué llevar en la mano', 'What to have in hand')}</h2><p>${T('Adelantar los datos no reemplaza el documento: en la recepción lo piden en físico.', 'Sending the data does not replace the ID: reception asks for the physical document.')}</p>
    ${rows.length ? rows.map(ck).join('') : `<div class="box"><p>${T('Agrega a tu familia y aquí sale la lista de cada persona.', 'Add your family and each person’s list appears here.')}</p></div>`}</section>
    <section><h2>${T('Para todos', 'For everyone')}</h2>${gen.map(ck).join('')}</section>
    <section><h2>${T('Niños sin papá ni mamá en el paseo', 'Children travelling without a parent')}</h2>
    <div class="box w1"><p>${T('Si un menor viaja con abuelos, tíos u otra persona, los alojamientos suelen exigir autorización de los padres autenticada en notaría. Háganla el lunes 28 o martes 29 de diciembre.', 'If a minor travels with grandparents, relatives or others, lodgings usually require notarized permission from the parents. Get it done Monday 28 or Tuesday 29 December.')}</p><p>${T('Pregunten al anfitrión si tiene un formato propio antes de ir a la notaría.', 'Ask the host whether they have their own form before going to the notary.')}</p></div>
    ${solo.map(p => `<button class="btn line" data-act="carta" data-id="${esc(p.id)}">${T('Imprimir modelo de carta de', 'Print sample letter for')} ${esc(p.n)}</button>`).join('')}</section>`;
  },
  grupo() {
    const g = groups(), all = g.flatMap(x => x.people), kids = all.filter(minor).length, tot = +S.total || 24;
    return `<section><h2>${T('El grupo completo', 'The whole group')}</h2><p>${T('Esta parte es para quien organiza. Solo muestra lo que se haya pegado en este celular.', 'This part is for the organizer. It only shows what was pasted on this phone.')}</p>
    <div class="count"><b>${all.length}</b><span>${T(`de ${tot} personas`, `of ${tot} people`)}${all.length ? `<br>${all.length - kids} ${T('adultos', 'adults')}, ${kids} ${T('menores', 'minors')}` : ''}</span></div><div class="bar"><i style="width:${Math.min(100, all.length / tot * 100)}%"></i></div>
    ${all.length > tot ? `<p class="err">${T('Hay más personas de las previstas. Revisa el total o si alguien está repetido.', 'More people than expected. Check the total or duplicates.')}</p>` : ''}
    <button class="btn line" data-act="invite">${T('Pedir los datos a la familia', 'Ask the family for their data')}</button></section>
    <section><h2>${T('Agregar lo que llega por WhatsApp', 'Add what arrives on WhatsApp')}</h2><p>${T('Mantén presionado el mensaje, cópialo y pégalo aquí. Puedes pegar varios juntos.', 'Press and hold the message, copy it and paste it here. You can paste several together.')}</p>
    <textarea id="paste" aria-label="${T('Mensajes recibidos', 'Received messages')}"></textarea><button class="btn" data-act="import">${T('Agregar al grupo', 'Add to the group')}</button></section>
    <section><h2>${T('Familias', 'Families')}</h2>${g.length ? g.map(x => { const n = x.people.reduce((a, p) => a + Object.keys(missP(p)).length, 0) + missF(x.fam).length; return `<div class="fam"><h3>${esc(x.fam.name || T('Mi familia', 'My family'))}</h3>${n ? `<p class="err">${T('Le faltan datos', 'Data missing')}</p>` : ''}<ol>${x.people.map(p => `<li>${esc(full(p))}${minor(p) ? ` (${age(p)} ${T('años', 'yrs')})` : ''}</li>`).join('')}</ol>${field('apt:' + x.fam.code, T('Apartamento', 'Apartment'), x.apt, { a: 'maxlength="20" placeholder="' + T('Número, cuando lo sepan', 'Number, once you know it') + '"' })}${x.mine ? '' : `<button class="link" data-act="del" data-c="${esc(x.fam.code)}">${T('Quitar del grupo', 'Remove from group')}</button>`}</div>`; }).join('') : `<div class="box"><p>${T('Todavía no hay familias. Empieza por la tuya en «Mi familia».', 'No families yet. Start with yours in “My family”.')}</p></div>`}
    <div class="two">${field('total', T('Total de personas', 'Total people'), S.total, { a: 'type="number" inputmode="numeric" min="1" max="99"' })}${field('place', T('Edificio (opcional)', 'Building (optional)'), S.place, { a: 'maxlength="60"' })}</div></section>
    <section><h2>${T('Entregar a la recepción', 'Hand over to reception')}</h2><p>${T('El listado sale en español y ordenado por apartamento.', 'The list comes out in Spanish, sorted by apartment.')}</p>
    <button class="btn sol" data-act="gsend">${T('Enviar listado', 'Send the list')}</button><button class="btn line" data-act="gprint">${T('Imprimir o guardar en PDF', 'Print or save as PDF')}</button><button class="btn line" data-act="gshow">${T('Mostrar en pantalla', 'Show on screen')}</button></section>`;
  }
};
function draw(top) {
  document.documentElement.lang = EN ? 'en' : 'es';
  $('#h1').textContent = T('Lleguen con el registro hecho', 'Arrive already registered');
  $('#lead').textContent = T('Adelanten hoy los datos que pide la recepción. Cartagena, 30 de diciembre al 2 de enero.', 'Fill in today what reception will ask for. Cartagena, 30 December to 2 January.');
  $('#priv').textContent = T('Los datos se guardan solo en este celular y salen únicamente cuando tú los envías por WhatsApp. Al abrir la app después del 5 de enero se borran solos.', 'Data stays on this phone and leaves only when you send it on WhatsApp. It is erased when the app is opened after 5 January.');
  document.querySelectorAll('[data-lang]').forEach(b => { const on = (b.dataset.lang === 'en') === EN; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('#tabs').innerHTML = [['familia', 'Mi familia', 'My family'], ['documentos', 'Documentos', 'Documents'], ['grupo', 'Grupo', 'Group']].map(([k, a, b]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}" ${k === tab ? 'aria-current="page"' : ''}>${T(a, b)}</button>`).join('');
  main.innerHTML = V[tab]();
  if (top) { const y = $('#hero').offsetHeight; if (scrollY > y) scrollTo(0, y); }
}

/* ---------- Editor de persona ---------- */
let P = null, PI = -1, PT = false;
function editor(keep) {
  const y = dlg.scrollTop, e = PT ? missP(P) : {}, k = minor(P), F = (id, l, o = {}) => field(id, l, P[id], { ...o, err: e[id] });
  openDlg(PI < 0 ? T('Nueva persona', 'New person') : esc(full(P)), `
  ${F('n', T('Nombres', 'First names'), { a: 'autocomplete="off" autocapitalize="words"', h: T('Como aparecen en el documento', 'As shown on the ID') })}${F('a', T('Apellidos', 'Last names'), { a: 'autocomplete="off" autocapitalize="words"' })}
  ${F('b', T('Fecha de nacimiento', 'Date of birth'), { a: 'inputmode="numeric" maxlength="10" placeholder="' + T('día/mes/año', 'day/month/year') + '"' })}
  ${F('t', T('Tipo de documento', 'ID type'), { opts: [['', T('Elegir', 'Choose')], ...Object.entries(TYPES).map(([a, b]) => [a, T(...b)])] })}${F('d', T('Número de documento', 'ID number'), { a: 'autocomplete="off"' + (['PA'].includes(P.t) ? ' autocapitalize="characters"' : ' inputmode="numeric"') })}
  <div class="two">${F('g', T('Sexo', 'Sex'), { opts: [['', T('Elegir', 'Choose')], ...Object.entries(SEX).map(([a, b]) => [a, T(...b)])] })}${F('c', T('Nacionalidad', 'Nationality'))}</div>
  ${k ? `<div class="box w1"><p><b>${T('Es menor de edad', 'This is a minor')}</b></p>${F('w', T('Viaja con', 'Travels with'), { opts: [['', T('Elegir', 'Choose')], ['padres', T('Su papá o su mamá', 'A parent')], ['otro', T('Otro adulto', 'Another adult')]] })}${F('r', T('Nombre del adulto responsable', 'Responsible adult’s name'))}${P.w === 'otro' ? F('k', T('Parentesco con el menor', 'Relationship to the minor')) + `<p>${T('Necesita autorización autenticada de los padres. La carta está en «Documentos».', 'Needs notarized permission from the parents. The letter is in “Documents”.')}</p>` : ''}</div>` : ''}
  <button class="btn sol" data-act="psave">${T('Guardar', 'Save')}</button>
  ${PT && Object.keys(e).length ? `<button class="btn line" data-act="plater">${T('Guardar así y completar después', 'Save as is and finish later')}</button>` : ''}
  ${PI > 0 && age(P) >= 18 ? `<button class="btn line" data-act="ptit">${T('Dejar como titular', 'Make main guest')}</button>` : ''}${PI >= 0 ? `<button class="link" data-act="pdel">${T('Quitar a esta persona', 'Remove this person')}</button>` : ''}`);
  if (keep) dlg.scrollTop = y;
}
function pstore() { if (PI < 0) S.people.push(P); else S.people[PI] = P; save(); dlg.close(); draw(); toast(T('Guardado en este celular', 'Saved on this phone')); }

/* ---------- Hojas ---------- */
const docT = p => (TYPES[p.t]?.[0] || p.t || '') + ' ' + (p.d || '');
function screen(gs) {
  openDlg(T('Para la recepción', 'For reception'), gs.map(x => `<div style="padding-top:16px"><h2>${esc(x.fam.name || 'Familia')}${x.apt ? ', apto. ' + esc(x.apt) : ''}</h2><p>${esc([x.fam.phone, x.fam.email, x.fam.addr, x.fam.city].filter(Boolean).join(', '))}</p><p>Viene de ${esc(x.fam.from)}. Llega ${dmy(x.fam.arrive)}, sale ${dmy(x.fam.leave)}. Motivo: ${esc(x.fam.reason)}.${x.fam.plate ? ' Placa ' + esc(x.fam.plate) + '.' : ''}</p>${x.people.map((p, i) => `<div class="rec"><h3>${esc(full(p))}${i ? '' : ' (titular)'}</h3><div>${esc(TYPES[p.t]?.[0] || '')}</div><div class="num">${esc(p.d)}</div><div>Nació ${esc(p.b)}${age(p) !== null ? ` (${age(p)} años)` : ''}. ${esc(SEX[p.g]?.[0] || '')}. ${esc(p.c)}.</div>${minor(p) ? `<div>Responsable: ${esc(p.r)}${p.w === 'otro' ? `, ${esc(p.k)}` : ', padre o madre'}</div>` : ''}</div>`).join('')}</div>`).join(''));
}
const byApt = () => groups().slice().sort((a, b) => (a.apt || 'zz').localeCompare(b.apt || 'zz', 'es', { numeric: true }));
function listText() {
  const g = byApt(), all = g.flatMap(x => x.people), k = all.filter(minor).length; let n = 0;
  return [`*LISTADO DE HUÉSPEDES*${S.place ? '\n' + clean(S.place) : ''}`, `${all.length} personas: ${all.length - k} adultos y ${k} menores`, ...g.map(x => [`\n*Familia ${clean(x.fam.name)}${x.apt ? ' - Apto. ' + clean(x.apt) : ''}*`, `Cel. ${clean(x.fam.phone)}${x.fam.email ? ', ' + x.fam.email : ''}`, `${clean(x.fam.addr)}, ${clean(x.fam.city)}`, `Viene de ${clean(x.fam.from)}. Motivo: ${x.fam.reason}`, `Llega ${dmy(x.fam.arrive)}${x.fam.hour ? ' ' + x.fam.hour : ''}, sale ${dmy(x.fam.leave)}${x.fam.plate ? '. Placa ' + clean(x.fam.plate) : ''}`, ...x.people.map(p => `${++n}. ${clean(full(p))}, ${p.t} ${p.d}, nació ${p.b}, ${p.g}, ${clean(p.c)}${minor(p) ? ` (${age(p)} años, responsable: ${clean(p.r)}${p.w === 'otro' ? ', ' + clean(p.k) : ''})` : ''}`)].join('\n'))].join('\n');
}
function doPrint(h) { $('#print').innerHTML = h; if (dlg.open) dlg.close(); setTimeout(() => print(), 80); }
function printList() {
  const g = byApt(), all = g.flatMap(x => x.people), k = all.filter(minor).length; let n = 0;
  doPrint(`<h1>Listado de huéspedes</h1><p>${S.place ? esc(S.place) + '. ' : ''}${all.length} personas: ${all.length - k} adultos y ${k} menores.</p>` + g.map(x => `<h2>Familia ${esc(x.fam.name)}${x.apt ? ', apartamento ' + esc(x.apt) : ''}</h2><p>Celular ${esc(x.fam.phone)}${x.fam.email ? ', ' + esc(x.fam.email) : ''}. Residencia: ${esc(x.fam.addr)}, ${esc(x.fam.city)}. Procedencia: ${esc(x.fam.from)}. Motivo: ${esc(x.fam.reason)}. Llegada ${dmy(x.fam.arrive)} ${esc(x.fam.hour)}, salida ${dmy(x.fam.leave)}.${x.fam.plate ? ' Placa ' + esc(x.fam.plate) + '.' : ''}</p><table><tr><th>N.º</th><th>Nombres y apellidos</th><th>Documento</th><th>Nacimiento</th><th>Sexo</th><th>Nacionalidad</th><th>Responsable (menores)</th></tr>${x.people.map((p, i) => `<tr><td>${++n}</td><td>${esc(full(p))}${i ? '' : ' (titular)'}</td><td>${esc(docT(p))}</td><td>${esc(p.b)}${age(p) !== null ? ` (${age(p)})` : ''}</td><td>${esc(p.g)}</td><td>${esc(p.c)}</td><td>${minor(p) ? esc(p.r) + (p.w === 'otro' ? ', ' + esc(p.k) : ', padre o madre') : ''}</td></tr>`).join('')}</table>`).join(''));
}
function carta(p) {
  const l = '_'.repeat(34);
  doPrint(`<div class="carta"><p>Ciudad y fecha: ${l}</p><p>Señores<br>${S.place ? esc(S.place) : l}<br>Cartagena de Indias</p><p><b>Asunto: autorización de alojamiento de un menor de edad</b></p><p>Nosotros, ${l} y ${l}, identificados como aparece al pie de nuestras firmas, en calidad de padres del menor <b>${esc(full(p))}</b>, identificado con ${esc(docT(p))}, nacido el ${esc(p.b)}, autorizamos que se aloje con <b>${esc(p.r)}</b> (${esc(p.k)}), con documento de identidad N.º ${l}, desde el ${dmy(S.fam.arrive)} hasta el ${dmy(S.fam.leave)}, quien responderá por su cuidado durante la estadía.</p><p>Anexamos copia del registro civil de nacimiento del menor y de nuestros documentos de identidad.</p><div class="firma">${['Padre', 'Madre'].map(x => `<div>Firma (${x})<br>Nombre:<br>Documento:<br>Celular:</div>`).join('')}</div></div>`);
}

/* ---------- Acciones ---------- */
const gOK = () => { const g = groups(), bad = g.filter(x => missF(x.fam).length || x.people.some(p => Object.keys(missP(p)).length)).map(x => x.fam.name || T('Mi familia', 'My family')); if (g.length) return !bad.length || confirm(T('Faltan datos en: ', 'Missing data in: ') + bad.join(', ') + T('. ¿Seguir así?', '. Continue anyway?')); toast(T('Todavía no hay personas en el grupo', 'No people in the group yet')); return false; };
const A = {
  close: () => dlg.close(),
  add() { PI = -1; PT = false; P = { id: rid(), c: 'Colombiana', a: S.people.at(-1)?.a && S.people.length > 1 ? S.people.at(-1).a : '' }; editor(); },
  edit(b) { PI = +b.dataset.i; P = { ...S.people[PI] }; PT = Object.keys(missP(P)).length > 0; editor(); },
  psave() {
    PT = true; const e = missP(P); if (Object.keys(e).length) { editor(); dlg.querySelector('.bad')?.scrollIntoView({ block: 'center' }); return; }
    if (S.people.some((q, i) => i !== PI && q.d === P.d && q.t === P.t)) return alert(T('Ese documento ya lo tiene otra persona de tu familia', 'Another family member already has that ID number'));
    pstore();
  },
  plater() { pstore(); },
  ptit() { S.people.splice(PI, 1); S.people.unshift(P); save(); dlg.close(); draw(); },
  pdel() { if (confirm(T(`¿Quitar a ${full(P)}?`, `Remove ${full(P)}?`))) { S.people.splice(PI, 1); save(); dlg.close(); draw(); } },
  send() {
    const m = missF(S.fam).map(k => T(...FREQ[k])), bad = S.people.filter(p => Object.keys(missP(p)).length).map(full);
    if (!S.people.length) m.unshift(T('Agregar al menos una persona', 'Add at least one person'));
    if (S.people.length && minor(S.people[0])) m.unshift(T('Un adulto como titular (el primero de la lista)', 'An adult as main guest (first on the list)'));
    if (S.fam.arrive && S.fam.leave && S.fam.leave <= S.fam.arrive) m.push(T('La salida debe ser después de la llegada', 'Departure must be after arrival'));
    if (m.length || bad.length) { tried = true; draw(); $('#faltan').innerHTML = `<div class="box w1"><p><b>${T('Antes de enviar falta:', 'Before sending:')}</b></p><p>${esc([...m, ...bad.map(x => T('Datos de ', 'Details for ') + x)].join('. '))}.</p></div>`; $('#faltan').scrollIntoView({ block: 'center' }); return; }
    waOpen(msg(S.fam, S.people), WA);
  },
  show() { S.people.length ? screen([{ fam: S.fam, people: S.people, apt: S.apt }]) : toast(T('Primero agrega a tu familia', 'Add your family first')); },
  wipe() { if (confirm(T('Se borra todo lo guardado en este celular, también el grupo. ¿Borrar?', 'Everything saved on this phone is erased, including the group. Delete?'))) { S = blank(); tried = false; save(); draw(); toast(T('Datos borrados', 'Data deleted')); } },
  carta(b) { const p = S.people.find(x => x.id === b.dataset.id); if (p) carta(p); },
  invite() { shareText(T('Familia: para no demorarnos en la recepción en Cartagena, llenen hoy los datos de los suyos y me los mandan por WhatsApp desde la misma página. Tengan las cédulas y los documentos de los niños a la mano: ', 'Family: to skip the wait at reception in Cartagena, fill in your details today and send them to me on WhatsApp from the same page. Have everyone’s ID at hand: ') + URL_APP); },
  import() {
    const r = [...new Map(parse($('#paste').value).map(x => [x.fam.code, x])).values()]; if (!r.length) return toast(T('No encontré un registro completo. Copia el mensaje entero, desde «REGISTRO DE HUÉSPEDES».', 'No full record found. Copy the whole message, from “REGISTRO DE HUÉSPEDES”.'));
    let own = 0; r.forEach(x => { if (x.fam.code === S.fam.code) { own++; return; } S.group[x.fam.code] = { ...x, apt: S.group[x.fam.code]?.apt || '' }; });
    save(); draw(); const n = r.length - own; toast(n ? T(n === 1 ? `Agregada: familia ${r.find(x => x.fam.code !== S.fam.code).fam.name}` : `${n} familias agregadas`, `${n} added`) : T('Ese es el registro de tu propia familia: ya está en el grupo', 'That is your own family’s record: already in the group'));
  },
  del(b) { if (confirm(T('¿Quitar esta familia del grupo?', 'Remove this family from the group?'))) { delete S.group[b.dataset.c]; save(); draw(); } },
  gsend() { if (gOK()) shareText(listText()); },
  gprint() { if (gOK()) printList(); },
  gshow() { if (groups().length) screen(byApt()); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.act) A[b.dataset.act](b);
  else if (b.dataset.tab) { tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); draw(true); }
  else if (b.dataset.lang) { EN = b.dataset.lang === 'en'; try { localStorage.setItem(KEY + 'l', b.dataset.lang); } catch (x) {} draw(); }
});
function onField(e, done) {
  const i = e.target, k = i.dataset.k; if (i.dataset.ck) { S.ck[i.dataset.ck] = i.checked; return save(); } if (!k) return;
  if (i.value.trim()) { const l = i.closest('.bad'); if (l) { l.classList.remove('bad'); l.querySelector('.err')?.remove(); } const x = $('#faltan'); if (x && !dlg.contains(i)) x.innerHTML = ''; }
  if (dlg.contains(i)) {
    if (k === 'b' && !done) { const d = i.value.replace(/\D/g, '').slice(0, 8); if (e.inputType !== 'deleteContentBackward') i.value = d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; }
    const was = minor(P); P[k] = k === 'd' ? i.value.replace(/[^\w]/g, '').toUpperCase() : i.value;
    if (k === 'b' && bd(P.b) && !P.t) P.t = age(P) < 7 ? 'RC' : age(P) < 18 ? 'TI' : 'CC';
    if (k === 'w' && done || (k === 'b' && (was !== minor(P) || i.value.length === 10))) { editor(true); const n = dlg.querySelector(`[data-k="${k}"]`); if (k === 'b' && !done) { n.focus(); n.setSelectionRange(10, 10); } }
    return;
  }
  if (k === 'total') S.total = Math.max(1, Math.min(99, +i.value || 24)); else if (k === 'place') S.place = i.value;
  else if (k.startsWith('apt:')) { const c = k.slice(4); if (c === S.fam.code) S.apt = i.value; else if (S.group[c]) S.group[c].apt = i.value; }
  else S.fam[k] = i.value;
  save(); if (done && k === 'total') draw();
}
document.addEventListener('input', e => onField(e)); document.addEventListener('change', e => onField(e, true));
let si = 0; if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => { const s = document.querySelectorAll('.slide'); s[si].classList.remove('on'); si = (si + 1) % s.length; s[si].classList.add('on'); }, 6000);
if (V[location.hash.slice(1)]) tab = location.hash.slice(1);
draw(); if (purged) toast(T('El paseo terminó: se borraron los datos guardados', 'Trip over: saved data was erased'));
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
