// Bereich „Verstehen“: interaktive Erklärungen, WARUM etwas so ist.
// Jede Erklärung: regler [id, Beschriftung, min, max, Start, Schritt?], knoepfe [Schlüssel, [[Wert, Beschriftung], ...]],
// zeig(v) gibt [Bild, Text] zurück, check = Kontrollfrage [Frage, [richtig, falsch, ...], Erklärung].
// themen = Level, bei denen die Erklärung als Knopf erscheint.
{
const INK = '#4a1133', P = '#f2709c', Y = '#ffd23f', W = '#fff';
const T = 'font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#4a1133"';
const B = (z, n) => `<span class="b"><i>${z}</i><i>${n}</i></span>`;
const ggT = (a, b) => b ? ggT(b, a % b) : a;
const K = x => String(Math.round(x * 100) / 100).replace('.', ',');
const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
function balken(n, z, o = {}) {
  const { x = 10, y = 10, w = 380, h = 44, f = P, fein = 1, z2 = 0, f2 = Y } = o, m = n * fein; let s = '';
  for (let i = 0; i < m; i++) s += `<rect x="${x + i * w / m}" y="${y}" width="${w / m}" height="${h}" fill="${i < z * fein ? f : i < (z + z2) * fein ? f2 : W}" stroke="${INK}" stroke-width="1.2"/>`;
  for (let i = 0; i < n; i++) s += `<rect x="${x + i * w / n}" y="${y}" width="${w / n}" height="${h}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return s;
}
const gekuerzt = (z, n) => { const g = ggT(z, n) || 1; return n / g === 1 ? `${z / g}` : B(z / g, n / g); };

window.ERKLAER = [
/* ===================== MATHE ===================== */
{ id: 'x-bruch', fach: 'Mathe', titel: 'Was ein Bruch bedeutet', frage: 'Was sagen Zähler und Nenner eigentlich?', themen: ['m-bild'],
  regler: [['n', 'Nenner: Teile pro Ganzes', 1, 12, 4], ['z', 'Zähler: gefärbte Teile', 0, 24, 3]],
  zeig(v) { const n = v.n, z = Math.min(v.z, 3 * n), g = Math.max(1, Math.ceil(z / n)); let s = '';
    for (let k = 0; k < g; k++) s += balken(n, Math.min(n, Math.max(0, z - k * n)), { y: 10 + k * 56 });
    const y = 10 + g * 56 + 22; s += `<path d="M20 ${y}H380" stroke="${INK}" stroke-width="3"/>`;
    for (let i = 1; i < 3 * n; i++) if (i % n) s += `<path d="M${20 + i * 120 / n} ${y - 6}v12" stroke="${INK}" stroke-width="1.5"/>`;
    for (let i = 0; i <= 3; i++) s += `<path d="M${20 + i * 120} ${y - 11}v22" stroke="${INK}" stroke-width="3"/><text x="${20 + i * 120}" y="${y + 32}" text-anchor="middle" ${T}>${i}</text>`;
    s += `<circle cx="${20 + z / n * 120}" cy="${y}" r="9" fill="#d81b6a" stroke="${W}" stroke-width="3"/>`;
    const r = z === 0 ? 'Nichts ist gefärbt, der Bruch ist 0.' : z === n ? `Alle Teile sind gefärbt: ${B(z, n)} = 1 Ganzes.` : z > n ? `Das ist mehr als ein Ganzes: ${B(z, n)} = ${Math.floor(z / n)}${z % n ? ' ' + B(z % n, n) : ''}.` : `Weniger als ein Ganzes, deshalb liegt der Punkt zwischen 0 und 1.`;
    return [svg(400, y + 44, s, 'Bruch als Balken und auf dem Zahlenstrahl'),
      `<p class="gross">${B(z, n)}</p><p><b>Nenner ${n}:</b> Das Ganze ist in ${n} gleich große Teile geschnitten. Er „benennt“ die Stücke: ${['', 'Ganze', 'Halbe', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel', 'Siebtel', 'Achtel', 'Neuntel', 'Zehntel', 'Elftel', 'Zwölftel'][n]}.</p><p><b>Zähler ${z}:</b> Er zählt, wie viele dieser Stücke gemeint sind.</p><p>${r}</p>${v.z > z ? '<p class="leise">Mehr als 3 Ganze passen nicht ins Bild.</p>' : ''}`]; },
  check: ['Was sagt der Nenner?', ['In wie viele gleiche Teile das Ganze geteilt ist', 'Wie viele Teile gefärbt sind', 'Wie groß das Ganze ist'], 'Der Nenner benennt die Stückgröße, der Zähler zählt die Stücke.'] },

{ id: 'x-erweitern', fach: 'Mathe', titel: 'Warum Erweitern nichts ändert', frage: 'Warum darf man oben und unten mit derselben Zahl malnehmen?', themen: ['m-kuerzen'],
  knoepfe: [['b', [['1/2', '1/2'], ['2/3', '2/3'], ['3/4', '3/4'], ['2/5', '2/5']]]], regler: [['k', 'Jedes Stück zerschneiden in', 1, 6, 1]], start: { b: '2/3' },
  zeig(v) { const [z, n] = v.b.split('/').map(Number), k = v.k;
    return [svg(400, 120, balken(n, z, { fein: k, y: 14, h: 70 }) + `<text x="200" y="112" text-anchor="middle" ${T}>${z * k} von ${n * k} Stücken gefärbt</text>`, 'Balken mit feiner geschnittenen Stücken'),
      `<p class="gross">${B(z, n)} = ${B(`${z}·${k}`, `${n}·${k}`)} = ${B(z * k, n * k)}</p><p>Du schneidest jedes Stück in ${k} kleinere. Dann gibt es ${k}-mal so viele Stücke (Nenner), und ${k}-mal so viele sind gefärbt (Zähler).</p><p><b>Die gefärbte Fläche bleibt genau gleich groß.</b> Deshalb ändert sich der Wert nicht.</p><p>Kürzen ist der Weg zurück: Du klebst kleine Stücke wieder zu großen zusammen.</p>`]; },
  check: ['Warum ändert Erweitern den Wert nicht?', ['Die Stücke werden kleiner, dafür gibt es entsprechend mehr', 'Weil Malnehmen Brüche immer größer macht', 'Weil man nur den Nenner ändert'], 'Mehr, aber kleinere Stücke: Die Menge bleibt gleich.'] },

{ id: 'x-plus', fach: 'Mathe', titel: 'Warum gleiche Nenner nötig sind', frage: 'Warum kann man 1/2 + 1/3 nicht einfach zusammenzählen?', themen: ['m-addieren'],
  knoepfe: [['a', [['1/2+1/3', '1/2 + 1/3'], ['1/4+1/6', '1/4 + 1/6'], ['2/3+1/4', '2/3 + 1/4'], ['3/4-1/3', '3/4 − 1/3']]], ['s', [[1, '1. Anschauen'], [2, '2. Gleich groß schneiden'], [3, '3. Zusammenrechnen']]]], start: { a: '1/2+1/3', s: 1 },
  zeig(v) { const m = v.a.includes('-'), [p, q] = v.a.split(/[+-]/), [a, b] = p.split('/').map(Number), [c, d] = q.split('/').map(Number), H = b * d / ggT(b, d), x = a * H / b, y = c * H / d, o = m ? '−' : '+', s = +v.s;
    let g, t;
    if (s < 3) { const f = s === 2;
      g = svg(400, 140, balken(b, a, { y: 10, fein: f ? H / b : 1 }) + balken(d, c, { y: 80, f: Y, fein: f ? H / d : 1 }), 'Zwei Brüche als Balken');
      t = f ? `<p>Beide Balken in ${H}tel geschnitten: ${B(a, b)} = ${B(x, H)} und ${B(c, d)} = ${B(y, H)}.</p><p>Jetzt sind alle Stücke <b>gleich groß</b>. ${H} ist der Hauptnenner, die kleinste Zahl, in die beide Nenner passen.</p>`
        : `<p>Die rosa Stücke sind ${['', '', 'Halbe', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel'][b]}, die gelben ${['', '', 'Halbe', 'Drittel', 'Viertel', 'Fünftel', 'Sechstel'][d]}. Sie sind <b>verschieden groß</b>.</p><p>Das ist wie Äpfel plus Birnen: Man kann sie nicht einfach zu einer Sorte zusammenzählen. Erst müssen alle Stücke gleich groß sein.</p>`; }
    else { const r = m ? x - y : x + y;
      g = svg(400, 90, m ? balken(H, x - y, { y: 10, z2: y, f2: '#ffd3e0' }) + `<text x="200" y="84" text-anchor="middle" ${T}>${y} von ${x} rosa Stücken weggenommen</text>` : balken(H, x, { y: 10, z2: y }) + `<text x="200" y="84" text-anchor="middle" ${T}>${x} rosa + ${y} gelbe Stücke</text>`, 'Ergebnis als Balken');
      t = `<p class="gross">${B(x, H)} ${o} ${B(y, H)} = ${B(r, H)}${ggT(r, H) > 1 ? ' = ' + gekuerzt(r, H) : ''}</p><p>Jetzt zählst du nur die Stücke: ${x} ${o} ${y} = ${r}.</p><p><b>Der Nenner bleibt ${H}</b>, weil die Stücke beim Zusammenlegen nicht kleiner oder größer werden. Darum addiert man die Nenner nie.</p>`; }
    return [g, t]; },
  check: ['Warum addiert man die Nenner nicht?', ['Der Nenner sagt nur, wie groß die Stücke sind, und das ändert sich nicht', 'Weil man Nenner nie verändern darf', 'Weil man sonst durch null teilt'], 'Zusammenlegen ändert die Stückgröße nicht.'] },

{ id: 'x-mal', fach: 'Mathe', titel: 'Bruch mal Bruch', frage: 'Warum wird ein Bruch beim Malnehmen kleiner?', themen: ['m-malgeteilt'],
  regler: [['b', 'Spalten (erster Nenner)', 2, 6, 2], ['a', 'davon rosa (erster Zähler)', 1, 6, 1], ['d', 'Zeilen (zweiter Nenner)', 2, 6, 3], ['c', 'davon gelb (zweiter Zähler)', 1, 6, 2]],
  zeig(v) { const b = v.b, d = v.d, a = Math.min(v.a, b), c = Math.min(v.c, d), L = 220, x0 = 90, y0 = 10; let s = '';
    for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) s += `<rect x="${x0 + i * L / b}" y="${y0 + j * L / d}" width="${L / b}" height="${L / d}" fill="${i < a && j < c ? '#d81b6a' : i < a ? '#ffc2d4' : j < c ? '#ffe9a3' : W}" stroke="${INK}" stroke-width="1.5"/>`;
    s += `<rect x="${x0}" y="${y0}" width="${L}" height="${L}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
    return [svg(400, 240, s, 'Quadrat mit Spalten und Zeilen'),
      `<p class="gross">${B(c, d)} von ${B(a, b)} = ${B(a * c, b * d)}${ggT(a * c, b * d) > 1 ? ' = ' + gekuerzt(a * c, b * d) : ''}</p><p>Rosa ist ${B(a, b)} des Quadrats. Davon nimmst du nur ${B(c, d)}: Das ist das <b>dunkle</b> Feld.</p><p>Es sind ${a}·${c} = ${a * c} von ${b}·${d} = ${b * d} Kästchen. Genau deshalb rechnet man <b>Zähler mal Zähler</b> und <b>Nenner mal Nenner</b>.</p><p>„Mal“ heißt hier „davon“. Wer nur einen Teil von einem Teil nimmt, bekommt weniger als vorher.</p>`]; },
  check: ['Warum ist 1/2 · 1/3 kleiner als 1/2?', ['Man nimmt nur ein Drittel von der Hälfte', 'Weil Malnehmen immer kleiner macht', 'Weil 3 größer als 2 ist'], '1/3 von 1/2 sind 1/6, also weniger als die Hälfte.'] },

{ id: 'x-geteilt', fach: 'Mathe', titel: 'Geteilt durch einen Bruch', frage: 'Warum rechnet man „mal Kehrwert“?', themen: ['m-malgeteilt'],
  regler: [['g', 'Wie viele Ganze?', 1, 4, 2], ['n', 'Geteilt durch 1 durch …', 2, 6, 4]],
  zeig(v) { const g = v.g, n = v.n; let s = '';
    for (let k = 0; k < g; k++) for (let i = 0; i < n; i++) { const x = 10 + i * 380 / n, y = 10 + k * 56, nr = k * n + i + 1;
      s += `<rect x="${x}" y="${y}" width="${380 / n}" height="44" fill="${nr % 2 ? P : Y}" stroke="${INK}" stroke-width="3"/><text x="${x + 190 / n}" y="${y + 28}" text-anchor="middle" ${T}>${nr}</text>`; }
    return [svg(400, 14 + g * 56, s, 'Ganze in kleine Stücke geteilt und durchgezählt'),
      `<p class="gross">${g} : ${B(1, n)} = ${g} · ${n} = ${g * n}</p><p>„${g} geteilt durch ${B(1, n)}“ fragt: <b>Wie oft passt ein ${B(1, n)} in ${g} Ganze?</b></p><p>In jedes Ganze passen ${n} Stück. Bei ${g} Ganzen sind es ${g} · ${n} = ${g * n}.</p><p>Darum ist <b>geteilt durch ${B(1, n)} dasselbe wie mal ${n}</b>. ${n} ist der Kehrwert von ${B(1, n)}: Zähler und Nenner tauschen.</p>`]; },
  check: ['Wie oft passt 1/4 in 3?', ['12', '3/4', '7'], 'In jedes Ganze passen 4 Viertel: 3 · 4 = 12.'] },

{ id: 'x-prozent', fach: 'Mathe', titel: 'Prozent im Hunderterfeld', frage: 'Was heißt eigentlich „Prozent“?', themen: ['m-prozent', 'm-dezimal'],
  regler: [['p', 'Prozent', 0, 100, 25]],
  zeig(v) { const p = v.p; let s = '';
    for (let i = 0; i < 100; i++) s += `<rect x="${60 + (i % 10) * 28}" y="${6 + Math.floor(i / 10) * 28}" width="26" height="26" rx="3" fill="${i < p ? P : W}" stroke="${INK}" stroke-width="1.5"/>`;
    return [svg(400, 292, s, 'Hunderterfeld'),
      `<p class="gross">${p} % = ${B(p, 100)}${p && ggT(p, 100) > 1 ? ' = ' + gekuerzt(p, 100) : ''} = ${K(p / 100)}</p><p>„Prozent“ kommt aus dem Lateinischen und heißt <b>„von hundert“</b>. Jedes Kästchen ist 1 %.</p><p>Darum kann man jede Prozentzahl als Bruch mit Nenner 100 schreiben, und als Dezimalzahl mit Hundertsteln.</p>`]; },
  check: ['Wie viel Prozent sind 3/4?', ['75 %', '34 %', '0,75 %'], '3/4 = 75/100 = 75 %.'] },

{ id: 'x-komma', fach: 'Mathe', titel: 'Das Komma „wandert“', frage: 'Warum verschiebt sich das Komma bei · 10?', themen: ['m-dezimal'],
  knoepfe: [['e', [[-2, ': 100'], [-1, ': 10'], [0, '3,47'], [1, '· 10'], [2, '· 100'], [3, '· 1000']]]], start: { e: 0 },
  zeig(v) { const e = +v.e, kopf = ['T', 'H', 'Z', 'E', 'z', 'h', 't', 'zt'], st = Array(8).fill('');
    '347'.split('').forEach((d, i) => st[3 + i - e] = d);
    const erst = st.findIndex(Boolean), letzt = 7 - [...st].reverse().findIndex(Boolean);
    for (let i = Math.min(erst, 3); i <= Math.max(letzt, 3); i++) if (!st[i]) st[i] = '0';
    const tab = `<div class="scroll"><table class="stelle"><tr>${kopf.map((k, i) => `<th class="${i === 3 ? 'k' : ''}">${k}</th>`).join('')}</tr><tr>${st.map((d, i) => `<td class="${i === 3 ? 'k' : ''} ${d && '347'.includes(d) && d !== '0' ? 'z' : ''}">${d}</td>`).join('')}</tr></table></div>`;
    const wert = (347 * 10 ** (e - 2)).toLocaleString('de-DE', { maximumFractionDigits: 4, useGrouping: false });
    return [tab, `<p class="gross">${wert}</p><p>T = Tausender, H = Hunderter, Z = Zehner, E = Einer, z = Zehntel, h = Hundertstel, t = Tausendstel.</p><p>Beim Malnehmen mit 10 wird jede Ziffer 10-mal so viel wert und <b>rückt eine Stelle nach links</b>. Das Komma bleibt eigentlich hinter den Einern stehen. Für uns sieht es nur so aus, als würde es wandern.</p>`]; },
  check: ['Was ist 0,25 · 100?', ['25', '2,5', '0,0025'], 'Zwei Stellen nach links: 25.'] },

/* ===================== DEUTSCH ===================== */
{ id: 'x-dass', fach: 'Deutsch', titel: 'das oder dass?', frage: 'Wie findet man heraus, ob man „dass“ schreibt?', themen: ['d-rechtschreibung'],
  knoepfe: [['s', [[0, 'Satz 1'], [1, 'Satz 2'], [2, 'Satz 3'], [3, 'Satz 4'], [4, 'Satz 5']]], ['p', [[0, 'Lücke'], [1, 'Probe machen']]]], start: { s: 0, p: 0 },
  zeig(v) { const L = [['Das Buch, ___ auf dem Tisch liegt, gehört mir.', 'welches', 1, 'Es steht für „das Buch“.'], ['Ich glaube, ___ es morgen regnet.', 'welches', 0, 'Es verbindet zwei Sätze.'], ['___ ist mein Lieblingslied.', 'Dieses', 1, 'Es zeigt auf ein Lied.'], ['Sie freut sich, ___ du kommst.', 'welches', 0, 'Es verbindet zwei Sätze.'], ['Er sagt, ___ Spiel war toll.', 'dieses', 1, 'Es ist der Begleiter von „Spiel“.']][+v.s];
    const p = +v.p, ok = L[2];
    return [`<p class="satz">${L[0].replace('___', p ? `<mark class="${ok ? 'gut' : 'schlecht'}">${L[1]}</mark>` : '<span class="luecke">___</span>')}</p>`,
      p ? `<p class="gross">${ok ? (+v.s === 2 ? 'Das' : 'das') : 'dass'}</p><p>„${L[1]}“ ${ok ? '<b>passt</b>' : '<b>passt nicht</b>'}. ${L[3]}</p>` : `<p>Ersetze die Lücke im Kopf durch <b>dieses</b> oder <b>welches</b>. Tipp dann auf „Probe machen“.</p>`]
      .map((x, i) => i ? x + `<p class="leise">Merke: <b>das</b> ist Begleiter oder Stellvertreter eines Nomens, man kann „dieses“ oder „welches“ einsetzen. <b>dass</b> verbindet zwei Sätze, dort passt nichts davon.</p>` : x); },
  check: ['Ich weiß, ___ du recht hast.', ['dass', 'das'], '„Ich weiß, welches du recht hast“ passt nicht, also dass.'] },

{ id: 'x-ss', fach: 'Deutsch', titel: 's, ss oder ß?', frage: 'Woran hört man, ob ss oder ß kommt?', themen: ['d-rechtschreibung', 'd-dehnung'],
  knoepfe: [['w', [[0, 'Fuß'], [1, 'Fluss'], [2, 'Straße'], [3, 'Tasse'], [4, 'heiß'], [5, 'Biss'], [6, 'Maus'], [7, 'Gras']]]], start: { w: 0 },
  zeig(v) { const L = [['F', 'u', 'ß', 1, 'Das u ist lang, das s ist scharf (zischt).'], ['Fl', 'u', 'ss', 0, 'Das u ist kurz.'], ['Str', 'a', 'ße', 1, 'Das a ist lang, das s zischt.'], ['T', 'a', 'sse', 0, 'Das a ist kurz.'], ['h', 'ei', 'ß', 1, 'ei ist ein Doppellaut, er zählt wie ein langer Vokal.'], ['B', 'i', 'ss', 0, 'Das i ist kurz.'], ['M', 'au', 's', 1, 'Verlängere das Wort: die Mäuse. Das s summt, also einfaches s.'], ['Gr', 'a', 's', 1, 'Verlängere: die Gräser. Das s summt, also einfaches s.']][+v.w];
    return [`<p class="wort">${L[0]}<span class="${L[3] ? 'vl' : 'vk'}">${L[1]}</span>${L[2]}</p><p class="leise" style="text-align:center">${L[3] ? 'langer Strich = lang gesprochen' : 'Punkt = kurz gesprochen'}</p>`,
      `<p>${L[4]}</p><ul class="regel"><li><b>Kurzer Vokal</b> davor: ss (Fluss, Tasse)</li><li><b>Langer Vokal oder ei, au, eu</b> und das s zischt: ß (Fuß, heiß)</li><li>Summt das s, wenn du das Wort verlängerst: s (Gras, Gräser)</li></ul><p>Sprich das Wort laut und langsam. Deine Ohren entscheiden.</p>`]; },
  check: ['Welches Wort ist richtig geschrieben?', ['Gruß', 'Gruss', 'Grus'], 'Das u ist lang und das s zischt (die Grüße), also ß.'] },

{ id: 'x-umstell', fach: 'Deutsch', titel: 'Satzglieder umstellen', frage: 'Woran erkennt man ein Satzglied?', themen: ['d-satzglieder'],
  knoepfe: [['s', [[0, 'Satz 1'], [1, 'Satz 2']]], ['r', [[0, 'Stellung 1'], [1, 'Stellung 2'], [2, 'Stellung 3']]]], start: { s: 0, r: 0 },
  zeig(v) { const S = [[[['Mia', 'Mia'], 'sub'], [['schenkt', 'schenkt'], 'pra'], [['ihrer Oma', 'Ihrer Oma'], 'dat'], [['morgen', 'Morgen'], 'zeit'], [['Blumen', 'Blumen'], 'akk']], [[['der Hund', 'Der Hund'], 'sub'], [['frisst', 'frisst'], 'pra'], [['im Garten', 'Im Garten'], 'ort'], [['einen Knochen', 'Einen Knochen'], 'akk']]][+v.s];
    const R = [[[0, 1, 2, 3, 4], [3, 1, 0, 2, 4], [2, 1, 0, 3, 4]], [[0, 1, 2, 3], [2, 1, 0, 3], [3, 1, 0, 2]]][+v.s][+v.r];
    const A = { sub: ['Subjekt', 'Wer oder was?'], pra: ['Prädikat', 'Was tut jemand?'], dat: ['Dativobjekt', 'Wem?'], akk: ['Akkusativobjekt', 'Wen oder was?'], zeit: ['Adverbiale der Zeit', 'Wann?'], ort: ['Adverbiale des Ortes', 'Wo?'] };
    return [`<div class="chips">${R.map((i, k) => `<span class="chip ${S[i][1]}">${S[i][0][k ? 0 : 1]}</span>`).join('')}<span class="chip punkt">.</span></div>`,
      `<p>Tipp verschiedene Stellungen an. Die bunten Blöcke wandern <b>immer als Ganzes</b>: „ihrer Oma“ kann man nicht auseinanderreißen. So erkennst du ein Satzglied (Umstellprobe).</p><p>Und schau aufs Prädikat: <b>Es bleibt immer an Stelle 2.</b></p><ul class="regel">${S.map(g => `<li><span class="chip mini ${g[1]}">${g[0][0]}</span> ${A[g[1]][0]}: ${A[g[1]][1]}</li>`).join('')}</ul>`]; },
  check: ['Woran erkennst du ein Satzglied?', ['Die Wörter bleiben beim Umstellen zusammen', 'Es steht immer am Anfang', 'Es ist immer ein Nomen'], 'Was sich nur gemeinsam verschieben lässt, ist ein Satzglied.'] },

/* ===================== ENGLISCH ===================== */
{ id: 'x-zeiten', fach: 'Englisch', titel: 'Zeitformen auf dem Zeitstrahl', frage: 'Wann nimmt man welche Zeitform?', themen: ['e-present', 'e-past', 'e-perfect', 'e-future'],
  knoepfe: [['z', [[0, 'simple present'], [1, 'present progressive'], [2, 'simple past'], [3, 'present perfect'], [4, 'going to'], [5, 'will']]]], start: { z: 2 },
  zeig(v) { const z = +v.z, J = 230, ach = `<path d="M15 100H385" stroke="${INK}" stroke-width="4"/><path d="M385 100l-14-8v16z" fill="${INK}"/><path d="M${J} 74v52" stroke="#d81b6a" stroke-width="4"/><text x="${J}" y="150" text-anchor="middle" ${T}>jetzt</text><text x="20" y="150" ${T} font-weight="400">früher</text><text x="380" y="150" text-anchor="end" ${T} font-weight="400">später</text>`;
    const pt = (x, f = P) => `<circle cx="${x}" cy="100" r="11" fill="${f}" stroke="${INK}" stroke-width="3"/>`;
    const Z = [[[60, 120, 180, 240, 300, 360].map(x => `<circle cx="${x}" cy="100" r="7" fill="${P}" stroke="${INK}" stroke-width="2.5"/>`).join('') + `<text x="200" y="60" text-anchor="middle" ${T}>immer wieder</text>`, 'simple present', 'I play / he plays', 'My brother plays football every Monday.', 'always, often, never, every day', 'Gewohnheiten und Dinge, die immer gelten.'],
      [`<path d="M195 100q9-26 18 0t18 0 18 0 18 0" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"/><text x="${J}" y="56" text-anchor="middle" ${T}>gerade jetzt</text>`, 'present progressive', 'am/is/are + -ing', 'Look! The dog is swimming.', 'now, at the moment, Look!', 'Etwas passiert genau in diesem Moment.'],
      [pt(110) + `<text x="110" y="64" text-anchor="middle" ${T}>vorbei</text>`, 'simple past', 'played / went', 'We went to England last summer.', 'yesterday, last week, ago, in 2025', 'Abgeschlossen, mit einem Zeitpunkt in der Vergangenheit.'],
      [pt(110) + `<path d="M110 86Q170 20 ${J - 6} 84" fill="none" stroke="#d81b6a" stroke-width="4"/><path d="M${J - 6} 86l-2-16-12 9z" fill="#d81b6a"/><text x="160" y="34" text-anchor="middle" ${T}>Folge zählt jetzt</text>`, 'present perfect', 'have/has + 3. Form', 'I have lost my key. (Ich komme nicht rein.)', 'already, just, ever, never, yet', 'Es ist passiert, aber wichtig ist das Ergebnis jetzt. Wann genau, ist egal.'],
      [pt(J, Y) + `<path d="M${J + 12} 100H318" stroke="#d81b6a" stroke-width="4"/><path d="M322 100l-14-8v16z" fill="#d81b6a"/>` + pt(335) + `<text x="${J}" y="64" text-anchor="middle" ${T}>Plan steht schon</text>`, 'going to', 'am/is/are going to + Grundform', 'I’m going to visit my grandma.', 'Pläne, oder man sieht es kommen', 'Die Entscheidung ist schon gefallen.'],
      [`<circle cx="335" cy="100" r="13" fill="${W}" stroke="${INK}" stroke-width="3" stroke-dasharray="5 4"/><text x="335" y="106" text-anchor="middle" ${T}>?</text><text x="335" y="64" text-anchor="middle" ${T}>vermutlich</text>`, 'will', 'will + Grundform', 'I think it will snow. / I’ll help you!', 'I think, maybe, probably', 'Vermutungen und spontane Entschlüsse.']][z];
    return [svg(400, 165, ach + Z[0], 'Zeitstrahl'), `<p class="gross" style="font-size:24px">${Z[1]}</p><p><b>Bildung:</b> ${Z[2]}</p><p><b>Beispiel:</b> <i>${Z[3]}</i></p><p><b>Signalwörter:</b> ${Z[4]}</p><p><b>Wann?</b> ${Z[5]}</p>`]; },
  check: ['„Look! It ___.“ (regnen)', ['is raining', 'rains', 'rained'], '„Look!“ heißt: genau jetzt, also present progressive.'] },

/* ===================== GESCHICHTE ===================== */
{ id: 'x-tag', fach: 'Geschichte', titel: 'Die Menschheit an einem Tag', frage: 'Wie lang war die Steinzeit wirklich?', themen: ['g-alt', 'g-jung', 'g-nil', 'g-griechen'],
  knoepfe: [['e', [[0, 'Erste Menschen'], [1, 'Lascaux'], [2, 'Erste Bauern'], [3, 'Bauern bei uns'], [4, 'Ägypten'], [5, 'Olympia'], [6, 'Jahr 0'], [7, 'Du']]]], start: { e: 2 },
  zeig(v) { const E = [[300000, 'Die ersten modernen Menschen (Homo sapiens) leben in Afrika.'], [17000, 'In der Höhle von Lascaux entstehen die berühmten Tierbilder.'], [12000, 'Im Fruchtbaren Halbmond beginnen Menschen mit Ackerbau.'], [7500, 'Bei uns in Mitteleuropa werden die Menschen sesshaft.'], [5000, 'Ägypten wird ein Reich mit Pharao.'], [2800, 'Die ersten Olympischen Spiele in Griechenland.'], [2026, 'Beginn unserer Zeitrechnung.'], [12, 'Du kommst auf die Welt.']], [j, t] = E[+v.e], min = 1440 * (1 - j / 300000);
    const h = Math.floor(min / 60), m = Math.floor(min % 60), sek = Math.round((min % 1) * 60), zeit = `${h}:${String(m).padStart(2, '0')}${j < 300 ? ':' + String(sek).padStart(2, '0') : ''} Uhr`;
    const w = a => { const r = (a / 1440) * 2 * Math.PI; return [100 + Math.sin(r), 100 - Math.cos(r)]; };
    let s = `<circle cx="100" cy="100" r="88" fill="${W}" stroke="${INK}" stroke-width="4"/><path d="M100 100L100 12A88 88 0 0 1 ${100 + 88 * Math.sin(Math.PI * 2 * 1360 / 1440)} ${100 - 88 * Math.cos(Math.PI * 2 * 1360 / 1440)}Z" fill="#ffd3e0" opacity="0"/>`;
    for (let i = 0; i < 24; i++) { const [x, y] = w(i * 60); s += `<path d="M${100 + (x - 100) * 80} ${100 + (y - 100) * 80}L${100 + (x - 100) * 88} ${100 + (y - 100) * 88}" stroke="${INK}" stroke-width="${i % 6 ? 1.5 : 4}"/>`; }
    E.forEach(([jj]) => { const [x, y] = w(1440 * (1 - jj / 300000)); s += `<circle cx="${100 + (x - 100) * 70}" cy="${100 + (y - 100) * 70}" r="3.5" fill="#d81b6a"/>`; });
    const [x, y] = w(min); s += `<path d="M100 100L${100 + (x - 100) * 76} ${100 + (y - 100) * 76}" stroke="#d81b6a" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${INK}"/>`;
    [[0, '0'], [360, '6'], [720, '12'], [1080, '18']].forEach(([a, l]) => { const [xx, yy] = w(a); s += `<text x="${100 + (xx - 100) * 62}" y="${106 + (yy - 100) * 62}" text-anchor="middle" ${T} font-size="14">${l}</text>`; });
    const balk = `<div class="tagbalken"><i style="width:${(12000 / 300000) * 100}%"></i></div><p class="leise">Rosa: alles ab den ersten Bauern. Der ganze Rest war Altsteinzeit.</p>`;
    return [svg(200, 200, s, 'Uhr, auf der 24 Stunden für 300 000 Jahre stehen').replace('<svg', '<svg style="max-width:240px"') + balk,
      `<p class="gross">${zeit}</p><p><b>vor etwa ${j.toLocaleString('de-DE')} Jahren:</b> ${t}</p><p>Stell dir vor, die ganze Geschichte des Homo sapiens (etwa 300 000 Jahre) wäre <b>ein einziger Tag</b>. Fast den ganzen Tag lang lebten die Menschen als Jäger und Sammler. Bauern gibt es erst seit kurz nach 23 Uhr, Ägypten erst seit 23:36 Uhr.</p><p class="leise">Alle Zahlen sind gerundet, Forschende schätzen sie unterschiedlich.</p>`]; },
  check: ['Welche Zeit war mit Abstand die längste?', ['Altsteinzeit', 'Jungsteinzeit', 'Ägypten'], 'Bis kurz nach 23 Uhr auf der Uhr war alles Altsteinzeit.'] },

{ id: 'x-nil', fach: 'Geschichte', titel: 'Das Jahr am Nil', frage: 'Warum konnte Ägypten in der Wüste reich werden?', themen: ['g-nil'],
  regler: [['m', 'Monat', 1, 12, 9]],
  zeig(v) { const m = v.m, h = [.25, .2, .15, .12, .1, .15, .45, .8, 1, .85, .45, .3][m - 1], wy = 178 - h * 66, nass = wy < 136;
    const zeitN = m >= 7 && m <= 10 ? ['Achet', 'Überschwemmung', '#79c2d1'] : m >= 11 || m <= 2 ? ['Peret', 'Aussaat und Wachstum', '#7dbb5b'] : ['Schemu', 'Ernte', '#f5a623'];
    let s = `<rect width="400" height="200" fill="#ffe9a8"/><circle cx="340" cy="38" r="20" fill="#ff8f5a"/><rect y="${wy}" width="400" height="${200 - wy}" fill="#4f8fd6"/>`;
    s += `<path d="M0 70L70 80 100 136H176L184 178H216L224 136H300L330 80 400 70V200H0Z" fill="#e2b66b"/><path d="M0 70L70 80 100 136H0Z" fill="#e9c98a"/><path d="M400 70L330 80 300 136H400Z" fill="#e9c98a"/>`;
    s += `<rect y="${wy}" width="400" height="${200 - wy}" fill="#4f8fd6" opacity="${nass ? .85 : 0}"/><path d="M176 136L184 178H216L224 136Z" fill="${wy < 178 ? '#4f8fd6' : '#e2b66b'}" clip-path="none"/>`;
    s += `<rect x="176" y="${Math.max(wy, 136)}" width="48" height="${178 - Math.max(wy, 136)}" fill="#4f8fd6"/>`;
    if (!nass) for (const x of [112, 132, 152, 248, 268, 288]) s += `<path d="M${x} 136v-14M${x - 5} 126l5 -4 5 4" stroke="${zeitN[0] === 'Schemu' ? '#c98a1a' : '#4f8a3a'}" stroke-width="4" fill="none"/>`;
    s += `<path d="M100 136H176M224 136H300" stroke="#6b4a2a" stroke-width="5"/><text x="10" y="62" ${T}>Wüste</text><text x="390" y="62" text-anchor="end" ${T}>Wüste</text><text x="200" y="196" text-anchor="middle" ${T} fill="#fff">Nil</text>`;
    const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    return [svg(400, 200, s, 'Querschnitt durch das Niltal'),
      `<p class="gross" style="font-size:24px">${MON[m - 1]}: ${zeitN[0]}</p><p>Jahreszeit der <b>${zeitN[1]}</b>.</p><p>Im Sommer regnet es im Hochland von Äthiopien sehr stark. Das Wasser fließt den Nil hinab, Ab Juli steigt der Nil, von August bis Oktober steht das Land neben dem Fluss unter Wasser.</p><p>Wenn das Wasser zurückgeht, bleibt <b>fruchtbarer schwarzer Schlamm</b> liegen. Darauf wächst Getreide, mitten in der Wüste. Die Ägypter nannten ihr Land deshalb „Kemet“, das schwarze Land.</p><p>Weil das jedes Jahr wiederkam, konnten sie planen: mit Kalender, Vorratsspeichern und Schreibern. So entstand die Hochkultur.</p><p class="leise">Die Monate sind ungefähr angegeben.</p>`]; },
  check: ['Woher kam das Hochwasser des Nils?', ['Von starken Sommerregen im Hochland von Äthiopien', 'Vom Mittelmeer', 'Von geschmolzenem Schnee in Ägypten'], 'Der Regen in Äthiopien ließ den Nil jedes Jahr anschwellen.'] },

/* ===================== ERDKUNDE ===================== */
{ id: 'x-gezeiten', fach: 'Erdkunde', titel: 'Wie Ebbe und Flut entstehen', frage: 'Warum kommt das Wasser zweimal am Tag?', themen: ['k-gezeiten', 'k-watt'],
  regler: [['t', 'Stunden nach Hochwasser', 0, 25, 0, .5]],
  zeig(v) { const t = v.t, th = 2 * Math.PI * t / 24.84, hgt = Math.cos(2 * th), fallend = Math.sin(2 * th) > 0;
    const px = 105 + 50 * Math.cos(th), py = 110 - 50 * Math.sin(th);
    let s = `<ellipse cx="105" cy="110" rx="86" ry="60" fill="#8fd0dc"/><circle cx="105" cy="110" r="50" fill="#7dbb5b" stroke="${INK}" stroke-width="2"/><circle cx="105" cy="110" r="3" fill="${INK}"/>`;
    s += `<circle cx="${px}" cy="${py}" r="9" fill="#d81b6a" stroke="${W}" stroke-width="3"/><circle cx="222" cy="40" r="15" fill="#d9d4e3" stroke="${INK}" stroke-width="2"/><text x="222" y="72" text-anchor="middle" ${T} font-size="14">Mond</text><path d="M205 52 195 64" stroke="${INK}" stroke-dasharray="3 3"/>`;
    let k = ''; for (let i = 0; i <= 50; i++) { const tt = i / 50 * 25, y = 110 - 40 * Math.cos(4 * Math.PI * tt / 24.84); k += (i ? 'L' : 'M') + (262 + i * 2.8).toFixed(1) + ' ' + y.toFixed(1); }
    s += `<path d="M262 110H404" stroke="${INK}" stroke-dasharray="4 4" opacity=".5"/><path d="${k}" fill="none" stroke="#4f8fd6" stroke-width="4"/><circle cx="${262 + t / 25 * 140}" cy="${110 - 40 * hgt}" r="8" fill="#d81b6a" stroke="${W}" stroke-width="3"/><text x="333" y="188" text-anchor="middle" ${T} font-size="14">Wasserstand</text>`;
    const zustand = hgt > .9 ? 'Hochwasser' : hgt < -.9 ? 'Niedrigwasser' : fallend ? 'Ebbe: Das Wasser fällt' : 'Flut: Das Wasser steigt';
    return [svg(410, 200, s, 'Erde mit zwei Flutbergen und Kurve des Wasserstands'),
      `<p class="gross" style="font-size:24px">${zustand}</p><p>Der rosa Punkt ist die Nordsee. Die Erde dreht sich einmal am Tag, der Punkt wandert also durch die beiden <b>Flutberge</b>.</p><p>Der Mond zieht das Wasser zu sich, so entsteht der Flutberg auf seiner Seite. Auf der anderen Seite gibt es einen zweiten, weil dort die Fliehkraft überwiegt.</p><p><b>Zwei Flutberge, eine Drehung: zweimal Hochwasser am Tag.</b> Weil der Mond selbst weiterwandert, dauert es von einem Hochwasser zum nächsten etwa 12 Stunden 25 Minuten.</p><p class="leise">Die Zeichnung ist stark vereinfacht und nicht maßstabsgetreu.</p>`]; },
  check: ['Warum gibt es zweimal am Tag Hochwasser?', ['Es gibt zwei Flutberge, und die Erde dreht sich darunter durch', 'Der Mond umkreist die Erde zweimal am Tag', 'Der Wind dreht zweimal am Tag'], 'Die Erde dreht sich einmal durch beide Flutberge.'] },

{ id: 'x-sturm', fach: 'Erdkunde', titel: 'Sturmflut und Deich', frage: 'Warum braucht die Küste Deiche?', themen: ['k-kueste'],
  regler: [['w', 'Wind (Beaufort)', 0, 12, 5]], knoepfe: [['sp', [[0, 'normale Flut'], [1, 'Springflut']]], ['d', [[1, 'mit Deich'], [0, 'ohne Deich']]]], start: { sp: 0, d: 1 },
  zeig(v) { const W2 = 1.5 + (+v.sp ? .5 : 0) + Math.max(0, v.w - 6) * .75, Y_ = m => 170 - m * 14, deich = +v.d;
    const boden = [[0, -3], [90, -3], [110, -1], [170, 0], [175, .5], [220, .5], ...(deich ? [[262, 8], [278, 8], [312, 1]] : []), [330, .5], [400, .5]];
    let s = `<rect width="400" height="220" fill="#ffe9a8"/><rect y="${Y_(W2)}" width="${deich && W2 < 8 ? 270 : 400}" height="${220 - Y_(W2)}" fill="#4f8fd6"/>`;
    s += `<path d="M${boden.map(([x, m]) => `${x} ${Y_(m)}`).join('L')}V220H0Z" fill="#a98a6a"/>`;
    if (deich) s += `<path d="M220 ${Y_(.5)}L262 ${Y_(8)}H278L312 ${Y_(1)}L330 ${Y_(.5)}Z" fill="#7dbb5b"/><text x="270" y="${Y_(8) - 8}" text-anchor="middle" ${T} font-size="14">Deich 8 m</text>`;
    s += `<path d="M352 ${Y_(.5)}V${Y_(2)}H384V${Y_(.5)}Z" fill="#e4514b"/><path d="M346 ${Y_(2)}L368 ${Y_(3.5)}L390 ${Y_(2)}Z" fill="#a82a63"/><text x="368" y="${Y_(.5) + 22}" text-anchor="middle" ${T} font-size="13">Marsch</text>`;
    s += `<path d="M0 ${Y_(0)}H400" stroke="${INK}" stroke-dasharray="4 4" opacity=".45"/><text x="6" y="${Y_(0) - 6}" ${T} font-size="12" font-weight="400">Meeresspiegel (0 m)</text><text x="8" y="${Y_(W2) - 8}" ${T} font-size="14" fill="#2f5f9e">Wasser ${K(W2)} m</text>`;
    const ok = deich ? (W2 < 8 ? `<b>Der Deich hält.</b> Er ist noch ${K(8 - W2)} m höher als das Wasser.` : 'Das Wasser läuft über den Deich!') : W2 > .5 ? '<b>Ohne Deich steht die Marsch unter Wasser.</b> Sie liegt kaum höher als der Meeresspiegel.' : 'Noch ist alles trocken.';
    return [svg(400, 220, s, 'Querschnitt durch die Küste mit Wasserstand'),
      `<p>${ok}</p><p>Starker Wind vom Meer drückt das Wasser gegen die Küste. Weil die Nordsee flach ist, staut es sich hoch: <b>Windstau</b>. Kommt das mit einer Flut zusammen, ist es eine Sturmflut. Bei einer Springflut (Vollmond, Neumond) ist es noch gefährlicher.</p><p>Der Deich ist zum Meer hin flach, damit die Wellen langsam auslaufen und ihn nicht zerschlagen.</p><p class="leise">Die Zahlen sind vereinfacht.</p>`]; },
  check: ['Wann ist eine Sturmflut am gefährlichsten?', ['Bei starkem Wind zur Springflut', 'Bei Windstille und Ebbe', 'Bei Nebel'], 'Windstau plus besonders hohe Flut.'] },

{ id: 'x-gradnetz', fach: 'Erdkunde', titel: 'Das Gradnetz der Erde', frage: 'Wie gibt man jedem Ort auf der Erde eine Adresse?', themen: ['k-gradnetz', 'k-asien'],
  regler: [['b', 'Breite (Süd − bis Nord +)', -80, 80, 50, 5], ['l', 'Länge (West − bis Ost +)', -180, 180, 10, 5]],
  knoepfe: [['=', [['b=50;l=10', 'Frankfurt'], ['b=40;l=-75', 'New York'], ['b=35;l=140', 'Tokio'], ['b=-35;l=20', 'Kapstadt'], ['b=55;l=40', 'Moskau']]]],
  zeig(v) { const b = v.b, l = v.l, x = 200 + l / 180 * 200, y = 100 - b / 90 * 100; let s = `<rect width="400" height="200" fill="#8fd0dc"/><path d="${KARTEN.welt}" fill="#ffd96b" stroke="#c9a23a" stroke-width=".6"/>`;
    for (let g = -150; g <= 180; g += 30) s += `<path d="M${200 + g / 180 * 200} 0V200" stroke="${INK}" stroke-width="${g ? .6 : 2.5}" opacity="${g ? .35 : .9}"/>`;
    for (let g = -60; g <= 60; g += 30) s += `<path d="M0 ${100 - g / 90 * 100}H400" stroke="${g ? INK : '#d81b6a'}" stroke-width="${g ? .6 : 2.5}" opacity="${g ? .35 : .9}"/>`;
    s += `<path d="M${x} 0V200M0 ${y}H400" stroke="#d81b6a" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="7" fill="#d81b6a" stroke="#fff" stroke-width="3"/><text x="203" y="196" ${T} font-size="11">0°</text><text x="4" y="96" ${T} font-size="11" fill="#d81b6a">Äquator</text>`;
    const std = l / 15, h = (12 + std + 24) % 24, uhr = `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
    const ort = `${Math.abs(b)}° ${b > 0 ? 'N' : b < 0 ? 'S' : ''}, ${Math.abs(l)}° ${l > 0 ? 'O' : l < 0 ? 'W' : ''}`.replace(/ ,/g, ',').trim();
    return [svg(400, 200, s, 'Weltkarte mit Gradnetz und einem Punkt'),
      `<p class="gross">${ort}</p><p><b>Breite:</b> Wie weit nördlich (N) oder südlich (S) vom <b>Äquator</b>? Höchstens 90°, das sind die Pole.</p><p><b>Länge:</b> Wie weit östlich (O) oder westlich (W) vom <b>Nullmeridian</b> durch London? Höchstens 180°.</p><p>Beides zusammen ist die Adresse eines Ortes, wie bei einem Spielbrett.</p><p><b>Sonnenzeit:</b> Wenn die Sonne über London am höchsten steht (12 Uhr Mittag), ist es hier nach der Sonne etwa <b>${uhr} Uhr</b>. Pro 15° nach Osten ist es eine Stunde später, nach Westen eine Stunde früher. Die echten Zeitzonen folgen oft Ländergrenzen, deshalb weicht die Uhrzeit etwas ab.</p>`]; },
  check: ['Wie viele Grad liegen zwischen zwei Zeitzonen?', ['15°', '24°', '1°'], '360° : 24 Stunden = 15°.'] },

/* ===================== BIO ===================== */
{ id: 'x-klassen', fach: 'Bio', titel: 'Vom Wasser an Land', frage: 'Warum sehen die Wirbeltierklassen so verschieden aus?', themen: ['b-klassen', 'b-lurche', 'b-voegel', 'b-fische'],
  knoepfe: [['k', [[0, 'Fische'], [1, 'Amphibien'], [2, 'Reptilien'], [3, 'Vögel'], [4, 'Säugetiere']]]], start: { k: 1 },
  zeig(v) { const k = +v.k, N = ['Fische', 'Amphibien', 'Reptilien', 'Vögel', 'Säugetiere'], F = ['#79c2d1', '#a9d08a', '#e2b66b', '#ffd23f', '#f2709c'];
    const D = [['Schuppen, schleimig', 'Kiemen', 'Laich ohne Schale, im Wasser', 'wechselwarm', 'Hering, Hai'], ['nackt und feucht', 'als Larve Kiemen, später Lunge und Haut', 'Laich ohne Schale, im Wasser', 'wechselwarm', 'Frosch, Molch'], ['trocken, Hornschuppen', 'Lunge', 'Eier mit ledriger Schale, an Land', 'wechselwarm', 'Eidechse, Schildkröte'], ['Federn', 'Lunge mit Luftsäcken', 'Eier mit Kalkschale, werden ausgebrütet', 'gleichwarm', 'Amsel, Pinguin'], ['Haare oder Fell', 'Lunge', 'lebende Junge, mit Milch gesäugt', 'gleichwarm', 'Hund, Delfin']];
    let s = `<rect width="400" height="130" fill="#e4f4f6"/><path d="M0 95C60 80 90 105 140 92V130H0Z" fill="#8fd0dc"/><path d="M140 92C200 80 300 84 400 78V130H140Z" fill="#cfe8c4"/>`;
    N.forEach((n, i) => { const x = 8 + i * 78, a = i === k; s += `<rect x="${x}" y="${a ? 14 : 26}" width="72" height="${a ? 62 : 46}" rx="6" fill="${F[i]}" stroke="${INK}" stroke-width="${a ? 4 : 2}"/><text x="${x + 36}" y="${a ? 52 : 54}" text-anchor="middle" ${T} font-size="${a ? 12 : 10.5}">${n}</text>`; });
    s += `<path d="M30 116H360" stroke="${INK}" stroke-width="3"/><path d="M370 116l-12-7v14z" fill="${INK}"/><text x="30" y="110" ${T} font-size="12" font-weight="400">Wasser</text><text x="355" y="110" text-anchor="end" ${T} font-size="12" font-weight="400">Land</text>`;
    const gleich = (r) => N.filter((_, i) => i !== k && D[i][r] === D[k][r]);
    const zeile = (r, l) => { const g = gleich(r); return `<div class="zeile"><p>${l}<span>${D[k][r]}</span></p><b class="leise" style="font-weight:400;text-align:right">${g.length ? 'genauso: ' + g.join(', ') : ''}</b></div>`; };
    return [svg(400, 130, s, 'Die fünf Wirbeltierklassen vom Wasser bis an Land'),
      `<h3 style="font-size:28px;margin:6px 0">${N[k]}</h3>${zeile(0, 'Haut')}${zeile(1, 'Atmung')}${zeile(2, 'Nachwuchs')}${zeile(3, 'Körpertemperatur')}<div class="zeile"><p>Beispiele<span>${D[k][4]}</span></p></div><p style="margin-top:14px">Alle haben eine Wirbelsäule. Je weiter weg vom Wasser eine Klasse lebt, desto besser schützt sie sich vor dem <b>Austrocknen</b>: erst Hornschuppen, dann Eier mit Schale. Vögel und Säugetiere halten zusätzlich ihre Körperwärme selbst (gleichwarm), dafür brauchen sie viel Futter.</p>`]; },
  check: ['Warum legen Amphibien ihre Eier ins Wasser?', ['Der Laich hat keine feste Schale und würde austrocknen', 'Weil Amphibien Fische sind', 'Damit die Eier schwimmen lernen'], 'Ohne Schale schützt nur das Wasser vor dem Austrocknen.'] },

{ id: 'x-frosch', fach: 'Bio', titel: 'Vom Laich zum Frosch', frage: 'Wie wird aus einer Kaulquappe ein Frosch?', themen: ['b-lurche'],
  regler: [['w', 'Wochen nach dem Ablaichen', 0, 16, 0]],
  zeig(v) { const w = v.w, i = w < 1 ? 0 : w < 7 ? 1 : w < 11 ? 2 : 3, X = [46, 148, 250, 350];
    const S = [['Laich', 'Der Frosch legt Eier mit einer Gallerthülle ins Wasser.'], ['Kaulquappe', 'Sie schlüpft, atmet mit <b>Kiemen</b> und schwimmt mit dem Schwanz wie ein Fisch.'], ['Kaulquappe mit Beinen', 'Erst wachsen die Hinterbeine, dann die Vorderbeine. Innen bildet sich die <b>Lunge</b>.'], ['Junger Frosch', 'Der Schwanz wird abgebaut, die Kiemen verschwinden. Der Frosch atmet mit Lunge und Haut und geht an Land.']];
    const bild = zeichne('froschkreis').replace('</svg>', `<rect x="${X[i] - 48}" y="4" width="96" height="122" rx="10" fill="none" stroke="#d81b6a" stroke-width="5"/></svg>`);
    return [bild, `<p class="gross" style="font-size:24px">${S[i][0]}</p><p>${S[i][1]}</p><p>Diese Verwandlung heißt <b>Metamorphose</b>. Der Frosch zeigt im Kleinen, wie Wirbeltiere vom Wasser an Land kamen: erst Kiemen, dann Lunge.</p><p class="leise">Wie schnell das geht, hängt von Froschart und Wassertemperatur ab. Die Wochen sind ungefähr.</p>`]; },
  check: ['Womit atmet ein erwachsener Frosch?', ['Mit Lunge und Haut', 'Nur mit Kiemen', 'Mit einer Schwimmblase'], 'Die Kiemen verschwinden bei der Metamorphose.'] }
];
}
