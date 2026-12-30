{
const $ = i => document.getElementById(i), G = REGELN, I = INHALTE, KEY = 'velvor-v1';
const heute = () => G.tag();
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const tx = (s, mathe) => mathe ? esc(s).replace(/(\d+)\/(\d+)/g, '<span class="b" role="img" aria-label="$1 durch $2"><i>$1</i><i>$2</i></span>') : esc(s);

/* ---------- Fragen einheitlich machen ---------- */
const T = {}, Q = {};
I.faecher.forEach(f => f.themen.forEach(t => { T[t.id] = { ...t, fach: f };
  T[t.id].liste = t.fragen.map(x => { const q = Array.isArray(x) ? { a: 'wahl', f: x[0], l: x[1], e: x[2], g: x[3] } : { ...x };
    q.t = t.id; q.id = t.id + '-' + hash(q.f + (q.z || q.l[0])); Q[q.id] = q; return q; });
  T[t.id].profi = ((window.PROFI || {})[t.id] || []).map(x => { const q = Array.isArray(x) ? { a: 'wahl', f: x[0], l: x[1], e: x[2], g: x[3] } : { ...x };
    q.t = t.id; q.pro = 1; q.id = t.id + '-p' + hash(q.f + q.l[0]); Q[q.id] = q; return q; }); }));
// Profi: Zahl-Antworten aus normalen Aufgaben werden zum Selbst-Eintippen
const schwer = q => q.a === 'wahl' && /^[\d\s\/,.%°−-]{1,9}$/.test(q.l[0]) ? { ...q, a: 'tipp', l: [q.l[0], q.l[0].replace(/\s/g, '')] } : q;
const pool = id => sterne(id) >= 3 ? T[id].liste.concat(T[id].profi) : T[id].liste;
const krone = id => !!P.krone[id];

/* ---------- Spielstand ---------- */
let P = G.neu(), S = null, ansicht = 'welt', bericht = null, speicherOk = true;
const zahl = (v, a, b, d) => Number.isFinite(+v) ? Math.min(b, Math.max(a, Math.floor(+v))) : d;
function pruef(o) {
  if (!o || typeof o !== 'object' || o.v !== 1) return null;
  const p = G.neu(), tagOk = s => /^\d{4}-\d\d-\d\d$/.test(s) ? s : '', idOk = k => /^[\w-]{1,60}$/.test(k);
  p.max = zahl(o.max, 100, 5000, G.LEBEN); p.hp = zahl(o.hp, 0, p.max, p.max); p.stufe = zahl(o.stufe, 1, 99, 1); p.siege = zahl(o.siege, 0, 99, 0);
  p.schild = zahl(o.schild, 0, G.SCHILD_MAX, 0); p.lerntage = zahl(o.lerntage, 0, 9999, 0); p.serie = zahl(o.serie, 0, 9999, 0); p.fehltage = zahl(o.fehltage, 0, 9, 0);
  p.zuletzt = tagOk(o.zuletzt); p.geprueft = tagOk(o.geprueft); p.pause = tagOk(o.pause);
  if (o.heute && tagOk(o.heute.tag)) { p.heute = { tag: o.heute.tag, schaden: zahl(o.heute.schaden, 0, 999, 0), kampf: zahl(o.heute.kampf, 0, 99, 0), text: zahl(o.heute.text, 0, 99, 0), ids: {} }; for (const k in o.heute.ids || {}) if (idOk(k)) p.heute.ids[k] = 1; }
  for (const [k, v] of Object.entries(o.q || {})) if (idOk(k) && v) p.q[k] = { b: zahl(v.b, 0, 5, 0), d: tagOk(v.d), f: tagOk(v.f) };
  for (const [k, v] of Object.entries(o.sterne || {})) if (idOk(k)) p.sterne[k] = zahl(v, 0, 3, 0);
  for (const k in o.krone || {}) if (idOk(k)) p.krone[k] = 1;
  if (o.kopf && typeof o.kopf === 'object') { p.kopf = { s: {}, skin: /^[a-z]{1,12}$/.test(o.kopf.skin) ? o.kopf.skin : 'stern' }; for (const [k, v] of Object.entries(o.kopf.s || {})) if (/^\d{1,2}$/.test(k)) p.kopf.s[k] = zahl(v, 0, 3, 0); }
  for (const k in o.waechter || {}) if (idOk(k)) p.waechter[k] = 1;
  for (const [k, v] of Object.entries(o.jetzt || {})) if (KAP[k]) p.jetzt[k] = zahl(v, 0, KAP[k].length - 1, 0);
  for (const v of (Array.isArray(o.vok) ? o.vok : []).slice(0, 2000)) if (Array.isArray(v) && v[0] && v[1]) p.vok.push([String(v[0]).slice(0, 120), String(v[1]).slice(0, 120)]);
  for (const [k, v] of Object.entries(o.texte || {})) if (idOk(k)) p.texte[k] = String(v).slice(0, 8000);
  return p;
}
try { P = pruef(JSON.parse(localStorage.getItem(KEY))) || P; } catch (e) { speicherOk = false; }
const sichern = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); speicherOk = true; } catch (e) { speicherOk = false; } };
function tagPruefen() { const b = G.tageswechsel(P, heute()); if (b.heilung || b.schilde) bericht = b; sichern(); }

/* ---------- Auswahl ---------- */
const sterne = t => P.sterne[t] || 0;
const KAP = I.kapitel, jetzt = f => P.jetzt[f.id] ?? I.jetzt[f.id] ?? 0;
const kapVon = id => { for (const f in KAP) { const i = KAP[f].findIndex(k => k.t.includes(id)); if (i >= 0) return i; } return 0; };
const bisJetzt = f => KAP[f.id].slice(0, jetzt(f) + 1).flatMap(k => k.t);
const fachFertig = f => bisJetzt(f).every(id => sterne(id) >= 1);
const alleWaechter = () => I.faecher.every(f => P.waechter[f.id]);
const offen = (f, i) => kapVon(f.themen[i].id) <= jetzt(f);
const wert = q => { const k = P.q[q.id]; return !k ? 1 : k.d <= heute() ? 0 : 2 + k.b; };
const faellig = () => Object.keys(P.q).filter(i => Q[i] && P.q[i].d <= heute());
function tagesfragen(n = 10) {
  const alt = mix(faellig()).sort((a, b) => P.q[a].b - P.q[b].b).slice(0, 6).map(i => Q[i]), da = new Set(alt.map(q => q.id));
  // neue Fragen reihum aus dem aktuellen Level jedes Fachs
  const stapel = mix(I.faecher).map(f => { const akt = KAP[f.id][jetzt(f)].t, bis = bisJetzt(f), wahl = akt.find(i => sterne(i) < 2) || bis.find(i => sterne(i) < 2) || (Math.random() < .5 && akt.length ? akt : bis)[Math.floor(Math.random() * (Math.random() < .5 && akt.length ? akt : bis).length)], th = T[wahl] || f.themen[0]; return mix(pool(th.id)).filter(q => !da.has(q.id)).sort((a, b) => wert(a) - wert(b)); });
  const neu = []; for (let r = 0; neu.length + alt.length < n && r < 12; r++) for (const s of stapel) if (s[r] && neu.length + alt.length < n) neu.push(s[r]);
  return mix(alt.concat(neu));
}

