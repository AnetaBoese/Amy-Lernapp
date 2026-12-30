// Kopfrechnen: eigener Trainer, unabhängig von Velvor. 40 Level in 10 Welten, Zeit pro Aufgabe, Skins.
// Jeder Versuch bekommt neue Zufallszahlen in derselben Schwierigkeit.
(() => {
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = l => l[Math.floor(Math.random() * l.length)];
const k = x => String(Math.round(x * 100) / 100).replace('.', ',');
// Jede Aufgabe: { f: Anzeige, a: Antwort als Text }. s = Stufe 0..3 innerhalb der Welt (wird schwerer)
const G = {
  plus20(s) { const a = r(2 + s, 9), b = r(Math.max(2, 11 - a), 9); return { f: `${a} + ${b}`, a: a + b }; },
  minus20(s) { const b = r(2 + s, 9), a = r(11, 9 + b); return { f: `${a} − ${b}`, a: a - b }; },
  zehner(s) { const a = r(2, 8) * 10 + (s > 1 ? r(1, 9) : 0), b = s ? r(2, 9) + (s > 2 ? r(1, 4) * 10 : 0) : r(1, 9) * 10; return Math.random() < .5 || a <= b ? { f: `${a} + ${b}`, a: a + b } : { f: `${a} − ${b}`, a: a - b }; },
  hundert(s) { const a = r(23, 89), b = r(12, Math.min(68, 99 - a + 30 * s)); return Math.random() < .5 && a + b < 100 + 50 * s ? { f: `${a} + ${b}`, a: a + b } : { f: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) }; },
  mal(s) { const L = [[2, 5, 10], [2, 3, 4, 5, 10], [3, 4, 6, 7, 8, 9], [6, 7, 8, 9]][s], a = pick(L), b = r(2 + (s > 2 ? 4 : 0), 10); return Math.random() < .5 ? { f: `${a} · ${b}`, a: a * b } : { f: `${b} · ${a}`, a: a * b }; },
  geteilt(s) { const a = r(2 + s, 9 + (s > 2 ? 1 : 0)), b = r(2 + s, 10); return { f: `${a * b} : ${a}`, a: b }; },
  tausend(s) { const a = r(12, 85) * 10, b = r(11, 60) * 10 + (s > 2 ? r(1, 9) : 0); return Math.random() < .5 ? { f: `${a} + ${b}`, a: a + b } : { f: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) }; },
  zehnmal(s) { const a = r(3, 99), t = pick(s ? [10, 100] : [10]); return Math.random() < .5 ? { f: `${a} · ${t}`, a: a * t } : { f: `${a * t * (s > 2 ? 10 : 1)} : ${t * (s > 2 ? 10 : 1)}`, a: a }; },
  gross(s) { const a = r(11, 15 + s * 2), b = r(2, 4 + s * 2); return { f: `${a} · ${b}`, a: a * b }; },
  doppel(s) { if (Math.random() < .5) { const a = r(12, 49 + s * 50); return { f: `Das Doppelte von ${a}`, a: 2 * a }; } const a = r(6, 49 + s * 50) * 2; return { f: `Die Hälfte von ${a}`, a: a / 2 }; },
  anteil(s) { const B = [[2, 1], [4, 1], [10, 1], [4, 3], [3, 1], [5, 1], [3, 2], [5, 2], [8, 3], [10, 7]].slice(0, 4 + s * 2), [n, z] = pick(B), m = r(2, 6 + s * 3) * n; return { f: `${z}/${n} von ${m}`, a: m / n * z }; },
  prozent(s) { const p = pick([50, 10, 25, 20, 75, 5].slice(0, 3 + s)), g = { 50: 2, 10: 10, 25: 4, 20: 5, 75: 4, 5: 20 }[p], m = r(2, 9 + s * 4) * g; return { f: `${p} % von ${m}`, a: m * p / 100 }; },
  komma(s) { const a = r(1, 9 + s * 10) / 10, b = r(1, 9 + s * 10) / 10; return Math.random() < .5 || a < b ? { f: `${k(a)} + ${k(b)}`, a: k(a + b) } : { f: `${k(a)} − ${k(b)}`, a: k(a - b) }; },
  kommamal(s) { if (Math.random() < .5) { const a = r(2, 9), x = s > 1 ? r(1, 9) / 10 : 0.5; return { f: `${a} · ${k(x)}`, a: k(a * x) }; } const a = r(11, 99 + s * 100) / 10; return { f: `${k(a)} · 10`, a: k(a * 10) }; },
  punkt(s) { const a = r(2, 9 + s * 5), b = r(2, 6 + s), c = r(2, 9); return pick([{ f: `${a} + ${b} · ${c}`, a: a + b * c }, { f: `${b * c + a} − ${b} · ${c}`, a: a }, { f: `${a} + ${b * c} : ${b}`, a: a + c }]); },
  quadrat(s) { const n = r(2, 9 + s * 4); return Math.random() < .6 ? { f: `${n}²`, a: n * n } : { f: `Welche Zahl mal sich selbst ist ${n * n}?`, a: n }; }
};
const WELTEN = [
  { n: 'Plus und Minus bis 20', g: ['plus20', 'minus20'], t: 9, skin: { id: 'kueken', name: 'Küken', e: '🐣', bg: '#fff4c2', ak: '#f2b705' } },
  { n: 'Rechnen bis 100', g: ['zehner', 'hundert'], t: 12, skin: { id: 'katze', name: 'Katze', e: '🐱', bg: '#ffe0cc', ak: '#e8742c' } },
  { n: 'Kleines Einmaleins', g: ['mal'], t: 8, skin: { id: 'fuchs', name: 'Fuchs', e: '🦊', bg: '#ffd9c2', ak: '#d4581e' } },
  { n: 'Geteilt', g: ['geteilt', 'mal'], t: 8, skin: { id: 'panda', name: 'Panda', e: '🐼', bg: '#e9eef2', ak: '#39424e' } },
  { n: 'Bis 1000 und mal 10', g: ['tausend', 'zehnmal'], t: 12, skin: { id: 'frosch', name: 'Frosch', e: '🐸', bg: '#d7f5d0', ak: '#2f9e44' } },
  { n: 'Großes Einmaleins', g: ['gross', 'doppel'], t: 14, skin: { id: 'delfin', name: 'Delfin', e: '🐬', bg: '#d3ecff', ak: '#1c7ed6' } },
  { n: 'Brüche und Prozente', g: ['anteil', 'prozent'], t: 14, skin: { id: 'eule', name: 'Eule', e: '🦉', bg: '#efe3d3', ak: '#8a5a2b' } },
  { n: 'Kommazahlen', g: ['komma', 'kommamal'], t: 12, skin: { id: 'einhorn', name: 'Einhorn', e: '🦄', bg: '#f3e1ff', ak: '#9c36b5' } },
  { n: 'Punkt vor Strich und Quadrate', g: ['punkt', 'quadrat'], t: 14, skin: { id: 'drache', name: 'Drache', e: '🐲', bg: '#d8f7ee', ak: '#0ca678' } },
  { n: 'Meister-Mix', g: Object.keys(G), t: 14, skin: { id: 'krone', name: 'Königin', e: '👑', bg: '#fff0a8', ak: '#c99700' } }
];
const START = { id: 'stern', name: 'Stern', e: '⭐', bg: '#ffe3ea', ak: '#d81b6a' };
const SKINS = [START, ...WELTEN.map(w => w.skin)];
const LEVEL = WELTEN.length * 4, PRO = 10, NOETIG = 8;
const info = n => { const w = WELTEN[Math.floor((n - 1) / 4)], s = (n - 1) % 4; return { w, s, zeit: Math.round(w.t * (1 - 0.12 * s)) }; };
// neue Aufgaben, ohne Wiederholung innerhalb des Versuchs und ohne die Aufgaben vom letzten Versuch
let letzte = {};
function aufgaben(n) { const { w, s } = info(n), alt = new Set(letzte[n] || []), l = [], da = new Set();
  for (let i = 0, v = 0; l.length < PRO && v < 500; v++) { const g = w.g[(i + v) % w.g.length], q = G[g](n > 36 ? 3 : s); q.a = String(q.a); if (da.has(q.f) || (alt.has(q.f) && v < 300) || !/^\d+(,\d+)?$/.test(q.a)) continue; da.add(q.f); l.push(q); i++; }
  letzte[n] = l.map(q => q.f); return l; }

