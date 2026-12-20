// Aufgaben aus der ersten Lernapp, werden in inhalte.js eingebunden.
// id nie ändern: daran hängt der gespeicherte Fortschritt.
{
const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const ggT = (a, b) => b ? ggT(b, a % b) : a;
const komma = n => String(n).replace('.', ',');
const aus = l => l[zufall(0, l.length - 1)];
const bruch = n => { let z; do z = zufall(1, n - 1); while (ggT(z, n) > 1); return z; };

window.BASIS = {
  stand: 'Dezember 2026',
  faecher: [
    { id: 'mathe', name: 'Mathe', themen: [
      { id: 'm-teilbar', name: 'Teilbarkeit', kurz: 'Teilbarkeitsregeln, Teiler, Primzahlen',
        regel: ['Durch 2: Die letzte Ziffer ist gerade. Durch 5: Die letzte Ziffer ist 0 oder 5.', 'Durch 3 oder 9: Die Quersumme ist durch 3 oder 9 teilbar.', 'Durch 4: Die letzten zwei Ziffern bilden eine Zahl, die durch 4 teilbar ist.', 'Eine Primzahl hat genau zwei Teiler: 1 und sich selbst.'],
        fragen: [
          ['Welche Zahl ist durch 3 teilbar?', ['471', '473', '475', '472'], 'Quersumme von 471: 4 + 7 + 1 = 12, und 12 ist durch 3 teilbar.'],
          ['Welche Zahl ist durch 4 teilbar?', ['316', '314', '318', '322'], 'Nur die letzten zwei Ziffern zählen: 16 ist durch 4 teilbar.'],
          ['Welche Zahl ist eine Primzahl?', ['29', '27', '21', '33'], '29 hat nur die Teiler 1 und 29. 27, 21 und 33 sind durch 3 teilbar.'],
          ['Ist 1 eine Primzahl?', ['Nein, sie hat nur einen Teiler', 'Ja, sie ist die kleinste Primzahl', 'Ja, weil sie ungerade ist'], 'Eine Primzahl braucht genau zwei Teiler. Die 1 hat nur sich selbst.'],
          ['Wie heißen alle Teiler von 12?', ['1, 2, 3, 4, 6, 12', '2, 3, 4, 6', '1, 2, 3, 4, 12', '12, 24, 36, 48'], 'Suche Paare: 1 · 12, 2 · 6, 3 · 4. 12, 24, 36 … sind Vielfache.'],
          ['Was ist der größte gemeinsame Teiler (ggT) von 18 und 24?', ['6', '3', '2', '72'], '6 teilt beide Zahlen, und keine größere Zahl tut das. 72 ist das kleinste gemeinsame Vielfache.'],
          ['Was ist das kleinste gemeinsame Vielfache (kgV) von 4 und 6?', ['12', '24', '2', '10'], 'Vielfache von 6: 6, 12 … Die 12 ist auch ein Vielfaches von 4.'],
          ['Welche Ziffer passt, damit 52_ durch 9 teilbar ist?', ['2', '3', '5', '7'], '5 + 2 + 2 = 9. Die Quersumme muss durch 9 teilbar sein.']
        ],
        karten: [['Teilbar durch 2?', 'Letzte Ziffer ist 0, 2, 4, 6 oder 8'], ['Teilbar durch 3?', 'Quersumme ist durch 3 teilbar'], ['Teilbar durch 4?', 'Die letzten zwei Ziffern sind durch 4 teilbar'], ['Teilbar durch 5?', 'Letzte Ziffer ist 0 oder 5'], ['Teilbar durch 9?', 'Quersumme ist durch 9 teilbar'], ['Teilbar durch 10?', 'Letzte Ziffer ist 0'], ['Primzahlen bis 20?', '2, 3, 5, 7, 11, 13, 17, 19'], ['Was ist der ggT?', 'Der größte Teiler, den beide Zahlen haben'], ['Was ist das kgV?', 'Das kleinste Vielfache, das beide Zahlen haben']],
        weg() { const n = zufall(101, 998), q = [...String(n)].reduce((s, x) => s + +x, 0);
          return { aufgabe: `Ist ${n} durch 3 teilbar? Und durch 9?`, schritte: [
            { f: 'Wie groß ist die Quersumme?', a: q, tipp: `Addiere alle Ziffern: ${[...String(n)].join(' + ')}` },
            { f: `Ist ${n} durch 3 teilbar?`, a: q % 3 ? 'nein' : 'ja', wahl: ['ja', 'nein'], tipp: `Schau, ob ${q} durch 3 teilbar ist.` },
            { f: `Ist ${n} durch 9 teilbar?`, a: q % 9 ? 'nein' : 'ja', wahl: ['ja', 'nein'], tipp: `Schau, ob ${q} durch 9 teilbar ist.` }],
            ende: `Die Quersumme ${q} entscheidet über 3 und 9.` }; } },

      { id: 'm-kuerzen', name: 'Kürzen und Erweitern', kurz: 'Brüche umformen und vergleichen',
        regel: ['Kürzen: Zähler und Nenner durch dieselbe Zahl teilen.', 'Erweitern: Zähler und Nenner mit derselben Zahl multiplizieren.', 'Der Wert des Bruchs bleibt dabei immer gleich.', 'Zum Vergleichen bringst du beide Brüche auf denselben Nenner.'],
        fragen: [
          ['Welcher Bruch ist genauso groß wie 2/3?', ['8/12', '4/5', '6/8', '3/2'], 'Mit 4 erweitert: 2 · 4 = 8 und 3 · 4 = 12.'],
          ['Kürze 15/20 so weit wie möglich.', ['3/4', '5/10', '1/5', '5/4'], 'Teile beides durch 5: 15 : 5 = 3 und 20 : 5 = 4.'],
          ['Was ist größer: 3/4 oder 2/3?', ['3/4', '2/3', 'Beide sind gleich groß'], 'Auf Zwölftel gebracht: 9/12 und 8/12. Also ist 3/4 größer.'],
          ['Was ist größer: 1/5 oder 1/7?', ['1/5', '1/7', 'Beide sind gleich groß'], 'Je kleiner der Nenner, desto größer ist jedes Stück.'],
          ['Wie schreibst du 7/4 als gemischte Zahl?', ['1 3/4', '1 4/3', '2 1/4', '7 1/4'], '4/4 sind ein Ganzes, 3/4 bleiben übrig.'],
          ['Welcher Bruch ist schon vollständig gekürzt?', ['5/9', '6/9', '10/15', '4/14'], '5 und 9 haben außer 1 keinen gemeinsamen Teiler.'],
          ['Erweitere 3/5 auf den Nenner 20.', ['12/20', '18/20', '15/20', '3/20'], '5 · 4 = 20, also auch 3 · 4 = 12.']
        ],
        weg() { const n = aus([3, 4, 5, 6, 7, 8, 9]), z = bruch(n), k = zufall(2, 9);
          return { aufgabe: `Kürze ${z * k}/${n * k} so weit wie möglich.`, schritte: [
            { f: `Was ist der größte gemeinsame Teiler von ${z * k} und ${n * k}?`, a: k, tipp: `Welche Zahl teilt beide? Probiere die Teiler von ${z * k}.` },
            { f: `Neuer Zähler: ${z * k} : ${k} = ?`, a: z, tipp: 'Teile den Zähler durch den ggT.' },
            { f: `Neuer Nenner: ${n * k} : ${k} = ?`, a: n, tipp: 'Teile den Nenner durch dieselbe Zahl.' }],
            ende: `${z * k}/${n * k} = ${z}/${n}` }; } },

      { id: 'm-addieren', name: 'Brüche plus und minus', kurz: 'Mit gleichem und verschiedenem Nenner',
        regel: ['Erst auf denselben Nenner bringen (Hauptnenner).', 'Dann nur die Zähler addieren oder subtrahieren.', 'Der Nenner bleibt gleich. Er wird nie addiert!', 'Am Ende kürzen, wenn es geht.'],
        fragen: [
          ['Was ist 2/7 + 3/7?', ['5/7', '5/14', '6/7', '6/49'], 'Gleicher Nenner: Nur die Zähler addieren, 2 + 3 = 5.'],
          ['Was ist 1/2 + 1/3?', ['5/6', '2/5', '1/6', '2/6'], 'Hauptnenner 6: 3/6 + 2/6 = 5/6.'],
          ['Was ist 3/4 − 1/2?', ['1/4', '2/2', '2/4', '1/2'], '1/2 = 2/4, also 3/4 − 2/4 = 1/4.'],
          ['Welcher Hauptnenner passt am besten zu 1/4 und 5/6?', ['12', '24', '10', '6'], '12 ist das kleinste gemeinsame Vielfache von 4 und 6. 24 geht auch, macht aber mehr Arbeit.'],
          ['Was ist 1 − 3/8?', ['5/8', '2/8', '3/8', '7/8'], '1 = 8/8, und 8/8 − 3/8 = 5/8.'],
          ['Tom rechnet 1/4 + 2/4 = 3/8. Was ist falsch?', ['Er hat die Nenner addiert', 'Er hat die Zähler addiert', 'Nichts, das stimmt'], 'Der Nenner bleibt gleich. Richtig ist 3/4.'],
          ['Was ist 1 1/2 + 1/4?', ['1 3/4', '1 2/6', '2 1/4', '1 1/4'], '1/2 = 2/4, dann 2/4 + 1/4 = 3/4. Die 1 bleibt.']
        ],
        weg() { const [b, d] = aus([[2, 3], [3, 4], [4, 6], [5, 10], [6, 9], [2, 5], [3, 8], [4, 5], [3, 6]]), H = b * d / ggT(b, d);
          let a = bruch(b), c = bruch(d), B = b, D = d; const minus = Math.random() < .45;
          if (minus && a / B < c / D) [a, B, c, D] = [c, D, a, B];
          const x = a * H / B, y = c * H / D, r = minus ? x - y : x + y, g = ggT(r, H), o = minus ? '−' : '+';
          const s = [
            { f: `Was ist der kleinste gemeinsame Nenner von ${B} und ${D}?`, a: H, tipp: `Gehe die Vielfachen von ${Math.max(B, D)} durch, bis eins auch durch ${Math.min(B, D)} teilbar ist.` },
            { f: `Erweitere ${a}/${B} auf den Nenner ${H}. Wie heißt der neue Zähler?`, a: x, tipp: `${H} : ${B} = ${H / B}. Damit multiplizierst du auch den Zähler.` },
            { f: `Erweitere ${c}/${D} auf den Nenner ${H}. Wie heißt der neue Zähler?`, a: y, tipp: `${H} : ${D} = ${H / D}. Damit multiplizierst du auch den Zähler.` },
            { f: `Rechne die Zähler: ${x} ${o} ${y} = ?`, a: r, tipp: `Der Nenner ${H} bleibt gleich.` }];
          if (g > 1) s.push({ f: `${r}/${H} lässt sich kürzen. Durch welche Zahl höchstens?`, a: g, tipp: `Suche den größten gemeinsamen Teiler von ${r} und ${H}.` });
          const ez = r / g, en = H / g;
          return { aufgabe: `${a}/${B} ${o} ${c}/${D}`, schritte: s, ende: `${a}/${B} ${o} ${c}/${D} = ` + (en === 1 ? ez : `${ez}/${en}`) }; } },

      { id: 'm-malgeteilt', name: 'Brüche mal und geteilt', kurz: 'Multiplizieren, Kehrwert, Anteile',
        regel: ['Mal: Zähler mal Zähler, Nenner mal Nenner.', 'Geteilt: Mit dem Kehrwert des zweiten Bruchs multiplizieren.', 'Kehrwert heißt: Zähler und Nenner tauschen.', '„Von“ bedeutet bei Anteilen „mal“: 2/3 von 12 = 2/3 · 12.'],
        fragen: [
          ['Was ist 2/3 · 4/5?', ['8/15', '6/8', '10/12', '8/8'], '2 · 4 = 8 und 3 · 5 = 15.'],
          ['Wie heißt der Kehrwert von 3/7?', ['7/3', '3/7', '1/3', '1/7'], 'Zähler und Nenner tauschen die Plätze.'],
          ['Was ist 1/2 : 1/4?', ['2', '1/8', '1/2', '4'], '1/2 · 4/1 = 4/2 = 2. Ein Viertel passt zweimal in ein Halbes.'],
          ['Wie viel sind 3/4 von 20?', ['15', '5', '12', '16'], '20 : 4 = 5, und 5 · 3 = 15.'],
          ['Was ist 3 · 2/7?', ['6/7', '6/21', '5/7', '2/21'], 'Nur der Zähler wird mit 3 multipliziert.'],
          ['Was ist 4/5 : 2?', ['2/5', '8/5', '4/7', '2/10'], '4 Fünftel auf zwei verteilt sind je 2 Fünftel.']
        ],
        weg() { const b = aus([3, 4, 5, 7]), d = aus([2, 3, 5, 6, 8]), a = bruch(b), c = bruch(d), t = Math.random() < .5;
          const p = t ? d : c, q = t ? c : d, Z = a * p, N = b * q, g = ggT(Z, N), s = [];
          if (t) s.push({ f: `Geteilt heißt: mal Kehrwert. Wie lautet der Zähler vom Kehrwert von ${c}/${d}?`, a: d, tipp: 'Tausche Zähler und Nenner.' });
          s.push({ f: `${a}/${b} · ${p}/${q}: Zähler mal Zähler?`, a: Z, tipp: `${a} · ${p}` }, { f: `Nenner mal Nenner?`, a: N, tipp: `${b} · ${q}` });
          if (g > 1) s.push({ f: `${Z}/${N} lässt sich kürzen. Durch welche Zahl höchstens?`, a: g, tipp: `Suche den größten gemeinsamen Teiler von ${Z} und ${N}.` });
          const o = t ? ':' : '·';
          return { aufgabe: `${a}/${b} ${o} ${c}/${d}`, schritte: s, ende: `${a}/${b} ${o} ${c}/${d} = ` + (N / g === 1 ? Z / g : `${Z / g}/${N / g}`) }; } },

      { id: 'm-dezimal', name: 'Dezimalzahlen', kurz: 'Umwandeln, vergleichen, rechnen',
        regel: ['Stellen nach dem Komma: Zehntel, Hundertstel, Tausendstel.', 'Plus und minus: Komma genau unter Komma schreiben.', 'Mal: Erst ohne Komma rechnen. Das Ergebnis hat so viele Nachkommastellen wie beide Zahlen zusammen.', 'Geteilt: Bei beiden Zahlen das Komma gleich weit nach rechts schieben, bis die zweite Zahl keins mehr hat.'],
        fragen: [
          ['Welche Zahl ist am größten?', ['0,5', '0,45', '0,405', '0,054'], 'Vergleiche zuerst die Zehntel: 5 Zehntel sind mehr als 4 Zehntel.'],
          ['Was ist 3/4 als Dezimalzahl?', ['0,75', '0,34', '3,4', '0,43'], '3/4 = 75/100 = 0,75.'],
          ['Was ist 2,5 + 0,75?', ['3,25', '2,125', '10', '3,20'], 'Komma unter Komma: 2,50 + 0,75 = 3,25.'],
          ['Was ist 0,3 · 0,2?', ['0,06', '0,6', '6', '0,5'], '3 · 2 = 6, zusammen zwei Nachkommastellen: 0,06.'],
          ['Was ist 4,8 : 0,6?', ['8', '0,8', '80', '2,88'], 'Komma bei beiden verschieben: 48 : 6 = 8.'],
          ['Runde 3,476 auf Hundertstel.', ['3,48', '3,47', '3,5', '3,4'], 'Die nächste Ziffer ist 6, also aufrunden.'],
          ['Was ist 2,35 · 10?', ['23,5', '2,350', '235', '20,35'], 'Mal 10: Das Komma rückt eine Stelle nach rechts.']
        ],
        karten: [['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['2/5', '0,4'], ['1/8', '0,125'], ['1/10', '0,1'], ['1/100', '0,01'], ['1/3', '0,333… (periodisch)'], ['2/3', '0,666… (periodisch)']],
        weg() { let A; do A = zufall(12, 49); while (A % 10 === 0); const B = zufall(2, 9), p = A * B;
          return { aufgabe: `${komma(A / 10)} · ${komma(B / 10)}`, schritte: [
            { f: `Rechne erst ohne Komma: ${A} · ${B} = ?`, a: p, tipp: `${A - A % 10} · ${B} + ${A % 10} · ${B}` },
            { f: 'Wie viele Nachkommastellen haben beide Zahlen zusammen?', a: 2, tipp: 'Zähle bei jeder Zahl die Ziffern hinter dem Komma.' },
            { f: 'Setze das Komma. Wie heißt das Ergebnis?', a: p / 100, tipp: `Zähle bei ${p} zwei Stellen von rechts ab.` }],
            ende: `${komma(A / 10)} · ${komma(B / 10)} = ${komma(p / 100)}` }; } },

      { id: 'm-winkel', name: 'Winkel', kurz: 'Winkelarten, messen, berechnen',
        regel: ['Spitz: kleiner als 90°. Recht: genau 90°. Stumpf: zwischen 90° und 180°.', 'Gestreckt: genau 180°. Überstumpf: zwischen 180° und 360°. Voll: 360°.', 'Nebenwinkel ergeben zusammen 180°.', 'Scheitelwinkel liegen sich gegenüber und sind gleich groß.'],
        fragen: [
          ['Was für ein Winkel ist 125°?', ['Stumpfer Winkel', 'Spitzer Winkel', 'Überstumpfer Winkel', 'Rechter Winkel'], '125° liegt zwischen 90° und 180°.'],
          ['Was für ein Winkel ist 200°?', ['Überstumpfer Winkel', 'Stumpfer Winkel', 'Gestreckter Winkel', 'Vollwinkel'], '200° liegt zwischen 180° und 360°.'],
          ['Ein Winkel ist 70° groß. Wie groß ist sein Nebenwinkel?', ['110°', '70°', '20°', '290°'], 'Nebenwinkel ergeben zusammen 180°: 180° − 70° = 110°.'],
          ['Ein Winkel ist 40° groß. Wie groß ist sein Scheitelwinkel?', ['40°', '140°', '50°', '320°'], 'Scheitelwinkel sind immer gleich groß.'],
          ['Welchen Winkel bilden die Uhrzeiger um 3 Uhr?', ['90°', '45°', '60°', '30°'], 'Zwischen zwei Stunden liegen 30°, und 3 · 30° = 90°.'],
          ['Wie nennt man den Punkt, an dem sich die beiden Schenkel treffen?', ['Scheitelpunkt', 'Mittelpunkt', 'Schnittwinkel', 'Eckwert'], 'Ein Winkel hat zwei Schenkel und einen Scheitelpunkt.']
        ],
        karten: [['Spitzer Winkel', 'kleiner als 90°'], ['Rechter Winkel', 'genau 90°'], ['Stumpfer Winkel', 'zwischen 90° und 180°'], ['Gestreckter Winkel', 'genau 180°'], ['Überstumpfer Winkel', 'zwischen 180° und 360°'], ['Vollwinkel', 'genau 360°'], ['Nebenwinkel', 'ergeben zusammen 180°'], ['Scheitelwinkel', 'sind gleich groß']],
        weg() { const a = zufall(20, 75), b = zufall(20, 75), c = 180 - a - b;
          return { aufgabe: `An einer geraden Linie liegen drei Winkel nebeneinander. Zwei sind ${a}° und ${b}° groß. Wie groß ist der dritte?`, schritte: [
            { f: 'Wie viel Grad ergeben alle drei zusammen?', a: 180, tipp: 'Eine gerade Linie bildet einen gestreckten Winkel.' },
            { f: `${a}° + ${b}° = ?`, a: a + b, tipp: 'Addiere die beiden bekannten Winkel.' },
            { f: `180° − ${a + b}° = ?`, a: c, tipp: 'Was fehlt noch bis 180°?' },
            { f: `Was für ein Winkel ist ${c}°?`, a: c < 90 ? 'spitz' : c > 90 ? 'stumpf' : 'recht', wahl: ['spitz', 'recht', 'stumpf'], tipp: 'Vergleiche mit 90°.' }],
            ende: `Der dritte Winkel ist ${c}° groß.` }; } }
    ] },

    { id: 'englisch', name: 'Englisch', themen: [
      { id: 'e-past', name: 'Simple past', kurz: 'Aussagen, Verneinung, Fragen',
        regel: ['Für Dinge, die vorbei sind: yesterday, last week, two days ago, in 2024.', 'Regelmäßige Verben bekommen -ed: play → played, stop → stopped, carry → carried.', 'Verneinung: didn’t + Grundform. She didn’t go.', 'Frage: Did + Person + Grundform. Did she go?'],
        fragen: [
          ['Yesterday we ___ football in the park.', ['played', 'play', 'plays', 'are playing'], '„Yesterday“ zeigt: Es ist vorbei, also simple past.'],
          ['She didn’t ___ to school last Monday.', ['go', 'went', 'goes', 'going'], 'Nach didn’t steht immer die Grundform.'],
          ['___ you see the film last night?', ['Did', 'Do', 'Were', 'Have'], 'Fragen im simple past beginnen mit Did.'],
          ['They ___ at home yesterday evening.', ['were', 'was', 'are', 'did'], 'Bei they heißt die Vergangenheit von be „were“.'],
          ['Welche Form von „stop“ ist richtig geschrieben?', ['stopped', 'stoped', 'stopt', 'stoppt'], 'Kurzer, betonter Vokal vor einem Konsonanten: Der Konsonant wird verdoppelt.'],
          ['Where ___ you go on holiday last summer?', ['did', 'do', 'were', 'went'], 'Fragewort + did + Person + Grundform.'],
          ['„Did you like the party?“ Welche Kurzantwort passt?', ['Yes, I did.', 'Yes, I liked.', 'Yes, I do.', 'Yes, I was.'], 'Die Kurzantwort nimmt das Hilfsverb aus der Frage auf.'],
          ['Welche Form von „try“ ist richtig?', ['tried', 'tryed', 'tryd', 'trid'], 'Konsonant + y wird zu -ied.']
        ] },
      { id: 'e-verben', name: 'Unregelmäßige Verben', kurz: 'Die wichtigsten Vergangenheitsformen',
        regel: ['Diese Formen haben kein -ed. Du musst sie auswendig lernen.', 'Lerne sie in Gruppen: sing – sang, swim – swam, begin – began.', 'In Verneinungen und Fragen steht trotzdem die Grundform: He didn’t buy it.'],
        fragen: [
          ['Simple past von „buy“?', ['bought', 'buyed', 'brought', 'buied'], 'buy → bought. „Brought“ kommt von bring.'],
          ['Simple past von „bring“?', ['brought', 'bringed', 'brang', 'bought'], 'bring → brought. Merke: bring und brought beginnen beide mit br.'],
          ['Simple past von „think“?', ['thought', 'thinked', 'thank', 'taught'], 'think → thought. „Taught“ kommt von teach.'],
          ['He ___ a letter to his grandma last week.', ['wrote', 'writed', 'written', 'writes'], 'write → wrote.'],
          ['We ___ a lot of fun yesterday.', ['had', 'haved', 'have', 'has'], 'have → had, bei allen Personen.'],
          ['She ___ her keys last night.', ['lost', 'losed', 'lose', 'loosed'], 'lose → lost.'],
          ['I ___ the book two days ago.', ['read', 'readed', 'red', 'reads'], 'read bleibt geschrieben gleich, klingt aber wie „red“.']
        ],
        karten: [['go (gehen)', 'went'], ['come (kommen)', 'came'], ['see (sehen)', 'saw'], ['take (nehmen)', 'took'], ['give (geben)', 'gave'], ['get (bekommen)', 'got'], ['make (machen)', 'made'], ['say (sagen)', 'said'], ['tell (erzählen)', 'told'], ['buy (kaufen)', 'bought'], ['bring (bringen)', 'brought'], ['think (denken)', 'thought'], ['find (finden)', 'found'], ['eat (essen)', 'ate'], ['drink (trinken)', 'drank'], ['run (rennen)', 'ran'], ['swim (schwimmen)', 'swam'], ['write (schreiben)', 'wrote'], ['speak (sprechen)', 'spoke'], ['know (wissen)', 'knew'], ['meet (treffen)', 'met'], ['sleep (schlafen)', 'slept'], ['feel (fühlen)', 'felt'], ['leave (verlassen)', 'left']] },
      { id: 'e-present', name: 'Simple present oder progressive?', kurz: 'I play oder I’m playing',
        regel: ['Simple present: Gewohnheiten. Signalwörter: always, often, never, every day.', 'Present progressive: passiert gerade. Signalwörter: now, at the moment, Look!', 'He, she, it: das s muss mit. He plays.', 'Progressive: am/is/are + Verb mit -ing.'],
        fragen: [
          ['Look! The dog ___ in the garden.', ['is running', 'runs', 'run', 'running'], '„Look!“ heißt: Es passiert gerade.'],
          ['My brother ___ TV every evening.', ['watches', 'is watching', 'watch', 'watching'], '„Every evening“ ist eine Gewohnheit, dazu kommt das he/she/it-s.'],
          ['We ___ our homework at the moment.', ['are doing', 'do', 'does', 'is doing'], '„At the moment“ verlangt das present progressive.'],
          ['She ___ like spinach.', ['doesn’t', 'don’t', 'isn’t', 'not'], 'Verneinung bei he/she/it: doesn’t + Grundform.'],
          ['___ he often play the guitar?', ['Does', 'Do', 'Is', 'Are'], 'Frage im simple present bei he/she/it: Does.'],
          ['What ___ you doing right now?', ['are', 'do', 'is', 'does'], '„Right now“: are + you + doing.'],
          ['Welche ing-Form ist richtig geschrieben?', ['swimming', 'swiming', 'swimmeing', 'swimmin'], 'Kurzer betonter Vokal: Das m wird verdoppelt.']
        ] },
      { id: 'e-vergleich', name: 'Vergleiche', kurz: 'bigger, the biggest, as … as',
        regel: ['Kurze Adjektive: -er und the -est. tall, taller, the tallest.', 'Lange Adjektive: more und the most. more interesting.', 'Ausnahmen: good – better – the best, bad – worse – the worst.', 'Größer als = bigger than. Genauso groß wie = as big as.'],
        fragen: [
          ['An elephant is ___ than a horse.', ['bigger', 'biger', 'more big', 'the biggest'], 'big ist kurz: bigger, mit doppeltem g.'],
          ['This book is ___ than the film.', ['more interesting', 'interestinger', 'most interesting', 'as interesting'], 'Lange Adjektive werden mit more gesteigert.'],
          ['She is the ___ player in our team.', ['best', 'goodest', 'better', 'most good'], 'good – better – the best.'],
          ['My bike is as fast ___ yours.', ['as', 'than', 'like', 'then'], 'Gleich: as … as.'],
          ['Today the weather is ___ than yesterday.', ['worse', 'badder', 'worst', 'more bad'], 'bad – worse – the worst.'],
          ['Welche Form von „happy“ ist richtig?', ['happier', 'happyer', 'more happy', 'happyier'], 'Aus y wird ier.']
        ] },
      { id: 'e-woerter', name: 'Wortschatz', kurz: 'Reisen, Wetter, Essen, Schule',
        regel: ['Decke die Rückseite ab und sprich das Wort laut aus.', 'Nach einer falschen Karte kommt sie bald wieder.', 'Lieber jeden Tag zehn Karten als einmal sechzig.'],
        karten: [['die Reise', 'journey / trip'], ['der Flughafen', 'airport'], ['der Koffer', 'suitcase'], ['die Fahrkarte', 'ticket'], ['die Sehenswürdigkeit', 'sight'], ['das Ausland (im Ausland)', 'abroad'], ['der Strand', 'beach'], ['die Insel', 'island'], ['regnerisch', 'rainy'], ['bewölkt', 'cloudy'], ['der Sturm', 'storm'], ['neblig', 'foggy'], ['das Frühstück', 'breakfast'], ['das Gemüse', 'vegetables'], ['lecker', 'delicious / tasty'], ['hungrig', 'hungry'], ['die Rechnung (im Restaurant)', 'bill'], ['das Schulfach', 'subject'], ['der Stundenplan', 'timetable'], ['die Hausaufgaben', 'homework'], ['die Klassenfahrt', 'class trip'], ['sich verspäten', 'to be late'], ['vergessen', 'to forget'], ['aufgeregt', 'excited'], ['neugierig', 'curious'], ['mutig', 'brave']] }
    ] },

    { id: 'deutsch', name: 'Deutsch', themen: [
      { id: 'd-satzglieder', name: 'Satzglieder', kurz: 'Subjekt, Prädikat, Objekte, Adverbiale',
        regel: ['Umstellprobe: Was sich zusammen verschieben lässt, ist ein Satzglied.', 'Subjekt: Wer oder was? Prädikat: Was tut jemand?', 'Dativobjekt: Wem? Akkusativobjekt: Wen oder was?', 'Adverbiale: Wann? Wo? Wie? Warum?'],
        fragen: [
          ['„Der Hund frisst den Knochen.“ Was ist „den Knochen“?', ['Akkusativobjekt', 'Subjekt', 'Dativobjekt', 'Adverbiale Bestimmung'], 'Wen oder was frisst der Hund? Den Knochen.'],
          ['„Morgen fahren wir nach Berlin.“ Was ist „morgen“?', ['Adverbiale Bestimmung der Zeit', 'Adverbiale Bestimmung des Ortes', 'Subjekt', 'Dativobjekt'], 'Wann fahren wir? Morgen.'],
          ['„Lena schenkt ihrer Oma Blumen.“ Was ist „ihrer Oma“?', ['Dativobjekt', 'Akkusativobjekt', 'Subjekt', 'Genitivobjekt'], 'Wem schenkt Lena Blumen? Ihrer Oma.'],
          ['„Den Kuchen hat Paul gegessen.“ Was ist das Subjekt?', ['Paul', 'Den Kuchen', 'hat gegessen', 'Es gibt keins'], 'Wer hat gegessen? Paul. Das Subjekt muss nicht vorne stehen.'],
          ['„Sie hat gestern lange gelernt.“ Was ist das Prädikat?', ['hat gelernt', 'gelernt', 'hat', 'lange gelernt'], 'Das Prädikat kann aus zwei Teilen bestehen: hat … gelernt.'],
          ['„Wegen des Regens blieben wir zu Hause.“ Was ist „wegen des Regens“?', ['Adverbiale Bestimmung des Grundes', 'Adverbiale Bestimmung der Zeit', 'Genitivobjekt', 'Subjekt'], 'Warum blieben wir zu Hause? Wegen des Regens.'],
          ['Wie viele Satzglieder hat: „Am Abend liest Mia ihrem Bruder eine Geschichte vor.“', ['5', '4', '6', '9'], 'Am Abend | liest … vor | Mia | ihrem Bruder | eine Geschichte.']
        ],
        karten: [['Subjekt', 'Wer oder was?'], ['Dativobjekt', 'Wem?'], ['Akkusativobjekt', 'Wen oder was?'], ['Genitivobjekt', 'Wessen?'], ['Adverbiale der Zeit', 'Wann? Wie lange? Seit wann?'], ['Adverbiale des Ortes', 'Wo? Wohin? Woher?'], ['Adverbiale der Art und Weise', 'Wie? Womit?'], ['Adverbiale des Grundes', 'Warum? Weshalb?']] },
      { id: 'd-faelle', name: 'Die vier Fälle', kurz: 'Nominativ, Genitiv, Dativ, Akkusativ',
        regel: ['Nominativ: Wer oder was?', 'Genitiv: Wessen?', 'Dativ: Wem?', 'Akkusativ: Wen oder was?'],
        fragen: [
          ['„Ich helfe dem Nachbarn.“ In welchem Fall steht „dem Nachbarn“?', ['Dativ', 'Akkusativ', 'Nominativ', 'Genitiv'], 'Wem helfe ich? Dem Nachbarn.'],
          ['„Das Fell der Katze ist weich.“ In welchem Fall steht „der Katze“?', ['Genitiv', 'Dativ', 'Nominativ', 'Akkusativ'], 'Wessen Fell? Das Fell der Katze.'],
          ['„Wir besuchen den Zoo.“ In welchem Fall steht „den Zoo“?', ['Akkusativ', 'Dativ', 'Nominativ', 'Genitiv'], 'Wen oder was besuchen wir? Den Zoo.'],
          ['„Das Buch liegt auf dem Tisch.“ In welchem Fall steht „dem Tisch“?', ['Dativ', 'Akkusativ', 'Genitiv', 'Nominativ'], 'Wo liegt es? Auf die Frage „wo“ folgt nach „auf“ der Dativ.'],
          ['„Ich lege das Buch auf ___ Tisch.“', ['den', 'dem', 'der', 'des'], 'Wohin lege ich es? Auf die Frage „wohin“ folgt nach „auf“ der Akkusativ.'],
          ['„Wegen ___ Sturms fiel die Schule aus.“', ['des', 'dem', 'den', 'der'], 'In der Schriftsprache steht „wegen“ mit dem Genitiv.'],
          ['„Die Kinder spielen draußen.“ In welchem Fall steht „die Kinder“?', ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], 'Wer spielt draußen? Die Kinder.']
        ],
        karten: [['Nominativ', 'Wer oder was?'], ['Genitiv', 'Wessen?'], ['Dativ', 'Wem?'], ['Akkusativ', 'Wen oder was?'], ['„mit“ steht mit …', 'Dativ (mit dem Bus)'], ['„für“ steht mit …', 'Akkusativ (für den Freund)'], ['„ohne“ steht mit …', 'Akkusativ (ohne den Schlüssel)'], ['„bei“ steht mit …', 'Dativ (bei dem Arzt)']] },
      { id: 'd-zeiten', name: 'Zeitformen', kurz: 'Präsens bis Futur',
        regel: ['Präsens: ich gehe. Präteritum: ich ging.', 'Perfekt: ich bin gegangen. Plusquamperfekt: ich war gegangen.', 'Futur I: ich werde gehen.', 'Geschriebene Geschichten und Berichte stehen meist im Präteritum.'],
        fragen: [
          ['„Wir haben lange gewartet.“ Welche Zeitform ist das?', ['Perfekt', 'Präteritum', 'Plusquamperfekt', 'Präsens'], 'haben (Präsens) + Partizip II = Perfekt.'],
          ['„Sie hatte den Schlüssel vergessen.“ Welche Zeitform ist das?', ['Plusquamperfekt', 'Perfekt', 'Präteritum', 'Futur I'], 'hatte (Präteritum) + Partizip II = Plusquamperfekt.'],
          ['Wie heißt das Präteritum von „er ruft“?', ['er rief', 'er rufte', 'er hat gerufen', 'er ruf'], '„Rufen“ ist ein starkes Verb, der Vokal ändert sich.'],
          ['„Morgen werde ich schwimmen gehen.“ Welche Zeitform ist das?', ['Futur I', 'Präsens', 'Perfekt', 'Präteritum'], 'werden + Infinitiv = Futur I.'],
          ['In welcher Zeitform steht ein Unfallbericht?', ['Präteritum', 'Präsens', 'Futur I', 'Perfekt'], 'Ein Bericht erzählt sachlich, was geschah.'],
          ['„Nachdem er gegessen ___, ging er los.“', ['hatte', 'hat', 'war', 'wird'], 'Was vor dem Präteritum passiert, steht im Plusquamperfekt.'],
          ['Wie heißt das Präteritum von „ich weiß“?', ['ich wusste', 'ich weißte', 'ich wisste', 'ich gewusst'], 'wissen – wusste – gewusst.']
        ],
        karten: [['laufen (er …, Präteritum)', 'er lief'], ['schwimmen (er …, Präteritum)', 'er schwamm'], ['schreiben (er …, Präteritum)', 'er schrieb'], ['werfen (er …, Präteritum)', 'er warf'], ['essen (er …, Präteritum)', 'er aß'], ['fahren (er …, Präteritum)', 'er fuhr'], ['ziehen (er …, Präteritum)', 'er zog'], ['bringen (er …, Präteritum)', 'er brachte'], ['schließen (er …, Präteritum)', 'er schloss'], ['springen (er …, Präteritum)', 'er sprang']] },
      { id: 'd-rechtschreibung', name: 'Rechtschreibung', kurz: 'das oder dass, s, ss oder ß',
        regel: ['Kannst du „dieses“, „jenes“ oder „welches“ einsetzen? Dann „das“. Sonst „dass“.', 'ß nach langem Vokal oder Doppellaut: Straße, heiß.', 'ss nach kurzem Vokal: Fluss, müssen.', 'Aus Verben und Adjektiven werden Nomen: das Lesen, etwas Schönes.'],
        fragen: [
          ['Ich hoffe, ___ du kommst.', ['dass', 'das'], '„Dieses“ oder „welches“ passt nicht, also „dass“.'],
          ['Das Haus, ___ dort steht, ist alt.', ['das', 'dass'], 'Probe: „welches dort steht“ passt, also „das“.'],
          ['Ich weiß, ___ das stimmt.', ['dass', 'das'], 'Nach „ich weiß“ beginnt ein dass-Satz.'],
          ['Welches Wort ist richtig geschrieben?', ['Straße', 'Strasse', 'Strase'], 'Das a ist lang, also ß.'],
          ['Welches Wort ist richtig geschrieben?', ['Fluss', 'Fluß', 'Flus'], 'Das u ist kurz, also ss.'],
          ['Welcher Satz ist richtig?', ['Beim Laufen hörte sie Musik.', 'Beim laufen hörte sie Musik.', 'beim Laufen hörte sie Musik.'], '„Beim“ = bei dem. Das Verb wird zum Nomen und großgeschrieben.'],
          ['Wir haben heute etwas ___ erlebt.', ['Schönes', 'schönes'], 'Nach „etwas“ wird das Adjektiv zum Nomen.'],
          ['Er ___ die Tür zu.', ['schließt', 'schliesst', 'schliest'], 'ie ist lang, also ß.']
        ] },
      { id: 'd-komma', name: 'Kommas und wörtliche Rede', kurz: 'Haupt- und Nebensätze trennen',
        regel: ['Zwischen Hauptsatz und Nebensatz steht immer ein Komma.', 'Nebensätze beginnen oft mit weil, dass, wenn, als, obwohl. Das gebeugte Verb steht am Ende.', 'In Aufzählungen: Komma zwischen den Gliedern, aber nicht vor „und“ oder „oder“.', 'Steht der Begleitsatz vorne, kommt ein Doppelpunkt: Er sagte: „Hallo!“'],
        fragen: [
          ['Welcher Satz ist richtig?', ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause weil ich krank bin.', 'Ich bleibe, zu Hause weil ich krank bin.'], 'Vor dem Nebensatz mit „weil“ steht ein Komma.'],
          ['Welcher Satz ist richtig?', ['Wenn es regnet, nehme ich den Bus.', 'Wenn es regnet nehme ich den Bus.', 'Wenn, es regnet nehme ich den Bus.'], 'Auch wenn der Nebensatz vorne steht, trennt ihn ein Komma ab.'],
          ['Welcher Satz ist richtig?', ['Ich mag Äpfel, Birnen und Kirschen.', 'Ich mag Äpfel, Birnen, und Kirschen.', 'Ich mag Äpfel Birnen und Kirschen.'], 'In der Aufzählung steht vor „und“ kein Komma.'],
          ['Welcher Satz ist richtig?', ['Mia fragte: „Kommst du mit?“', 'Mia fragte, „Kommst du mit?“', 'Mia fragte „Kommst du mit“?'], 'Vorangestellter Begleitsatz: Doppelpunkt. Das Fragezeichen gehört in die Rede.'],
          ['Welcher Satz ist richtig?', ['„Ich komme gleich“, sagte Ben.', '„Ich komme gleich.“, sagte Ben.', '„Ich komme gleich“ sagte Ben.'], 'Der Punkt der Rede fällt weg, nach den Anführungszeichen steht ein Komma.'],
          ['Was ist ein Nebensatz?', ['obwohl sie müde war', 'sie war müde', 'sie ging ins Bett', 'müde und hungrig'], 'Bindewort am Anfang, gebeugtes Verb am Ende.']
        ] },
      { id: 'd-fabel', name: 'Fabeln', kurz: 'Merkmale, Aufbau, Lehre',
        regel: ['In Fabeln handeln und sprechen meist Tiere wie Menschen.', 'Die Tiere haben typische Eigenschaften: Der Fuchs ist schlau, der Esel gilt als dumm.', 'Aufbau: Ausgangssituation, Rede und Gegenrede, Ergebnis.', 'Am Ende steht oft eine Lehre. Sie heißt auch Moral.'],
        fragen: [
          ['Woran erkennst du eine Fabel?', ['Tiere sprechen und handeln wie Menschen', 'Sie beginnt immer mit „Es war einmal“', 'Sie berichtet über ein echtes Ereignis', 'Sie ist immer gereimt'], '„Es war einmal“ ist typisch für Märchen.'],
          ['Welche Eigenschaft hat der Fuchs meistens?', ['schlau und listig', 'treu und ängstlich', 'dumm und faul', 'langsam und geduldig'], 'Der Fuchs überlistet andere oft mit Worten.'],
          ['Was ist die Moral einer Fabel?', ['Die Lehre, die man daraus zieht', 'Der Name des Dichters', 'Der Streit zwischen den Tieren', 'Die Überschrift'], 'Sie sagt, was Menschen aus der Geschichte lernen können.'],
          ['Welcher Dichter der Antike ist für Fabeln berühmt?', ['Äsop', 'Homer', 'Goethe', 'Erich Kästner'], 'Äsop soll im 6. Jahrhundert vor Christus in Griechenland gelebt haben.'],
          ['Warum sprechen in Fabeln Tiere statt Menschen?', ['So lässt sich Kritik an Menschen versteckt sagen', 'Weil Tiere wirklich sprechen können', 'Weil es immer um Tierschutz geht'], 'Gemeint sind menschliche Schwächen. Als Tiergeschichte ist das weniger direkt.']
        ] }
    ] }
  ]
};
}