/* ---------- Welt ---------- */
function welt() {
  const hp = P.hp, al = alleWaechter(), fin = al && hp <= G.GRENZE;
  $('figur').innerHTML = zeichne('velvor');
  $('spruch').textContent = !P.zuletzt ? 'Dieser Drache hat die Welt besetzt. Jede richtige Antwort trifft ihn.' : fin ? 'Velvor ist geschwächt. Jetzt gilt’s!' : hp <= G.GRENZE ? 'Velvor versteckt sich hinter seinen Wächtern.' : P.siege ? `Runde ${P.stufe}: Velvor ist zurück und stärker.` : 'Jede richtige Antwort trifft ihn.';
  $('stand').innerHTML = `<span>Velvors Leben</span><span>${hp} / ${P.max}</span>`; $('hpw').style.width = 100 * hp / P.max + '%';
  const voll = P.heute.schaden >= G.TAGESMAX;
  $('heute').innerHTML = (bericht ? `<div class="hinweis">${bericht.heilung ? `<b>Velvor hat sich erholt: +${bericht.heilung} Leben.</b> Eine Runde heute holt das locker wieder rein.` : `<b>Dein Schild hat gehalten.</b> Velvor konnte sich nicht erholen.`}</div>` : '')
    + (fin ? `<button class="haupt" data-a="endkampf">Endkampf gegen Velvor</button>` : `<button class="haupt" data-a="tageskampf">${P.heute.kampf ? 'Noch ein Kampf' : 'Tageskampf starten'}</button>`)
    + `<div id="info"><span>Heute: ${P.heute.schaden} von ${G.TAGESMAX} Schaden</span><span>${P.serie} ${P.serie === 1 ? 'Lerntag' : 'Lerntage'} in Folge</span><span>${P.schild} ${P.schild === 1 ? 'Schild' : 'Schilde'}</span></div>`
    + (voll ? `<p class="leise">Mehr Schaden geht heute nicht. Morgen bringt Üben auch mehr fürs Gedächtnis.</p>` : '') + (hp <= G.GRENZE && !al ? (() => { const zahl = I.faecher.filter(f => P.waechter[f.id]).length, bereit = I.faecher.filter(f => !P.waechter[f.id] && fachFertig(f)), naechst = I.faecher.find(f => !P.waechter[f.id]);
      return `<div class="hinweis" role="status"><h3>Velvor hat sich versteckt!</h3><p style="margin-top:6px">Die letzten ${G.GRENZE} Leben kannst du ihm nur im Endkampf nehmen. Vorher musst du seine sechs Wächter besiegen. Bis dahin trifft dein Schaden nur seinen Schutz.</p><p style="margin-top:8px"><b>Wächter besiegt: ${zahl} von 6</b></p><p style="margin-top:6px">${bereit.length ? `Bereit zum Kampf: ${bereit.map(f => esc(f.waechter[1])).join(', ')}. Tipp unten bei dem Fach rechts auf den Wächter.` : `Als Nächstes: Hol in ${esc(naechst.name)} in jedem Level bis zum aktuellen Kapitel einen Stern, dann kannst du gegen ${esc(naechst.waechter[1])} kämpfen.`}</p></div>`; })() : '')
    + (speicherOk ? '' : `<div class="hinweis">Dein Fortschritt kann in diesem Browser gerade nicht gespeichert werden.</div>`);
  $('gebiete').innerHTML = I.faecher.map(f => { const ok = fachFertig(f), weg = P.waechter[f.id], akt = f.themen.findIndex(t => !sterne(t.id));
    return `<section class="gebiet" style="background:${f.farbe}"><div class="w"><div><button class="fachkopf" data-a="fach" data-x="${f.id}"><h2>${f.name} ›</h2><span>Gerade: ${esc(KAP[f.id][jetzt(f)].n)}</span></button><div class="level">${f.themen.map((t, i) => `<button data-a="thema" data-x="${t.id}" class="${!offen(f, i) ? 'zu' : i === akt ? 'jetzt' : ''}" aria-label="Level ${i + 1}: ${esc(t.name)}, ${sterne(t.id)} Sterne">${i + 1}<span>${krone(t.id) ? '👑' : '★'.repeat(sterne(t.id))}</span></button>`).join('')}</div></div><button class="waechter ${weg ? 'weg' : ok ? '' : 'zu'}" data-a="waechterinfo" data-x="${f.id}">${zeichne('waechter:' + f.waechter[0])}${weg ? 'Besiegt!' : esc(f.waechter[1])}</button></div></section>`; }).join('');
}