/* ---------- Oberfläche ---------- */
let C = null, K = null, uhr = null, nachher = null;
const $ = i => document.getElementById(i);
const st = () => { const p = C.P(); p.kopf = p.kopf || { s: {}, skin: 'stern' }; return p.kopf; };
const frei = () => { const s = st().s; let n = 1; while (n < LEVEL && s[n]) n++; return n; };
const skinFrei = sk => sk.id === 'stern' || WELTEN.some((w, i) => w.skin.id === sk.id && [1, 2, 3, 4].every(j => st().s[i * 4 + j]));
const skin = () => SKINS.find(x => x.id === st().skin && skinFrei(x)) || START;
const stil = sk => `--kbg:${sk.bg};--kak:${sk.ak}`;
function seite() { const s = st(), f = frei(), sk = skin(), sterne = Object.values(s.s).reduce((a, b) => a + b, 0);
  return `<div class="kopf" style="${stil(sk)}"><h1>Kopfrechnen</h1><p class="leise">Rechne im Kopf, bevor die Zeit abläuft. ${NOETIG} von ${PRO} richtig, dann ist das nächste Level frei. Jeder Versuch hat neue Zahlen.</p>
  <div class="kbeg"><span class="kfig">${sk.e}</span><div><b>${sterne} von ${LEVEL * 3} Sternen</b><br><span class="leise">Level ${f} wartet</span></div><button class="haupt" data-k="start" data-x="${f}">Weiter: Level ${f}</button></div>
  ${WELTEN.map((w, i) => `<h2>${w.skin.e} ${i + 1}. ${w.n}</h2><div class="klevel">${[1, 2, 3, 4].map(j => { const n = i * 4 + j, x = s.s[n] || 0; return `<button data-k="start" data-x="${n}" ${n > f ? 'disabled' : ''} class="${n === f ? 'jetzt' : ''}" aria-label="Level ${n}, ${x} Sterne">${n}<span>${'★'.repeat(x) || (n > f ? '🔒' : '')}</span><small>${info(n).zeit} s</small></button>`; }).join('')}</div>`).join('')}
  <h2>Skins</h2><p class="leise">Schaffe alle vier Level einer Welt, dann gehört dir ihr Begleiter.</p><div class="kskins">${SKINS.map(x => { const ok = skinFrei(x); return `<button data-k="skin" data-x="${x.id}" ${ok ? '' : 'disabled'} class="${x.id === sk.id ? 'an' : ''}" style="${stil(x)}"><span>${ok ? x.e : '🔒'}</span>${ok ? x.name : '???'}</button>`; }).join('')}</div></div>`; }
