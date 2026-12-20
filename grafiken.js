// Alle Bilder der App als SVG. data-z = antippbarer Bereich (Name = Lösung in inhalte.js).
{
const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const K = window.KARTEN;

/* ---------- Pixelfiguren ---------- */
const FARBEN = { p: '#f2709c', P: '#d94a80', d: '#a82a63', l: '#ffc2d4', y: '#ffd23f', Y: '#f5a623', k: '#4a1133', w: '#ffffff', o: '#ff8f5a', t: '#2a9d8f', T: '#1f7268', b: '#4f8fd6', B: '#2f5f9e', s: '#e9d8b4', S: '#c4a878', g: '#7dbb5b', G: '#4f8a3a', r: '#e4514b', v: '#8d5bb5', V: '#633b88', c: '#fff3c4' };
// Zeilen zeigen die linke Hälfte, die rechte wird gespiegelt.
const pixel = (zeilen, label, einzeln = {}) => {
  const b = zeilen[0].length; let o = '';
  zeilen.forEach((z, y) => { let x = 0; const voll = z + [...z].reverse().join('');
    while (x < voll.length) { const c = voll[x]; let n = 1; while (voll[x + n] === c) n++; if (c !== '.') o += `<rect x="${x}" y="${y}" width="${n + .04}" height="1.04" fill="${einzeln[c] || FARBEN[c]}"/>`; x += n; } });
  return `<svg viewBox="0 0 ${b * 2} ${zeilen.length}" role="img" aria-label="${label}" shape-rendering="crispEdges">${o}</svg>`;
};
const VELVOR = [
  '..............Yy......',
  '..............Yyy.....',
  '...............Yyy....',
  '...............Yyyy...',
  '..d...........PPPPPPPP',
  '..dd.........Pllpppppp',
  '..dPd........Plppppppp',
  '.ddPPd......PppkkkpPpp',
  '.dlPPPd.....PppkwkkpPp',
  '.dllPPPd....PppkykkpPp',
  'ddllPPdPd...Ppppkkkppp',
  'dlllPdPPPd..PPpppppppp',
  'dlllPdlPPPd..Pllllllll',
  'dllPdllPPdPd.Pllkkllll',
  'dllPdllPdlPPd.lllllkkk',
  'ddPdlllPdlPPPdPllwkwkw',
  '.ddPdllPdllPPPdPPPPPPP',
  '..dddPldlllPPdPPpPPPPP',
  '....dddPlllPPPpppPyyyy',
  '......dddPPPPPpppyyyyy',
  '........ddddPPppPYYYYY',
  '...........PPppPyyyyyy',
  '..........PPppPPyyyyyy',
  '..........Ppp.PPYYYYYY',
  '..........www.Ppyyyyyy',
  '..............Pppyyyyy',
  '............PPPppPYYYY',
  '...........PPppppPPyyy',
  '...........PppppppPPPP',
  '...........wwPwwPww...'
];
const WAECHTER = {
  golem: ['..SSSS', '.SssSs', '.Sskks', '.Sskks', '.Sssss', '..Sskk', 'SSSSSS', 'SsSsss', 'Ss.Syy', 'SS.Sss', '..SSSS', '..Ss..', '..SS..'],
  krake: ['...VVV', '..Vvvv', '.Vvvvv', '.Vvwwv', '.Vvwkv', '.Vvvvv', '.VvvkV', '..Vvvv', '.VvVvV', 'Vv.Vv.', 'V.Vv.V', '..V..V'],
  uhr: ['..BB..', '...BBB', '..Bbbb', '.Bbwww', '.Bwwww', '.Bwkww', '.Bwwwk', '.Bwrrr', '.Bbwww', '..Bbbb', '...BBB', '..BB..'],
  mumie: ['...sss', '..ssSs', '..Ssss', '..kkss', '..kyks', '..sssS', '...sss', '.SssSs', 'ss.sss', 'sS.Sss', '...ssS', '..ss..', '..Ss..'],
  krabbe: ['.rr...', 'rr.r..', 'rrr...', '.r..w.', '.rr.k.', '..rrrr', '.rrooo', 'rrrrkk', '.rrrrr', 'r.rrrr', '.r.r..', 'r.r...'],
  frosch: ['..GGG.', '.GwwG.', '.GwkGG', '.Ggggg', 'Gggggg', 'Ggkggg', '.Ggkkk', '..cccc', '.Ggccc', 'GggGcc', 'GgG.Gc', 'GGG.GG']
};

/* ---------- Biologie ---------- */
const z = (n, inner) => `<g class="zone" data-z="${n}" tabindex="0" role="button" aria-label="Bereich">${inner}</g>`;
const knochen = (d, w = 9) => `<path d="${d}" fill="none" stroke="transparent" stroke-width="30"/><path class="kn" d="${d}" fill="none" stroke="var(--knochen,#f3e3bf)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const skelett = () => svg(400, 270, `<rect width="400" height="270" fill="#7b2a55"/>
<path d="M38 70C50 40 92 38 108 66 130 84 160 78 250 80 290 80 320 88 326 112 352 110 372 78 384 52L392 58C384 100 360 130 330 136L322 252H296L286 180C240 190 190 186 160 176L150 252H122L118 150C96 130 92 118 74 112 50 112 24 100 26 88Z" fill="#94406b"/>
${z('Schwanzwirbel', knochen('M322 98C350 98 370 76 384 54', 7))}
${z('Wirbelsäule', knochen('M98 70C130 92 160 84 200 84 250 82 290 84 320 98', 11))}
${z('Rippen', knochen('M150 92C140 120 148 146 166 158M170 92C160 124 168 150 184 162M190 92C182 126 188 150 202 162M210 92C204 124 210 146 220 156M230 92C226 116 230 134 236 144', 6))}
${z('Schädel', `<path class="kf" d="M48 88C28 92 28 104 44 106L80 104C104 100 112 78 98 62 84 46 60 54 58 76Z" fill="var(--knochen,#f3e3bf)"/><circle cx="78" cy="76" r="7" fill="#7b2a55"/><path d="M40 98H78" stroke="#7b2a55" stroke-width="3" stroke-dasharray="4 3"/>`)}
${z('Vorderbein', knochen('M132 106 124 148 136 196 134 244 120 248', 10))}
${z('Hinterbein', knochen('M306 110 288 152 314 194 306 244 290 248', 10))}
`, 'Skelett eines Hundes von der Seite');
const fisch = () => svg(400, 240, `<rect width="400" height="240" fill="#8fd0dc"/>
${z('Schwanzflosse', '<path class="kf" d="M300 120 368 62 352 120 368 182Z" fill="#f5a623"/>')}
${z('Rückenflosse', '<path class="kf" d="M138 66C160 24 220 22 250 80Z" fill="#f5a623"/>')}
${z('Bauchflosse', '<path class="kf" d="M150 172 186 214 200 170Z" fill="#f5a623"/>')}
${z('Afterflosse', '<path class="kf" d="M234 164 268 200 276 146Z" fill="#f5a623"/>')}
<path d="M30 124C70 50 210 40 312 120 210 200 70 196 30 124Z" fill="#f2709c"/><path d="M40 136C90 190 210 192 306 124 220 168 110 168 40 136Z" fill="#ffc2d4"/>
${z('Seitenlinie', '<path d="M128 112C180 98 250 108 304 120" fill="none" stroke="transparent" stroke-width="26"/><path class="kn" d="M128 112C180 98 250 108 304 120" fill="none" stroke="#a82a63" stroke-width="5" stroke-dasharray="7 6"/>')}
${z('Kiemendeckel', '<path class="kf" d="M96 74C128 94 128 148 98 172 84 150 82 100 96 74Z" fill="#d94a80"/>')}
${z('Brustflosse', '<path class="kf" d="M126 134 176 148 138 168Z" fill="#f5a623"/>')}
<circle cx="64" cy="108" r="9" fill="#fff"/><circle cx="62" cy="108" r="5" fill="#4a1133"/><path d="M32 130 52 134" stroke="#4a1133" stroke-width="3" stroke-linecap="round"/>`, 'Fisch von der Seite');
const froschkreis = () => svg(400, 130, `<rect width="400" height="130" fill="#cfe8c4"/><rect y="62" width="300" height="68" fill="#8fd0dc"/>
<g fill="#fff" opacity=".85"><circle cx="34" cy="92" r="13"/><circle cx="56" cy="84" r="13"/><circle cx="58" cy="106" r="13"/></g><g fill="#4a1133"><circle cx="34" cy="92" r="5"/><circle cx="56" cy="84" r="5"/><circle cx="58" cy="106" r="5"/></g>
<g fill="#4a1133"><ellipse cx="138" cy="94" rx="15" ry="11"/><path d="M150 94C166 82 172 106 188 94 174 112 164 104 150 98Z"/></g>
<g fill="#4f8a3a"><ellipse cx="246" cy="90" rx="17" ry="12"/><path d="M260 88 290 94 260 96Z"/><path d="M240 100 232 114M254 100 262 114" stroke="#4f8a3a" stroke-width="5" stroke-linecap="round"/></g>
<g fill="#4f8a3a"><path d="M320 96C318 66 344 50 366 60 384 70 384 96 370 98Z"/><circle cx="368" cy="56" r="8"/><path d="M324 92C312 78 344 70 344 96L334 106H312Z"/></g><circle cx="370" cy="55" r="3" fill="#fff"/>
<g font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#4a1133" text-anchor="middle"><text x="46" y="50">A</text><text x="148" y="50">B</text><text x="250" y="50">C</text><text x="350" y="36">D</text></g>`, 'Entwicklung eines Froschs in vier Bildern');

/* ---------- Erdkunde ---------- */
const nordsee = () => { const n = K.nordsee, ziel = ['DE', 'NL', 'BE', 'GB', 'DK', 'NO'];
  const land = Object.entries(n).filter(([k]) => !ziel.includes(k)).map(([, d]) => `<path d="${d}" fill="#ead9b0"/>`).join('');
  return svg(400, 470, `<rect width="400" height="470" fill="#8fd0dc"/>${z('Nordsee', '<path class="kf" d="M128 130 250 130 290 180 290 280 262 330 200 350 160 330 130 250Z" fill="transparent"/>')}${land}${z('Ärmelkanal', '<path class="kf" d="M30 462 60 428 150 400 176 408 160 430 110 462Z" fill="transparent"/>')}${ziel.map(k => z(k, `<path class="kf" d="${n[k]}" fill="#ffd96b" stroke="#fff" stroke-width="1.5"/>`)).join('')}`, 'Karte der Nordsee mit den Ländern ringsum'); };
const bucht = () => svg(400, 350, `<rect width="400" height="350" fill="#8fd0dc"/>${Object.entries(K.bucht).filter(([k]) => ['DE', 'DK', 'NL'].includes(k)).map(([k, d]) => `<path d="${d}" fill="${k === 'DE' ? '#ffd96b' : '#ead9b0'}" stroke="#fff" stroke-width="1"/>`).join('')}${Object.entries(K.orte).map(([n, [x, y]]) => z(n, `<circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle class="kf" cx="${x}" cy="${y}" r="9" fill="#d81b6a" stroke="#fff" stroke-width="3"/>`)).join('')}`, 'Karte der deutschen Nordseeküste mit sieben Punkten');
const deich = () => svg(400, 190, `<rect width="400" height="190" fill="#ffe9a8"/><rect y="112" width="90" height="78" fill="#4f8fd6"/>
${z('Watt', '<path class="kf" d="M80 122 160 112V190H80Z" fill="#a98a6a"/>')}${z('Salzwiese', '<path class="kf" d="M160 112 220 102V190H160Z" fill="#a9c26a"/><path d="M170 110v-10M182 108v-10M194 106v-10M206 104v-10" stroke="#4f8a3a" stroke-width="3"/>')}${z('Deich', '<path class="kf" d="M220 102 282 46H298L326 112V190H220Z" fill="#7dbb5b"/>')}${z('Marsch', '<path class="kf" d="M326 112H400V190H326Z" fill="#c9d98a"/><path d="M350 112V92H382V112Z" fill="#e4514b"/><path d="M344 94 366 74 388 94Z" fill="#a82a63"/>')}
<path d="M0 112q11-8 22 0t22 0 22 0 22 0" fill="none" stroke="#fff" stroke-width="4"/>`, 'Querschnitt der Küste: Meer links, Land rechts');
const gezeiten = () => svg(400, 170, `<rect width="400" height="170" fill="#e4f4f6"/><path d="M0 85C50 10 100 10 150 85S250 160 300 85 375 18 400 30V170H0Z" fill="#8fd0dc"/><path d="M0 85H400" stroke="#4a1133" stroke-dasharray="5 5" opacity=".4"/>
${[['A', 75, 28], ['B', 150, 85], ['C', 225, 142], ['D', 300, 85]].map(([n, x, y]) => z(n, `<circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle class="kf" cx="${x}" cy="${y}" r="13" fill="#d81b6a"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#fff">${n}</text>`)).join('')}
<text x="8" y="163" font-family="Nunito,sans-serif" font-size="14" fill="#4a1133">Zeit →</text>`, 'Kurve des Wasserstands über einen halben Tag');

/* ---------- Geschichte ---------- */
const pyramide = () => svg(400, 270, `<rect width="400" height="270" fill="#ffe27a"/><circle cx="340" cy="54" r="26" fill="#ff8f5a"/>${[['Pharao', 'M200 14 226 58H174Z', '#d81b6a'], ['Wesir', 'M172 62H228L254 106H146Z', '#f2709c'], ['Schreiber und Priester', 'M144 110H256L282 154H118Z', '#f5a623'], ['Handwerker und Händler', 'M116 158H284L310 202H90Z', '#d9953a'], ['Bauern', 'M88 206H312L340 254H60Z', '#b57a2c']].map(([n, d, f]) => z(n, `<path class="kf" d="${d}" fill="${f}"/>`)).join('')}`, 'Pyramide mit fünf Stufen, oben die Mächtigsten');
const zeitstrahl = () => { 
  return `<div class="strahl" role="img" aria-label="Zeitstrahl: Altsteinzeit, Jungsteinzeit, Ägypten, Griechenland">${[['Altsteinzeit', 'bis etwa 10 000 v. Chr.', '#8a5a1c'], ['Jungsteinzeit', 'bei uns ab etwa 5500 v. Chr.', '#a8610a'], ['Ägypten', 'ab etwa 3000 v. Chr.', '#c2185b'], ['Griechenland', 'ab etwa 800 v. Chr.', '#2f5f9e']].map(([n, t, f]) => `<div style="background:${f}"><b>${n}</b>${t}</div>`).join('')}</div>`; };

/* ---------- Mathe ---------- */
const bruch = a => { const [zl, n] = a.split('/').map(Number), g = Math.ceil(zl / n); let o = '';
  for (let k = 0; k < g; k++) for (let i = 0; i < n; i++) o += `<rect x="${10 + i * 380 / n}" y="${10 + k * 60}" width="${380 / n}" height="48" fill="${k * n + i < zl ? '#f2709c' : '#fff'}" stroke="#4a1133" stroke-width="3"/>`;
  return svg(400, 8 + g * 60, o, `Balken mit ${n} Teilen je Ganzem, ${zl} gefärbt`); };
const torte = a => { const [zl, n] = a.split('/').map(Number); let o = '';
  for (let i = 0; i < n; i++) { const w = k => [100 + 88 * Math.sin(2 * Math.PI * k / n), 100 - 88 * Math.cos(2 * Math.PI * k / n)].map(v => v.toFixed(1)); o += `<path d="M100 100L${w(i)}A88 88 0 0 1 ${w(i + 1)}Z" fill="${i < zl ? '#ffd23f' : '#fff'}" stroke="#4a1133" stroke-width="3"/>`; }
  return svg(200, 200, o, `Kreis mit ${n} Teilen, ${zl} gefärbt`).replace('<svg', '<svg style="max-width:190px"'); };

window.BILD = { skelett, fisch, froschkreis, nordsee, bucht, deich, gezeiten, pyramide, zeitstrahl, bruch, torte,
  velvor: () => pixel(VELVOR, 'Velvor, ein rosa Drache aus Pixeln'), waechter: n => pixel(WAECHTER[n], 'Wächter') };
window.zeichne = s => { const [n, a] = s.split(':'); return BILD[n](a); };
}