/* ---------- Seiten ---------- */
const zurueck = '<button data-a="nav" data-x="welt">Zurück</button>';
const SEITEN = {
  kopf: () => KOPF.seite(),
  thema(id) { const t = T[id], i = t.fach.themen.findIndex(x => x.id === id), zu = !offen(t.fach, i), m = t.fach.id === 'mathe';
    return `${zurueck}<h1 style="margin-top:20px">${esc(t.name)}</h1><p class="leise">${esc(t.fach.name)}, Kapitel ${kapVon(id) + 1}: ${esc(KAP[t.fach.id][kapVon(id)].n)}. ${esc(t.kurz)}</p>${zu ? `<p class="hinweis" style="margin-top:14px">Dieses Kapitel kommt in der Schule erst später. Du kannst trotzdem schon üben. Wenn ihr es jetzt habt, markiere es auf der Seite „${esc(t.fach.name)}“.</p>` : ''}${t.g ? `<div class="bild">${zeichne(t.g)}</div>` : ''}<ul class="regel">${t.regel.map(r => `<li>${tx(r, m)}</li>`).join('')}</ul>${ERKLAER.filter(e => e.themen.includes(id)).map(e => `<button class="erkknopf" data-a="erk" data-x="${e.id}" data-z="thema" data-y="${id}"><b>Verstehen:</b> ${esc(e.titel)}</button>`).join('')}<div class="reihe"><button class="haupt" data-a="level" data-x="${id}">Level spielen</button>${t.weg ? `<button data-a="weg" data-x="${id}">Rechenweg üben</button>` : ''}</div>${t.profi.length ? sterne(id) >= 3 ? `<div class="hinweis" style="margin-top:16px"><h3>${krone(id) ? '👑 Profi geschafft!' : '👑 Profi-Stufe freigeschaltet'}</h3><p style="margin-top:6px">Knifflige Aufgaben, und Zahlen tippst du selbst ein. Ab 8 von 10 gibt es die Krone. Profi-Aufgaben kommen ab jetzt auch im Tageskampf vor.</p><button class="haupt" style="margin-top:10px" data-a="profi" data-x="${id}">${krone(id) ? 'Profi nochmal' : 'Profi-Stufe spielen'}</button></div>` : `<p class="leise" style="margin-top:14px">👑 Mit 3 Sternen schaltest du die Profi-Stufe frei.</p>` : ''}<p class="leise" style="margin-top:18px">1 Stern ab 60 %, 2 Sterne ab 80 %, 3 Sterne ab 95 % richtig.</p>`; },
  fach(id) { const f = I.faecher.find(x => x.id === id), j = jetzt(f);
    return `${zurueck}<h1 style="margin-top:20px">${esc(f.name)}</h1><p class="leise">Kapitel nach dem ${esc(I.quelle)}. Die Reihenfolge an deiner Schule kann anders sein.${I.hinweis?.[id] ? ' ' + esc(I.hinweis[id]) : ''}</p>
    <ol class="kapitel">${KAP[id].map((k, i) => { const st = k.t.map(x => sterne(x)), fertig = k.t.length && st.every(x => x >= 1), erk = ERKLAER.filter(e => e.themen.some(x => k.t.includes(x)));
      return `<li class="${i === j ? 'jetzt' : i > j ? 'spaeter' : ''}"><div class="kopf"><b>${i + 1}. ${esc(k.n)}</b><span>${i === j ? 'Hier seid ihr gerade' : !k.t.length ? 'Kommt bald' : fertig ? 'Geschafft' : i < j ? 'Schon dran gewesen' : 'Kommt später'}</span></div><p class="leise">${esc(k.k)}</p>
      ${k.t.length ? `<div class="reihe klein">${k.t.map(x => `<button data-a="thema" data-x="${x}">${esc(T[x].name)} <span class="st">${krone(x) ? '👑' : '★'.repeat(sterne(x)) || '·'}</span></button>`).join('')}${erk.map(e => `<button class="erkknopf mini" data-a="erk" data-x="${e.id}" data-z="fach" data-y="${id}">Verstehen: ${esc(e.titel)}</button>`).join('')}${k.schreiben ? '<button class="erkknopf mini" data-a="nav" data-x="schreiben">Zum Schreiben-Bereich</button>' : ''}</div>` : ''}
      ${i !== j ? `<button class="markier" data-a="jetzt" data-x="${id}|${i}">Hier sind wir gerade</button>` : ''}</li>`; }).join('')}</ol>`; },
  verstehen() { const f = [...new Set(ERKLAER.map(e => e.fach))];
    return `<h1>Verstehen</h1><p class="leise">Hier siehst du, <b>warum</b> etwas so ist. Dreh an den Reglern und probier alles aus. Jede Erklärung hat am Ende eine Kontrollfrage.</p>${f.map(n => `<h2>${n}</h2>${ERKLAER.filter(e => e.fach === n).map(e => `<div class="zeile"><p>${esc(e.titel)}<span>${esc(e.frage)}</span></p><button data-a="erk" data-x="${e.id}">${P.q[e.id]?.b ? 'Nochmal' : 'Ansehen'}</button></div>`).join('')}`).join('')}`; },
  erklaer(id) { const e = ERK[id]; return `<button data-a="nav" data-x="${erkZurueck || 'verstehen'}" data-y="${erkZurueckX || ''}">Zurück</button><p class="leise" style="margin-top:20px">${esc(e.fach)}</p><h1>${esc(e.titel)}</h1><p class="efrage">${esc(e.frage)}</p>
    <div class="ebild" id="ebild"></div><div class="steuer">${(e.knoepfe || []).map(([k, l]) => `<div class="knoepfe" role="group">${l.map(([w, t]) => `<button data-a="ek" data-x="${k}|${w}" data-k="${k}" data-w="${w}">${tx(String(t), e.fach === 'Mathe')}</button>`).join('')}</div>`).join('')}${(e.regler || []).map(([k, l, a, b, st, sch]) => `<label for="er-${k}">${esc(l)}: <b id="er-${k}-w"></b></label><input type="range" id="er-${k}" data-ek="${k}" min="${a}" max="${b}" step="${sch || 1}" value="${st}">`).join('')}</div>
    <div class="etext" id="etext"></div><h2>Kontrollfrage</h2><div id="echeck"></div>`; },
  vokabeln() { const n = P.vok.length, f = P.vok.filter(v => !P.q[vid(v)] || P.q[vid(v)].d <= heute()).length;
    return `<h1>Vokabeln</h1><p class="leise">Trag hier die neuen Wörter aus dem Unterricht ein. Sie kommen nach 1, 3, 7, 14 und 30 Tagen wieder dran.</p>
    <form id="vform"><label for="ven">Englisch</label><input id="ven" maxlength="120" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><label for="vde">Deutsch</label><input id="vde" maxlength="120" autocomplete="off"><div class="reihe" style="margin-top:14px"><button class="haupt">Eintragen</button></div></form>
    <details style="margin-top:16px"><summary style="font-weight:800;padding:10px 0;cursor:pointer">Viele auf einmal eintragen</summary><label for="vviele">Eine Vokabel pro Zeile, zum Beispiel: beach = Strand</label><textarea id="vviele" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button data-a="vviele" style="margin-top:8px">Alle eintragen</button></details><p id="vinfo" role="status" style="font-weight:800;margin-top:10px"></p>
    <h2>Üben</h2><div class="reihe">${n ? `<button class="haupt" data-a="vueben" data-x="eigene">Meine Wörter (${f ? f + ' fällig' : n})</button>` : ''}<button data-a="vueben" data-x="start">Starter-Wörter (${I.vokabeln.length})</button></div>
    <h2>Meine Wörter</h2>${n ? P.vok.map((v, i) => `<div class="zeile"><p>${esc(v[0])}<span>${esc(v[1])}</span></p><button data-a="vweg" data-x="${i}" aria-label="${esc(v[0])} löschen">Löschen</button></div>`).reverse().join('') : '<p class="leise">Noch keine eigenen Wörter.</p>'}`; },
  schreiben() { const z = (l, a) => l.map(d => `<div class="zeile"><p>${esc(d.name)}<span>${esc(d.kurz || d.fach)}</span></p><button data-a="${a}" data-x="${d.id}">Los</button></div>`).join('');
    return `<h1>Schreiben</h1><p class="leise">Du kannst tippen oder auf Papier schreiben und danach vergleichen.</p><h2>Diktate</h2>${z(I.diktate, 'diktat')}<h2>Ins Englische übersetzen</h2>${z(I.uebersetzen, 'uebersetzen')}<h2>Freie Texte</h2>${z(I.schreiben, 'frei')}`; },
  frei(id) { const a = I.schreiben.find(x => x.id === id);
    return `<button data-a="nav" data-x="schreiben">Zurück</button><h1 style="margin-top:20px">${esc(a.name)}</h1><p style="font-size:19px">${esc(a.f)}</p><label for="ftext">Dein Text (Ziel: ${a.min} Wörter)</label><textarea id="ftext" data-id="${id}" style="min-height:260px" spellcheck="false">${esc(P.texte[id] || '')}</textarea><p id="fzahl" class="leise"></p><h2>Prüfe selbst</h2>${a.check.map((c, i) => `<label style="display:flex;gap:12px;align-items:center;font-weight:400;min-height:44px;margin:0"><input type="checkbox" id="fc${i}" style="width:24px;height:24px;flex:none;accent-color:#d81b6a">${esc(c)}</label>`).join('')}<div class="reihe" style="margin-top:18px"><button class="haupt" data-a="freifertig" data-x="${id}">Fertig</button><button data-a="freikopie">Text kopieren</button></div><p id="finfo" role="status" style="font-weight:800;margin-top:12px"></p><p class="leise">Die App kann freie Texte nicht korrigieren. Kopiere den Text und lass jemanden drüberschauen.</p>`; },
  mehr() { const ges = Object.keys(Q).length, sicher = Object.keys(Q).filter(i => P.q[i]?.b >= 3).length;
    return `<h1>Mehr</h1>
    <h2>Dein Fortschritt</h2><div class="zeile"><p>Lerntage insgesamt</p><b>${P.lerntage}</b></div><div class="zeile"><p>Siege gegen Velvor</p><b>${P.siege}</b></div><div class="zeile"><p>Profi-Kronen 👑</p><b>${Object.keys(P.krone).length} von ${Object.values(T).filter(t => t.profi.length).length}</b></div><div class="zeile"><p>Sicher gewusst<span>an drei verschiedenen Tagen richtig</span></p><b>${sicher} von ${ges}</b></div>${I.faecher.map(f => { const l = f.themen.flatMap(t => T[t.id].liste), k = l.filter(q => P.q[q.id]), r = k.filter(q => P.q[q.id].b > 0).length; return `<div class="zeile"><p>${f.name}</p><b>${k.length ? `${r} von ${k.length} richtig` : 'noch neu'}</b></div>`; }).join('')}
    <h2>So funktioniert Velvor</h2><ul class="regel"><li>Richtige Antwort: ${G.TREFFER} Schaden. Wusstest du sie an einem früheren Tag noch nicht: ${G.GELERNT}.</li><li>Am Tag zählen höchstens ${G.TAGESMAX} Schaden.</li><li>Verpasster Tag: Velvor bekommt ${G.HEILUNG} Leben zurück, höchstens ${G.HEILUNG * G.HEILTAGE} am Stück.</li><li>Ein Schild fängt einen verpassten Tag ab. Alle ${G.SCHILD_ALLE} Lerntage gibt es einen neuen, höchstens ${G.SCHILD_MAX}.</li><li>An Weihnachten, Silvester und Neujahr ist Velvor friedlich.</li></ul>
    <h2>Pause</h2><label for="pause">Krank oder im Urlaub? Velvor wartet bis einschließlich:</label><input type="date" id="pause" value="${P.pause}"><p id="pinfo" role="status" style="font-weight:800"></p>
    <h2>Aufs Handy holen und sichern</h2><ul class="regel"><li>iPhone: in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Android: im Chrome-Menü „App installieren“.</li><li>Erst installieren, dann lernen: Der Fortschritt bleibt dort, wo du spielst.</li></ul><label for="code">Sicherungscode</label><textarea id="code" autocomplete="off" spellcheck="false" style="min-height:90px;font-size:16px"></textarea><div class="reihe" style="margin-top:10px"><button data-a="codeholen">Meinen Code kopieren</button><button data-a="codeladen">Code einlösen</button></div><p id="cinfo" role="status" style="font-weight:800;margin-top:10px"></p><p class="leise">Einlösen ersetzt den Fortschritt auf diesem Gerät.</p>
    <p class="hinweis" style="margin-top:26px">Velvor ist privat erstellt und kostenlos, ohne Gewähr. Du hast einen Fehler gefunden? Sag es der Person, die dir den Link geschickt hat.</p><p class="leise" style="margin-top:14px;font-size:15px">Aufgaben selbst geschrieben, nach üblichen Themen der 6. Klasse. Stand: ${I.stand}. Karten: Natural Earth.</p>`; }
};
function zeigSeite(name, x) { $('welt').hidden = true; $('nav').hidden = false; $('seite').hidden = false; $('seite').innerHTML = SEITEN[name](x); if (name === 'frei') woerter(); if (name === 'erklaer') erkStart(x); scrollTo(0, 0); }
function geh(n, x) { S = null; KOPF.stopp(); ansicht = n; seitenX = x; tagPruefen(); for (const b of $('nav').children) b.dataset.x === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  if (n === 'welt') { $('seite').hidden = true; $('welt').hidden = $('nav').hidden = false; welt(); scrollTo(0, 0); } else zeigSeite(n, x); }
let seitenX;