function start(n) { stopp(); K = { n, l: aufgaben(n), i: 0, ok: 0, ein: '', zeit: info(n).zeit, zeiten: [] }; frage(); }
function frage() { const q = K.l[K.i], sk = skin();
  C.zeige(`<div class="kopf krunde" style="${stil(sk)}"><div class="kkopf"><button data-k="ende">Ende</button><span>Level ${K.n} · Aufgabe ${K.i + 1} von ${PRO}</span><b>${K.ok} ✓</b></div>
  <div class="kuhr"><i id="kbalken" style="animation-duration:${K.zeit}s"></i></div><div class="kfig gross">${sk.e}</div>
  <div class="kaufg" id="kaufg">${q.f.includes(' ') && !q.f.match(/[a-zä]/i) ? q.f + ' =' : q.f}</div><div class="kein" id="kein" aria-live="polite">&nbsp;</div><p id="kmeld" class="kmeld" role="status"></p>
  <div class="ktasten">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map(t => `<button data-k="taste" data-x="${t}">${t}</button>`).join('')}<button class="haupt kok" data-k="ok">OK</button></div></div>`);
  K.t0 = Date.now(); K.zu = false; K.ein = ''; uhr = setTimeout(() => werte(false, true), K.zeit * 1000); }
function zeigEin() { $('kein').textContent = K.ein || '\u00a0'; }
function taste(t) { if (!K || K.zu) return; if (t === '⌫') K.ein = K.ein.slice(0, -1); else if (K.ein.length < 8 && !(t === ',' && K.ein.includes(','))) K.ein += t; zeigEin(); if (K.ein === K.l[K.i].a) werte(true); }
function werte(richtig, zuLangsam) { if (!K || K.zu) return; K.zu = true; clearTimeout(uhr); const q = K.l[K.i];
  if (!richtig && !zuLangsam && K.ein === '') { K.zu = false; return; }
  if (richtig) { K.ok++; K.zeiten.push((Date.now() - K.t0) / 1000); }
  const b = $('kbalken'); if (b) b.style.animationPlayState = 'paused';
  $('kmeld').innerHTML = richtig ? `<b>Richtig!</b>` : `${zuLangsam ? 'Zeit um!' : 'Leider falsch.'} Richtig ist <b>${q.a}</b>.`; $('kmeld').className = 'kmeld ' + (richtig ? 'r' : 'f');
  nachher = setTimeout(() => { K.i++; K.i < PRO ? frage() : fertig(); }, richtig ? 450 : 1800); }
