// Spielregeln von Velvor. Alle Zahlen stehen hier oben, damit man sie leicht ändern kann.
(g => {
const R = {
  LEBEN: 1000,        // Velvors Leben in der ersten Runde
  GRENZE: 100,        // tiefer geht es erst im Endkampf
  TREFFER: 5,         // richtige Antwort
  GELERNT: 8,         // richtige Antwort auf etwas, das an einem früheren Tag falsch war
  NACHHOLEN: 3,       // in derselben Runde noch verbessert
  NOCHMAL: 1,         // am selben Tag schon einmal gewusst
  RUNDE: 10,          // Bonus für den ersten Tageskampf des Tages
  TAGESMAX: 100,      // mehr Schaden geht pro Tag nicht: lieber morgen wieder
  HEILUNG: 20,        // pro verpasstem Tag
  HEILTAGE: 3,        // höchstens so viele Tage am Stück
  SCHILD_ALLE: 5,     // alle 5 Lerntage ein neuer Schild
  SCHILD_MAX: 2,
  ABSTAND: [1, 3, 7, 14, 30],           // Tage bis zur nächsten Wiederholung
  FREI: ['12-24', '12-25', '12-26', '12-31', '01-01']
};
const tag = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const plus = (t, n) => { const [y, m, d] = t.split('-').map(Number); return tag(new Date(y, m - 1, d + n, 12)); };
const neu = () => ({ v: 1, hp: R.LEBEN, max: R.LEBEN, stufe: 1, schild: 1, lerntage: 0, serie: 0, zuletzt: '', geprueft: '', fehltage: 0, pause: '', heute: { tag: '', schaden: 0, ids: {}, kampf: 0, text: 0 }, q: {}, sterne: {}, waechter: {}, vok: [], siege: 0, texte: {}, jetzt: {}, krone: {} });

// Holt alle Tage nach, die seit dem letzten Öffnen vergangen sind.
function tageswechsel(P, heute) {
  const b = { heilung: 0, schilde: 0, tage: 0 };
  if (P.heute.tag !== heute) P.heute = { tag: heute, schaden: 0, ids: {}, kampf: 0, text: 0 };
  if (!P.zuletzt) return b;
  let t = plus(P.geprueft > P.zuletzt ? P.geprueft : P.zuletzt, 1), n = 0;
  for (; t < heute && n < 400; t = plus(t, 1), n++) {
    P.geprueft = t;
    if (R.FREI.includes(t.slice(5)) || (P.pause && t <= P.pause)) continue;
    b.tage++;
    if (P.schild > 0) { P.schild--; b.schilde++; continue; }
    P.serie = 0;
    if (P.fehltage < R.HEILTAGE) { P.fehltage++; const vor = P.hp; P.hp = Math.min(P.max, P.hp + R.HEILUNG); b.heilung += P.hp - vor; }
  }
  return b;
}
// Zählt den heutigen Tag als Lerntag.
function lerntag(P, heute) {
  if (P.zuletzt === heute) return;
  P.zuletzt = heute; P.fehltage = 0; P.lerntage++; P.serie++;
  if (P.lerntage % R.SCHILD_ALLE === 0) P.schild = Math.min(R.SCHILD_MAX, P.schild + 1);
}
// Zieht Velvor Leben ab und gibt den echten Schaden zurück.
function schaden(P, n, heute) {
  lerntag(P, heute);
  const s = Math.max(0, Math.min(n, R.TAGESMAX - P.heute.schaden));
  const vor = P.hp; P.hp = Math.max(R.GRENZE, P.hp - s); P.heute.schaden += s;
  return vor - P.hp;
}
// Verbucht eine Antwort: Karteikasten und Schaden.
function antwort(P, id, richtig, heute, wdh) {
  const k = P.q[id] || { b: 0, d: '', f: '' }, faellig = !k.d || k.d <= heute;
  let n = 0;
  if (richtig) {
    n = wdh ? R.NACHHOLEN : P.heute.ids[id] ? R.NOCHMAL : k.f && k.f < heute ? R.GELERNT : R.TREFFER;
    if (!wdh && faellig) { k.b = Math.min(R.ABSTAND.length, k.b + 1); k.d = plus(heute, R.ABSTAND[k.b - 1]); }
    if (!wdh) k.f = '';
    P.heute.ids[id] = 1;
  } else { k.b = 0; k.f = heute; k.d = plus(heute, 1); lerntag(P, heute); }
  P.q[id] = k;
  return n ? schaden(P, n, heute) : 0;
}
g.REGELN = { ...R, tag, plus, neu, tageswechsel, lerntag, schaden, antwort };
})(typeof window === 'undefined' ? globalThis : window);