/* ---------- Runden ---------- */
// S: m = Modus (tag, level, waechter, endkampf, weg, vok, diktat, ueb), l = Aufgaben, i = aktuelle, n = gewertete Zahl
function los(m, l, mehr) { S = { m, l, n: l.length, i: 0, ok: 0, dmg: 0, res: [], zu: null, schritt: 0, falsch: 0, tipp: '', reihe: [], ...mehr }; bericht = null; misch(); runde(); }
const misch = () => { const q = S.l[S.i]; if (q) S.o = q.a === 'wahl' || q.a === 'ordnen' ? mix(q.l) : null; };
const mathe = q => T[q.t]?.fach.id === 'mathe';
const gegner = () => S.m === 'waechter' ? { b: 'waechter:' + T[S.l[0].t].fach.waechter[0], n: T[S.l[0].t].fach.waechter[1], p: 100 * Math.max(0, 1 - S.ok / 6) } : S.m === 'endkampf' ? { b: 'velvor', n: 'Velvor', p: 100 * Math.max(0, 1 - S.ok / 10) } : { b: 'velvor', n: 'Velvor', p: 100 * P.hp / P.max };
const norm = (s, genau) => { s = String(s).trim().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, ''); return genau ? s : s.toLowerCase(); };
const eng = s => norm(s).replace(/[.,!?;:]/g, '').replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\b(it|he|she|that|what|there)'s\b/g, '$1 is').replace(/\s+/g, ' ').trim();
const teile = s => s.replace(/[“”„"«»]/g, '"').replace(/[’‘]/g, "'").match(/[\p{L}\p{N}'-]+|[^\s\p{L}\p{N}]/gu) || [];
function vergleich(ist, soll) { const a = teile(ist), b = teile(soll), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, h = [], n = 0; while (i < a.length || j < b.length) { if (i < a.length && j < b.length && a[i] === b[j]) { h.push(esc(b[j])); i++; j++; } else { const x = [], y = []; while ((i < a.length || j < b.length) && !(i < a.length && j < b.length && a[i] === b[j])) { if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) x.push(a[i++]); else y.push(b[j++]); } n += Math.max(x.length, y.length); if (x.length) h.push(`<del>${esc(x.join(' '))}</del>`); if (y.length) h.push(`<ins>${esc(y.join(' '))}</ins>`); } }
  return { n, html: h.join(' ') }; }
// Vorlesen mit der Stimme des Geräts
const kannReden = 'speechSynthesis' in window;
// Fiona-Stimme (ElevenLabs): STIMME[id] = [[start, ende], ...] in Sekunden, Datei ton/<id>.mp3; ohne Eintrag Handystimme
const STIMME = window.STIMME || {}; let ton = null, tonStop = null;
function spiel(id, i, tempo) { const z = STIMME[id]; if (!z) return false; try { speechSynthesis.cancel(); } catch (e) {}
  if (!ton || !ton.src.endsWith(`ton/${id}.mp3`)) { if (ton) ton.pause(); ton = new Audio(`ton/${id}.mp3`); }
  const [a, b] = i < 0 ? [0, z[z.length - 1][1]] : z[i]; clearTimeout(tonStop); ton.pause(); ton.playbackRate = tempo; ton.preservesPitch = true;
  const los = () => { ton.currentTime = a; ton.play().catch(() => {}); tonStop = setTimeout(() => ton.pause(), (b - a) / tempo * 1000 + 150); };
  ton.readyState >= 1 ? los() : ton.addEventListener('loadedmetadata', los, { once: true }); ton.load && ton.readyState < 1 && ton.load(); return true; }
function rede(s, lang, tempo) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = lang; u.rate = tempo; const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2))); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }

function runde(tr) {
  $('welt').hidden = $('nav').hidden = true; const R = $('seite'); R.hidden = false;
  const q = S.l[S.i]; if (!q) return ende();
  const g = gegner(), z = S.zu !== null, m = mathe(q); const res = S.res || [], segs = Array.from({ length: S.n }, (_, i) => `<i class="${res[i] === true ? 'r' : res[i] === false ? 'f' : i === S.i ? 'jetzt' : ''}"></i>`).join('');
  const boss = S.m === 'waechter' || S.m === 'endkampf', noch = Math.max(0, (S.m === 'waechter' ? 6 : 10) - S.ok);
  const unten = boss ? `<div class="zeile2"><span>${esc(g.n)}: noch ${noch} ${noch === 1 ? 'Treffer' : 'Treffer'} bis zum Sieg</span><div class="hp"><i style="width:${g.p}%"></i></div></div>`
    : `<div class="zeile2"><span>Schaden heute: <b>${P.heute.schaden}</b> / ${G.TAGESMAX}${S.dmg ? ` · diese Runde +${S.dmg}` : ''}</span><div class="hp schaden"><i style="width:${Math.min(100, 100 * P.heute.schaden / G.TAGESMAX)}%"></i></div></div>`;
  let h = `<div id="kopf"><button data-a="abbruch" aria-label="Runde beenden">Ende</button><div><div class="segs" role="img" aria-label="${res.filter(x => x === true).length} von ${S.n} richtig">${segs}</div><span class="leise">${S.i < S.n ? `Aufgabe ${S.i + 1} von ${S.n}` : 'Fehler verbessern'}</span></div><div>${zeichne(g.b)}</div></div>${unten}`;
  const echo = (titel, text, knopf = 'Weiter') => `<div id="echo" role="status"><h3>${titel}</h3>${text ? `<p>${text}</p>` : ''}<button class="haupt" data-a="weiter">${knopf}</button></div>`;
  const treffer = S.letzt ? ` ${S.letzt} Schaden` : '';
  if (q.a === 'weg') { const s = q.schritte[S.schritt];
    h += `<h2 id="frage" tabindex="-1">${tx(q.aufgabe, 1)}</h2>${q.schritte.slice(0, S.schritt).map(x => `<div class="schritt"><span>${tx(x.f, 1)}</span><b>${String(x.a).replace('.', ',')}</b></div>`).join('')}` + (s ? `<p style="font-weight:800;font-size:19px;margin:16px 0 12px">${tx(s.f, 1)}</p>${s.wahl ? `<div class="antw">${s.wahl.map(w => `<button data-a="rechne" data-x="${w}">${w}</button>`).join('')}</div>` : `<form id="aform"><input id="ein" autocomplete="off" inputmode="decimal" aria-label="Deine Antwort"><button class="haupt" style="margin-top:14px;width:100%">Prüfen</button></form>`}${S.tipp ? `<div class="hinweis" role="status" style="margin-top:14px">${tx(S.tipp, 1)}</div>` : ''}` : echo('Geschafft!' + treffer, `<span style="font-size:21px">${tx(q.ende, 1)}</span>`));
  } else if (q.a === 'vok') {
    h += `<p class="leise">Wie heißt das auf Englisch?</p><div class="karte" id="frage" tabindex="-1">${esc(q.de)}</div>` + (z ? (S.zu ? echo('Richtig!' + treffer, esc(q.en)) : echo('Merk dir', `<b style="font-size:21px">${esc(q.en)}</b>${S.ein ? `<br>Du hattest: ${esc(S.ein)}` : ''}`)) : `<form id="aform"><input id="ein" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Englisch"><button class="haupt" style="margin-top:14px;width:100%">Prüfen</button></form><button data-a="weissnicht" style="margin-top:14px;width:100%">Weiß ich nicht</button>`) + (kannReden && z ? `<button data-a="hoer" style="margin-top:14px">Anhören</button>` : '');
  } else if (q.a === 'diktat') {
    h += `<h2 id="frage" tabindex="-1">Hör zu und schreib den Satz auf.</h2>${kannReden || STIMME[q.id.split('-')[0]] ? `<div class="reihe">${STIMME[q.id.split('-')[0]] && S.i === 0 ? '<button data-a="geschichte">Ganze Geschichte</button>' : ''}<button class="haupt" data-a="vor" data-x="0.85">Vorlesen</button><button data-a="vor" data-x="0.6">Langsam</button><button data-a="blitz">Kurz zeigen</button></div>` : `<button class="haupt" data-a="blitz">5 Sekunden zeigen</button>`}<p id="blitz" style="min-height:60px;font-size:20px;font-weight:800;padding:12px 0" aria-live="off"></p>` + (z ? `<div class="diff">${S.diff.html}</div>${echo(S.diff.n ? `${S.diff.n} ${S.diff.n === 1 ? 'Stelle' : 'Stellen'} zum Verbessern` : 'Fehlerfrei!' + treffer, S.diff.n ? 'Grün ist die richtige Schreibweise. Auch Satzzeichen zählen.' : '')}` : `<form id="aform"><textarea id="ein" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Dein Satz"></textarea><button class="haupt" style="margin-top:12px;width:100%">Prüfen</button></form><button data-a="papier" style="margin-top:14px;width:100%">Ich habe auf Papier geschrieben</button>`);
  } else if (q.a === 'ueb') {
    h += `<p class="leise">Übersetze ins Englische.</p><h2 id="frage" tabindex="-1">${esc(q.f)}</h2>` + (z ? (S.zu === 1 ? echo('Richtig!' + treffer, esc(q.l[0])) : `${S.diff ? `<div class="diff">${S.diff.html}</div>` : ''}<div class="hinweis" role="status"><h3>${S.diff ? 'Vergleiche mit dieser Lösung' : 'Lösung'}</h3><p style="margin-top:6px">${esc(q.l[0])}</p></div><p style="margin:14px 0">Es gibt oft mehrere richtige Übersetzungen. War deine auch richtig?</p><div class="reihe"><button class="haupt" data-a="selbst" data-x="1">Ja, stimmt</button><button data-a="selbst" data-x="0">Noch nicht</button></div>`) : `<form id="aform"><textarea id="ein" style="min-height:90px" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Deine Übersetzung"></textarea><button class="haupt" style="margin-top:12px;width:100%">Prüfen</button></form><button data-a="papier" style="margin-top:14px;width:100%">Ich habe auf Papier geschrieben</button>`);
  } else {
    h += `${S.m === 'tag' || S.m === 'endkampf' ? `<p class="leise">${esc(T[q.t].fach.name)}: ${esc(T[q.t].name)}</p>` : ''}<h2 id="frage" tabindex="-1">${tx(q.f, m)}</h2>${q.g ? `<div class="bild" style="${m ? 'background:none;border:0' : ''}">${zeichne(q.g)}</div>` : ''}`;
    if (q.a === 'wahl') h += `<div class="antw">${S.o.map((o, i) => `<button data-a="wahl" data-x="${i}" ${z ? 'disabled' : ''} class="${z ? o === q.l[0] ? 'r' : i === S.zu ? 'f' : '' : ''}">${tx(o, m)}</button>`).join('')}</div>`;
    if (q.a === 'tipp' && !z) h += `<form id="aform"><input id="ein" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Deine Antwort"><button class="haupt" style="margin-top:14px;width:100%">Prüfen</button></form>`;
    if (q.a === 'bild') h += `<div class="bild ${z ? 'fertig' : ''}">${zeichne(q.b)}</div>`;
    if (q.a === 'ordnen') h += `<div class="platz">${q.l.map((x, i) => `<div>${S.reihe[i] ? tx(S.reihe[i], m) : ''}</div>`).join('')}</div>${z ? '' : `<div class="antw">${S.o.filter(x => !S.reihe.includes(x)).map(x => `<button data-a="ordne" data-x="${S.o.indexOf(x)}">${tx(x, m)}</button>`).join('')}</div>${S.reihe.length ? '<button data-a="ordnezurueck" style="margin-top:14px">Letztes zurücknehmen</button>' : ''}`}`;
    if (z) { const lsg = q.a === 'tipp' ? `${S.ok1 ? '' : `Du hattest: ${esc(S.ein)}. `}Richtig ist: <b>${tx(q.l[0], m)}</b>. ` : q.a === 'ordnen' && !S.ok1 ? `Richtig ist: <b>${q.l.map(x => tx(x, m)).join(' → ')}</b>. ` : ''; h += echo(S.ok1 ? 'Richtig!' + treffer : 'Noch nicht', lsg + tx(q.e, m)); }
  }
  R.innerHTML = h;
  if (q.a === 'bild' && z) for (const e of R.querySelectorAll('.zone')) { if (e.dataset.z === q.z) e.classList.add('r'); else if (e.dataset.z === S.zu) e.classList.add('f'); }
  if (tr) R.querySelector('#kopf svg').classList.add('auf');
  if (z || (q.a === 'weg' && !q.schritte[S.schritt])) { $('echo')?.scrollIntoView({ block: 'nearest' }); R.querySelector('#echo .haupt')?.focus({ preventScroll: true }); }
  else if (!tr) { if (q.a === 'weg' && S.schritt) $('ein')?.focus(); else { scrollTo(0, 0); $('frage').focus({ preventScroll: true }); } }
}
// Antwort verbuchen
function werte(richtig, zu = richtig ? 1 : 0) { const q = S.l[S.i], wdh = S.i >= S.n; S.zu = zu; S.ok1 = richtig; if (!wdh) S.res[S.i] = richtig; S.letzt = G.antwort(P, q.id, richtig, heute(), wdh);
  if (S.m === 'endkampf' || S.m === 'waechter') { if (richtig) S.ok++; } else if (richtig && !wdh) S.ok++;
  S.dmg += S.letzt; if (!richtig && !wdh && !['waechter', 'endkampf', 'diktat', 'ueb'].includes(S.m)) S.l.push(q); sichern(); runde(richtig); }