function fertig() { const s = st(), n = K.n, x = K.ok >= 10 ? 3 : K.ok >= 9 ? 2 : K.ok >= NOETIG ? 1 : 0, w = WELTEN[Math.ceil(n / 4) - 1], schonFrei = skinFrei(w.skin);
  if (x > (s.s[n] || 0)) s.s[n] = x; const neuSkin = !schonFrei && skinFrei(w.skin) ? w.skin : null; if (neuSkin) s.skin = neuSkin.id; C.sichern(); const sk = skin(), schnitt = K.zeiten.length ? (K.zeiten.reduce((a, b) => a + b, 0) / K.zeiten.length).toFixed(1).replace('.', ',') : '–';
  C.zeige(`<div class="kopf kfertig" style="${stil(sk)}"><div class="kfig gross">${neuSkin ? neuSkin.e : sk.e}</div><h1>${x ? '★'.repeat(x) : 'Fast!'}</h1><p>${K.ok} von ${PRO} richtig. Im Schnitt ${schnitt} Sekunden.</p>${neuSkin ? `<p class="hinweis"><b>Neuer Skin: ${neuSkin.name}!</b> Er begleitet dich ab jetzt.</p>` : ''}<p class="leise">${x ? n < LEVEL ? `Level ${n + 1} ist frei.` : 'Du hast alle Level geschafft!' : `Du brauchst ${NOETIG} richtige. Beim nächsten Versuch kommen andere Zahlen.`}</p>
  <div class="reihe">${x && n < LEVEL ? `<button class="haupt" data-k="start" data-x="${n + 1}">Level ${n + 1}</button>` : ''}<button class="${x ? '' : 'haupt'}" data-k="start" data-x="${n}">Nochmal</button><button data-k="zurueck">Übersicht</button></div></div>`); K = null; }
function stopp() { clearTimeout(uhr); clearTimeout(nachher); K = null; }
document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b || b.disabled) return; const x = b.dataset.x, a = b.dataset.k;
  if (a === 'start') start(+x); else if (a === 'taste') taste(x); else if (a === 'ok') werte(K && K.ein === K.l[K.i].a);
  else if (a === 'ende' || a === 'zurueck') { stopp(); C.nav(); } else if (a === 'skin') { st().skin = x; C.sichern(); C.nav(); } });
document.addEventListener('keydown', e => { if (!K || K.zu) return; if (/^[0-9]$/.test(e.key)) taste(e.key); else if (e.key === ',' || e.key === '.') taste(','); else if (e.key === 'Backspace') taste('⌫'); else if (e.key === 'Enter') werte(K.ein === K.l[K.i].a); else return; e.preventDefault(); });
window.KOPF = { init: c => C = c, seite, stopp, aufgaben, LEVEL, G, WELTEN, info, aktiv: () => !!K };
})();