function ende() {
  const p = S.n ? S.ok / S.n : 0, R = $('seite'); let t = '', x = '', bildN = 'velvor', kn = `<button class="haupt" data-a="nav" data-x="welt">Zur Welt</button>`;
  if (S.m === 'tag') { if (!P.heute.kampf) S.dmg += G.schaden(P, G.RUNDE, heute()); P.heute.kampf++; t = S.dmg ? `${S.dmg} Schaden!` : 'Gut geübt!'; x = `${S.ok} von ${S.n} gleich richtig. Velvor hat noch ${P.hp} Leben.`; kn += `<button data-a="tageskampf">Noch ein Kampf</button>`; }
  if (S.m === 'profi') { const id = S.x, win = p >= .8; if (win) P.krone[id] = 1; t = win ? '👑 Krone!' : 'Knapp!'; x = `${S.ok} von ${S.n} gleich richtig${S.dmg ? `, ${S.dmg} Schaden` : ''}. ` + (win ? 'Du bist jetzt Profi in diesem Level.' : 'Ab 8 von 10 gibt es die Krone.'); kn += `<button data-a="profi" data-x="${id}">Nochmal</button><button data-a="thema" data-x="${id}">Zum Level</button>`; }
  if (S.m === 'level') { const s = p >= .95 ? 3 : p >= .8 ? 2 : p >= .6 ? 1 : 0, id = S.x; P.sterne[id] = Math.max(sterne(id), s); t = s ? '★'.repeat(s) : 'Fast!'; const f = T[id].fach; x = `${S.ok} von ${S.n} gleich richtig${S.dmg ? `, ${S.dmg} Schaden` : ''}. ` + (s ? fachFertig(f) && !P.waechter[f.id] ? `Der Weg zum Wächter „${f.waechter[1]}“ ist frei!` : '' : 'Ab 6 von 10 gibt es den ersten Stern.'); kn += `<button data-a="level" data-x="${id}">Nochmal</button>`; const ex = ERKLAER.find(e => e.themen.includes(id)); if (ex && p < .95) kn += `<button data-a="erk" data-x="${ex.id}">Verstehen: ${esc(ex.titel)}</button>`; }
  if (S.m === 'waechter') { const f = T[S.l[0].t].fach, win = S.ok >= 6; bildN = 'waechter:' + f.waechter[0]; if (win) P.waechter[f.id] = 1; t = win ? 'Wächter besiegt!' : 'Er steht noch'; x = `${S.ok} von 8 richtig. ` + (win ? alleWaechter() ? 'Alle sechs sind besiegt. Velvor hat keinen Schutz mehr!' : `${f.name} gehört wieder dir.` : 'Du brauchst 6. Übe die Level noch einmal und komm zurück.'); }
  if (S.m === 'endkampf') { const win = S.ok >= 10; if (win) { P.siege++; P.stufe++; P.max = Math.min(1600, 1000 + 200 * P.siege); P.hp = P.max; P.heute.schaden = G.TAGESMAX; } t = win ? 'Velvor ist besiegt!' : 'Velvor hält noch stand'; x = `${S.ok} von 12 richtig. ` + (win ? 'Was für ein Kampf! Er kommt stärker zurück, aber das schaffst du auch.' : 'Du brauchst 10. Versuch es gleich noch einmal oder übe erst.'); if (!win) kn += `<button data-a="endkampf">Nochmal</button>`; }
  if (S.m === 'weg') { t = 'Sauber gerechnet!'; x = `${S.dmg} Schaden.`; kn += `<button data-a="weg" data-x="${S.x}">Neue Aufgaben</button>`; }
  if (S.m === 'vok') { t = `${S.ok} von ${S.n} gewusst`; x = `${S.dmg} Schaden. Falsche Wörter kommen morgen wieder.`; kn += `<button data-a="nav" data-x="vokabeln">Zu den Vokabeln</button>`; }
  if (S.m === 'diktat' || S.m === 'ueb') { t = `${S.ok} von ${S.n} richtig`; x = `${S.dmg} Schaden.`; kn += `<button data-a="nav" data-x="schreiben">Zum Schreiben</button>`; }
  sichern(); R.innerHTML = `<div class="ende"><div class="fig">${zeichne(bildN)}</div><h1 tabindex="-1" id="frage">${t}</h1><p>${esc(x)}</p><div class="reihe">${kn}</div></div>`; scrollTo(0, 0); $('frage').focus({ preventScroll: true }); S = { ...S, fertig: true };
}

/* ---------- Verstehen ---------- */
const ERK = {}; ERKLAER.forEach(e => ERK[e.id] = e);
let E = null, erkZurueck = '', erkZurueckX = '';
function erkStart(id) { const e = ERK[id]; E = { id, v: { ...(e.start || {}) }, zu: null, o: mix(e.check[1]), dmg: 0 };
  (e.regler || []).forEach(([k, , , , st]) => E.v[k] = st); erkZeig(); erkCheck(); }
function erkZeig() { const e = ERK[E.id]; let r; try { r = e.zeig(E.v); } catch (x) { r = ['', 'Diese Erklärung konnte nicht geladen werden.']; }
  $('ebild').innerHTML = r[0]; $('etext').innerHTML = r[1];
  (e.regler || []).forEach(([k]) => { const w = $(`er-${k}-w`); if (w) w.textContent = String(E.v[k]).replace('.', ','); });
  for (const b of document.querySelectorAll('.knoepfe button')) b.setAttribute('aria-pressed', String(E.v[b.dataset.k]) === b.dataset.w); }
function erkCheck() { const e = ERK[E.id], [f, l, x] = e.check, z = E.zu !== null, m = e.fach === 'Mathe';
  $('echeck').innerHTML = `<p style="font-weight:800;font-size:19px;margin-bottom:12px">${tx(f, m)}</p><div class="antw">${E.o.map((o, i) => `<button data-a="echeck" data-x="${i}" ${z ? 'disabled' : ''} class="${z ? o === l[0] ? 'r' : i === E.zu ? 'f' : '' : ''}">${tx(o, m)}</button>`).join('')}</div>` + (z ? `<div id="echo" role="status" style="margin-top:16px"><h3>${E.o[E.zu] === l[0] ? 'Richtig!' + (E.dmg ? ` ${E.dmg} Schaden` : '') : 'Noch nicht'}</h3><p>${tx(x, m)}</p></div>` : '');
  if (z) $('echo').scrollIntoView({ block: 'nearest' }); }

/* ---------- Vokabeln, Texte ---------- */
const vid = v => 'v-' + hash(v[0].toLowerCase() + '|' + v[1].toLowerCase());
const vokOk = (e, en) => en.split(/\s*[\/;,]\s*/).concat(en).some(x => eng(x).replace(/^(to|the|an?) /, '') === eng(e).replace(/^(to|the|an?) /, '') && eng(e));
function eintragen(l) { let n = 0; for (const [e, d] of l) { const v = [e.trim().slice(0, 120), d.trim().slice(0, 120)]; if (v[0] && v[1] && !P.vok.some(x => vid(x) === vid(v))) { P.vok.push(v); n++; } } sichern(); return n; }
const woerter = () => { const t = $('ftext'); if (t) $('fzahl').textContent = `${(t.value.match(/[\p{L}\p{N}'’-]+/gu) || []).length} Wörter`; };
const kopiere = async (s, info, feld) => { try { await navigator.clipboard.writeText(s); $(info).textContent = 'Kopiert!'; } catch (e) { $(feld).focus(); $(feld).select(); $(info).textContent = 'Text ist markiert. Lange drücken und kopieren.'; } };

/* ---------- Aktionen ---------- */
const A = {
  fach: x => geh('fach', x),
  jetzt(x) { const [f, i] = x.split('|'); P.jetzt[f] = +i; sichern(); const y = scrollY; geh('fach', f); scrollTo(0, y); },
  nav: (x, b) => b?.dataset.y ? geh(x, b.dataset.y) : geh(x),
  erk(x, b) { erkZurueck = b?.dataset.z || (ansicht === 'erklaer' ? erkZurueck : ansicht === 'welt' ? 'verstehen' : ansicht); erkZurueckX = b?.dataset.y || ''; if (S?.fertig && (S.m === 'level' || S.m === 'profi')) { erkZurueck = 'thema'; erkZurueckX = S.x; } geh('erklaer', x); },
  ek(x) { const [k, w] = x.split('|'); if (k === '=') { for (const p of w.split(';')) { const [a, b] = p.split('='); E.v[a] = +b; const r = $('er-' + a); if (r) r.value = b; } E.v['='] = w; } else E.v[k] = isNaN(+w) ? w : +w; erkZeig(); },
  echeck(x) { if (E.zu !== null) return; const e = ERK[E.id], r = E.o[+x] === e.check[1][0]; E.zu = +x; E.dmg = G.antwort(P, e.id, r, heute()); sichern(); erkCheck(); }, thema: x => geh('thema', x),
  abbruch() { const m = S.m, x = S.x; m === 'level' || m === 'weg' || m === 'profi' ? geh('thema', x) : geh(m === 'vok' ? 'vokabeln' : m === 'diktat' || m === 'ueb' ? 'schreiben' : 'welt'); },
  tageskampf() { tagPruefen(); los('tag', tagesfragen()); },
  profi(x) { const pr = mix(T[x].profi), rest = mix(T[x].liste).map(schwer).sort((a, b) => (b.a === 'tipp') - (a.a === 'tipp')); los('profi', mix(pr.concat(rest.slice(0, 10 - pr.length))), { x }); },
  level(x) { los('level', mix(T[x].liste).sort((a, b) => wert(a) - wert(b)).slice(0, 10), { x }); },
  waechterinfo(x) { const f = I.faecher.find(f => f.id === x); if (fachFertig(f)) return los('waechter', mix(f.themen.flatMap(t => T[t.id].liste)).slice(0, 8)); bericht = null; welt(); $('heute').insertAdjacentHTML('afterbegin', `<div class="hinweis" role="status"><b>${esc(f.waechter[1])} wartet noch.</b> Hol in jedem Level von ${esc(f.name)} bis zum aktuellen Kapitel mindestens einen Stern.</div>`); $('heute').scrollIntoView({ block: 'center' }); },
  endkampf() { los('endkampf', mix(I.faecher.flatMap(f => mix(f.themen.flatMap(t => T[t.id].liste)).slice(0, 2)))); },
  weg(x) { los('weg', [1, 2, 3].map((_, i) => ({ a: 'weg', t: x, id: `w-${x}-${i}`, ...T[x].weg() })), { x }); },
  weiter() { Object.assign(S, { hatteFehler: false, zu: null, letzt: 0, schritt: 0, falsch: 0, tipp: '', reihe: [], ein: '', diff: null }); S.i++; try { speechSynthesis.cancel(); } catch (e) {} misch(); runde(); },
  wahl(x) { if (S.zu === null) werte(S.o[+x] === S.l[S.i].l[0], +x); },
  ordne(x) { S.reihe.push(S.o[+x]); const q = S.l[S.i]; if (S.reihe.length === q.l.length) werte(q.l.every((v, i) => v === S.reihe[i])); else runde(true); },
  ordnezurueck() { S.reihe.pop(); runde(true); },
  rechne(x) { const q = S.l[S.i], s = q.schritte[S.schritt], n = v => String(v).trim().toLowerCase().replace(/[°\s]/g, '').replace(',', '.'), a = n(x), b = n(s.a); if (!a) return;
    if (a === b || (Number.isFinite(+a) && Math.abs(+a - +b) < 1e-9)) { S.schritt++; S.tipp = ''; S.falsch = 0; if (S.schritt === q.schritte.length) { S.ok++; S.res[S.i] = S.falsch === 0 && !S.hatteFehler; S.letzt = G.schaden(P, G.GELERNT, heute()); S.dmg += S.letzt; sichern(); } }
    else { S.falsch++; S.hatteFehler = true; S.tipp = (S.falsch > 1 ? `Die Lösung ist ${String(s.a).replace('.', ',')}. ` : 'Noch nicht. ') + 'Tipp: ' + s.tipp; } runde(); },
  vueben(x) { const l = (x === 'eigene' ? P.vok : I.vokabeln).map(v => ({ a: 'vok', en: v[0], de: v[1], id: vid(v) })); los('vok', mix(l).sort((a, b) => wert(a) - wert(b)).slice(0, 10)); },
  vviele() { const z = $('vviele').value.split('\n').filter(s => s.trim()), l = z.map(s => s.split(/\s*[=;\t]\s*|\s+[–-]\s+/)).filter(a => a.length >= 2 && a[0].trim() && a[1].trim()), n = eintragen(l.map(a => [a[0], a[1]])); zeigSeite('vokabeln'); $('vinfo').textContent = `${n} eingetragen${z.length > n ? `, ${z.length - n} übersprungen (doppelt oder ohne „=“)` : ''}.`; },
  vweg(x) { const [v] = P.vok.splice(+x, 1); delete P.q[vid(v)]; sichern(); const y = scrollY; zeigSeite('vokabeln'); scrollTo(0, y); geloescht = v; $('vinfo').innerHTML = `„${esc(v[0])}“ gelöscht. <button data-a="vzurueck">Rückgängig</button>`; $('vinfo').scrollIntoView({ block: 'center' }); },
  vzurueck() { if (geloescht) eintragen([geloescht]); geloescht = null; zeigSeite('vokabeln'); },
  weissnicht() { S.ein = ''; werte(false); }, hoer() { rede(S.l[S.i].en.replace(/\//g, ', '), 'en-GB', .9); },
  diktat(x) { los('diktat', I.diktate.find(d => d.id === x).saetze.map((s, i) => ({ a: 'diktat', s, id: `${x}-${i}` }))); },
  vor(x) { const q = S.l[S.i], [id, n] = q.id.split('-'); if (!spiel(id, +n, +x === 0.6 ? 0.75 : 1)) rede(q.s, 'de-DE', +x); }, geschichte() { spiel(S.l[S.i].id.split('-')[0], -1, 1); },
  blitz() { const e = $('blitz'), q = S.l[S.i]; e.textContent = q.s; setTimeout(() => { if (S?.l[S.i] === q && $('blitz')) $('blitz').textContent = ''; }, 5000); },
  papier() { const q = S.l[S.i]; if (q.a === 'ueb') { S.zu = 2; S.diff = null; runde(); } else { S.zu = 2; const R = $('seite'); $('aform').remove(); R.querySelector('[data-a=papier]').remove(); R.insertAdjacentHTML('beforeend', `<div class="hinweis" role="status"><h3>So ist es richtig</h3><p style="font-size:20px;margin-top:6px">${esc(q.s)}</p></div><p style="margin:14px 0">Vergleiche Wort für Wort. Auch Kommas zählen.</p><div class="reihe"><button class="haupt" data-a="selbst" data-x="1">Alles richtig</button><button data-a="selbst" data-x="0">Ich hatte Fehler</button></div>`); } },
  selbst(x) { const r = x === '1'; S.zu = null; const q = S.l[S.i]; if (S.i < S.n) S.res[S.i] = r; S.letzt = G.antwort(P, q.id, r, heute(), true); if (r) S.ok++; S.dmg += S.letzt; sichern(); A.weiter(); },
  uebersetzen(x) { los('ueb', I.uebersetzen.find(d => d.id === x).saetze.map(([f, l], i) => ({ a: 'ueb', f, l, id: `${x}-${i}` }))); },
  frei: x => geh('frei', x),
  freifertig(x) { const a = I.schreiben.find(s => s.id === x), n = parseInt($('fzahl').textContent), off = a.check.filter((_, i) => !$('fc' + i).checked).length; const i = $('finfo'); if (n < a.min) return i.textContent = `Noch ${a.min - n} Wörter bis zum Ziel.`; if (off) return i.textContent = `Hake erst alle Punkte ab, ${off} ${off === 1 ? 'fehlt' : 'fehlen'} noch.`; if (P.heute.text) return i.textContent = 'Gespeichert. Schaden gibt es für einen Text pro Tag.'; P.heute.text = 1; const s = G.schaden(P, 30, heute()); sichern(); i.textContent = s ? `Stark! ${s} Schaden für Velvor.` : "Stark! Gespeichert. Mehr Schaden geht heute nicht."; },
  freikopie() { kopiere($('ftext').value, 'finfo', 'ftext'); },
  codeholen() { const c = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(P)))); $('code').value = c; kopiere(c, 'cinfo', 'code'); },
  codeladen() { let p = null; try { p = pruef(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob($('code').value.trim()), c => c.charCodeAt(0))))); } catch (e) {} if (!p) return $('cinfo').textContent = 'Dieser Code passt nicht. Hast du ihn ganz kopiert?'; P = p; tagPruefen(); zeigSeite('mehr'); $('cinfo').textContent = 'Fortschritt geladen!'; }
};
let geloescht = null;
addEventListener('input', e => { if (e.target.dataset?.ek && E) { E.v[e.target.dataset.ek] = +e.target.value; erkZeig(); } });
addEventListener('click', e => { const z = e.target.closest('.zone'); if (z && S && !S.fertig && S.zu === null && S.l[S.i]?.a === 'bild') return werte(z.dataset.z === S.l[S.i].z, z.dataset.z); const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.x, b); });
addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('zone')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
addEventListener('submit', e => { e.preventDefault();
  if (e.target.id === 'vform') { const a = $('ven').value, b = $('vde').value; if (!a.trim() || !b.trim()) return $('vinfo').textContent = 'Bitte beide Felder ausfüllen.'; const n = eintragen([[a, b]]); zeigSeite('vokabeln'); $('vinfo').textContent = n ? `„${a.trim()}“ eingetragen.` : 'Das Wort steht schon in deiner Liste.'; $('ven').focus(); return; }
  const q = S.l[S.i], v = $('ein').value; if (!v.trim()) return; S.ein = v.trim();
  if (q.a === 'weg') return A.rechne(v);
  if (q.a === 'vok') return werte(vokOk(v, q.en));
  if (q.a === 'diktat') { S.diff = vergleich(v, q.s); return werte(!S.diff.n); }
  if (q.a === 'ueb') { if (q.l.some(x => eng(x) === eng(v))) return werte(true); S.diff = vergleich(v, q.l[0]); S.zu = 2; return runde(); }
  werte(q.l.some(x => norm(x, q.genau) === norm(v, q.genau))); });
addEventListener('input', e => { if (e.target.id === 'ftext') { P.texte[e.target.dataset.id] = e.target.value; woerter(); sichern(); } });
addEventListener('change', e => { if (e.target.id === 'pause') { P.pause = e.target.value; sichern(); $('pinfo').textContent = P.pause ? 'Gespeichert. Gute Erholung!' : 'Pause beendet.'; } });
addEventListener('visibilitychange', () => { if (!document.hidden && ansicht === 'welt' && !S && P.heute.tag !== heute()) geh('welt'); });

/* ---------- Start ---------- */
const hot = window.claude?.hot;
KOPF.init({ P: () => P, sichern: () => sichern(), zeige: h => { $('seite').innerHTML = h; scrollTo(0, 0); }, nav: () => geh('kopf') });
const start = d => { if (d?.S && d.S.l && !d.S.fertig) { tagPruefen(); S = d.S; runde(); } else geh(SEITEN[d?.ansicht] ? d.ansicht : 'welt', d?.seitenX); };
hot?.snapshot?.(() => ({ S, ansicht, seitenX })); hot?.ready ? hot.ready(start) : start(hot?.data);
// Offline-Modus: klappt auf der eigenen Adresse (z. B. GitHub Pages), nicht in der Vorschau bei Claude
try { if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
