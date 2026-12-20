// Alle Lerninhalte von Velvor. Zum Erweitern: neues Thema = neuer Eintrag in "themen".
// Auswahlfrage:  [Frage, [richtige Antwort, falsche, ...], Erklärung, Bild?]
// Tippfrage:     {a:'tipp', f:Frage, l:[erlaubte Lösungen], e:Erklärung, genau:true = Groß/klein zählt, g:Bild}
// Bildfrage:     {a:'bild', f:Frage, b:Bildname, z:richtiger Bereich, e:Erklärung}
// Reihenfolge:   {a:'ordnen', f:Frage, l:[in richtiger Reihenfolge], e:Erklärung, g:Bild}
// Brüche in Mathe als 3/4 schreiben, die App setzt sie als echten Bruch.
{
const alt = {}; BASIS.faecher.forEach(f => f.themen.forEach(t => alt[t.id] = t));
const tipp = (f, l, e, mehr) => ({ a: 'tipp', f, l: [].concat(l), e, ...mehr });
const bild = (b, f, z, e) => ({ a: 'bild', b, f, z, e });
const ordnen = (f, l, e, g) => ({ a: 'ordnen', f, l, e, g });
const verben = { ...alt['e-verben'], fragen: alt['e-verben'].fragen.concat(alt['e-verben'].karten.map(([v, p]) => tipp(`Simple past von „${v}“?`, p, `${v.split(' ')[0]} → ${p}.`))) };

window.INHALTE = { stand: 'Dezember 2026', faecher: [
{ id: 'mathe', name: 'Mathe', farbe: '#ffd96b', waechter: ['golem', 'Bruchgolem'], themen: [
  { id: 'm-bild', name: 'Brüche sehen', kurz: 'Anteile in Bildern erkennen', regel: ['Der Nenner (unten) sagt, in wie viele gleich große Teile das Ganze geteilt ist.', 'Der Zähler (oben) sagt, wie viele dieser Teile gemeint sind.', 'Ist der Zähler größer als der Nenner, ist der Bruch größer als 1.', 'Anteil berechnen: erst durch den Nenner teilen, dann mal den Zähler.'], fragen: [
    ['Welcher Anteil ist gelb?', ['3/8', '5/8', '3/5', '8/3'], '3 von 8 gleich großen Teilen sind gelb.', 'torte:3/8'],
    ['Welcher Anteil ist rosa?', ['2/5', '2/3', '3/5', '5/2'], '2 von 5 Teilen sind rosa. Der Nenner zählt alle Teile.', 'bruch:2/5'],
    ['Wie viel ist rosa? Jeder Balken ist ein Ganzes.', ['7/4', '7/8', '4/7', '1/8'], 'Jedes Ganze hat 4 Teile, 7 Viertel sind rosa. Das sind 1 3/4.', 'bruch:7/4'],
    ['Wie viel ist gelb, so weit wie möglich gekürzt?', ['1/2', '2/4', '1/3', '4/1'], '3 von 6 Teilen sind gelb: 3/6 = 1/2.', 'torte:3/6'],
    ['Wie viel fehlt bis zum Ganzen?', ['1/6', '5/6', '1/5', '6/5'], '5/6 sind rosa, also fehlt 1/6.', 'bruch:5/6'],
    tipp('Wie viel sind 2/3 von 18?', '12', '18 : 3 = 6 und 6 · 2 = 12.'),
    tipp('Wie viele Minuten sind 3/4 Stunden?', ['45', '45 minuten', '45 min'], '60 : 4 = 15 und 15 · 3 = 45.'),
    tipp('Wie viel Gramm sind 2/5 kg?', ['400', '400 g', '400 gramm'], '1000 g : 5 = 200 g und 200 g · 2 = 400 g.'),
    ordnen('Ordne von klein nach groß.', ['1/8', '1/4', '1/2', '3/4'], 'In Achteln: 1/8, 2/8, 4/8, 6/8.')] },
  alt['m-kuerzen'], alt['m-addieren'], alt['m-malgeteilt'], alt['m-dezimal'],
  { id: 'm-prozent', name: 'Prozente', kurz: 'Brüche mit Nenner 100', regel: ['Prozent heißt „von hundert“: 1 % = 1/100.', 'Bruch in Prozent: auf den Nenner 100 erweitern oder kürzen.', 'Merke: 1/2 = 50 %, 1/4 = 25 %, 1/5 = 20 %, 1/10 = 10 %.'], fragen: [
    ['Wie viel Prozent sind 1/4?', ['25 %', '14 %', '40 %', '4 %'], '1/4 = 25/100 = 25 %.'],
    ['Welcher Bruch ist 60 %?', ['3/5', '6/1', '1/6', '2/3'], '60/100 gekürzt mit 20 ergibt 3/5.'],
    ['Wie viel Prozent sind 7/10?', ['70 %', '7 %', '17 %', '0,7 %'], '7/10 = 70/100.'],
    ['Was ist mehr: 1/3 oder 30 %?', ['1/3', '30 %', 'Beides ist gleich viel'], '1/3 ist ungefähr 33,3 %.'],
    tipp('Wie viel sind 10 % von 250?', '25', '10 % ist ein Zehntel: 250 : 10 = 25.'),
    tipp('In einer Klasse mit 24 Kindern kommen 50 % mit dem Bus. Wie viele sind das?', ['12', '12 kinder'], '50 % ist die Hälfte.'),
    tipp('Wie viel Prozent sind 3/4?', ['75', '75 %', '75%'], '3/4 = 75/100.')] } ] },

{ id: 'deutsch', name: 'Deutsch', farbe: '#ffb3c9', waechter: ['krake', 'Kommakrake'], themen: [
  { ...alt['d-rechtschreibung'], name: 'das, dass, ss und ß' },
  { id: 'd-dehnung', name: 'Lange und kurze Vokale', kurz: 'Doppelkonsonant, ie, Dehnungs-h, tz und ck', regel: ['Kurzer betonter Vokal, dann nur ein Konsonant zu hören: Verdopple ihn. kommen, Butter.', 'Statt kk schreibt man ck, statt zz schreibt man tz: Jacke, Katze.', 'Langes i ist meistens ie: Wiese, spielen. Ausnahmen: Tiger, Maschine, wir.', 'Nach l, n, r steht nie tz und nie ck: Holz, Bank, stark.'], fragen: [
    ['Welches Wort ist richtig geschrieben?', ['spazieren', 'spatzieren', 'spaziren', 'spatziren'], 'Das a ist unbetont, deshalb kein tz. Die Endung heißt immer -ieren.'],
    ['Welches Wort ist richtig geschrieben?', ['Maschine', 'Maschiene', 'Machine', 'Maschinne'], 'Eine Ausnahme: langes i, aber nur mit i.'],
    ['Welches Wort ist richtig geschrieben?', ['Geburtstag', 'Geburstag', 'Geburtztag', 'Gebutstag'], 'Zerlege das Wort: Geburt + s + Tag.'],
    ['Welches Wort ist richtig geschrieben?', ['stark', 'starck', 'starkk', 'stargk'], 'Nach r steht nie ck.'],
    ['Welches Wort ist richtig geschrieben?', ['Fahrrad', 'Fahrad', 'Farrad', 'Fahrrat'], 'fahren + Rad: Beide r bleiben stehen.'],
    ['Er ___ das Tor auf.', ['stößt', 'stösst', 'stöst', 'stößst'], 'Das ö ist lang, also ß.'],
    tipp('Setze ein: ck oder k? „Die Ja_e hängt an der Tür.“ Schreibe das ganze Wort.', 'Jacke', 'Kurzes a, also ck.', { genau: true }),
    tipp('Setze ein: i, ie oder ih? „Die Kuh steht auf der W_se.“ Schreibe das ganze Wort.', 'Wiese', 'Langes i, also ie.', { genau: true }),
    tipp('Setze ein: m oder mm? „Im So_er ist es heiß.“ Schreibe das ganze Wort.', 'Sommer', 'Kurzes o, also mm.', { genau: true }),
    tipp('Setze ein: wider oder wieder? „Ich komme bald ___.“', 'wieder', '„Wieder“ heißt „noch einmal“, „wider“ heißt „gegen“.', { genau: true })] },
  { id: 'd-gross', name: 'Groß oder klein?', kurz: 'Nomen erkennen, Tageszeiten, Anrede', regel: ['Artikelprobe: Passt der, die oder das davor? Dann ist es ein Nomen.', 'Nach beim, zum, vom, im wird ein Verb zum Nomen: beim Lesen.', 'Nach etwas, nichts, viel, alles wird ein Adjektiv zum Nomen: nichts Neues.', 'heute Morgen, aber: morgens. am Abend, aber: abends.'], fragen: [
    ['Welcher Satz ist richtig?', ['Zum Essen gibt es Nudeln.', 'Zum essen gibt es Nudeln.', 'Zum Essen gibt es nudeln.'], '„Zum“ = zu dem. Also wird „essen“ zum Nomen.'],
    ['Welcher Satz ist richtig?', ['Ich habe heute Morgen verschlafen.', 'Ich habe heute morgen verschlafen.', 'Ich habe Heute Morgen verschlafen.'], 'Nach heute, gestern und morgen schreibt man Tageszeiten groß.'],
    ['Welcher Satz ist richtig?', ['Abends lese ich gern.', 'Ich lese Abends gern.', 'Ich lese gern am abend.'], '„abends“ ist ein Adverb und klein. Im ersten Satz steht es nur am Satzanfang groß.'],
    ['Wir wünschen dir alles ___.', ['Gute', 'gute'], 'Nach „alles“ wird das Adjektiv zum Nomen.'],
    ['Das war der ___ Film des Jahres.', ['beste', 'Beste'], '„beste“ gehört zum Nomen „Film“ und bleibt klein.'],
    ['Das laute ___ stört mich.', ['Singen', 'singen'], '„Das laute …“: Artikel und Adjektiv zeigen das Nomen an.'],
    tipp('Schreibe richtig: „nichts (NEUES)“. Nur das Wort in Klammern.', 'Neues', 'Nach „nichts“ groß.', { genau: true }),
    tipp('Schreibe richtig: „Ich kann gut (SCHWIMMEN).“ Nur das Wort in Klammern.', 'schwimmen', 'Hier ist es ein normales Verb, also klein.', { genau: true })] },
  alt['d-komma'], alt['d-satzglieder'], alt['d-zeiten'] ] },

{ id: 'englisch', name: 'Englisch', farbe: '#ffe9a3', waechter: ['uhr', 'Zeitwächter'], themen: [
  alt['e-present'], alt['e-past'], verben,
  { id: 'e-perfect', name: 'Present perfect', kurz: 'have oder has + 3. Form', regel: ['Bildung: have/has + 3. Form. I have finished. She has seen it.', 'Etwas ist passiert, und das Ergebnis zählt jetzt: I’ve lost my key.', 'Signalwörter: already, just, ever, never, yet, so far.', 'Mit yesterday, last week oder ago steht immer simple past.'], fragen: [
    ['She ___ already done her homework.', ['has', 'have', 'did', 'is'], 'Bei he/she/it: has + 3. Form.'],
    ['I ___ never been to London.', ['have', 'has', 'am', 'did'], '„Never“ mit Erfahrung bis jetzt: present perfect.'],
    ['We ___ the film yesterday.', ['saw', 'have seen', 'has seen', 'seen'], '„Yesterday“ ist vorbei, also simple past.'],
    ['___ you ever eaten sushi?', ['Have', 'Did', 'Has', 'Are'], 'Have + you + ever + 3. Form.'],
    ['He hasn’t called me ___.', ['yet', 'already', 'just', 'ever'], 'In Verneinungen heißt „noch nicht“ not … yet.'],
    ['They have just ___ home.', ['come', 'came', 'comes', 'coming'], 'come – came – come.'],
    tipp('3. Form von „write“?', 'written', 'write – wrote – written.'), tipp('3. Form von „go“?', 'gone', 'go – went – gone.'),
    tipp('3. Form von „see“?', 'seen', 'see – saw – seen.'), tipp('3. Form von „take“?', 'taken', 'take – took – taken.')] },
  { id: 'e-future', name: 'Zukunft', kurz: 'will oder going to', regel: ['going to: Plan oder Absicht. I’m going to visit my grandma.', 'going to auch, wenn man es schon kommen sieht: Look at the clouds! It’s going to rain.', 'will: Vermutung oder spontaner Entschluss. I think it will be fun. I’ll help you!', 'Verneinung von will: won’t.'], fragen: [
    ['Look at those dark clouds! It ___ rain.', ['is going to', 'will to', 'going to', 'goes to'], 'Man sieht es schon kommen: going to.'],
    ['I think our team ___ win tomorrow.', ['will', 'is going', 'wills', 'going to'], 'Vermutung mit „I think“: will.'],
    ['„The bag is so heavy!“ – „Wait, I ___ help you.“', ['’ll', '’m going', 'will to', 'am'], 'Spontaner Entschluss: will, kurz ’ll.'],
    ['We ___ going to visit our grandparents next week.', ['are', 'will', 'is', 'do'], 'Fester Plan: are going to.'],
    ['Wie heißt die Kurzform von „will not“?', ['won’t', 'willn’t', 'wouldn’t', 'wont'], 'will not → won’t, mit Apostroph.'],
    ['If it rains, we ___ at home.', ['will stay', 'stayed', 'would stays', 'are stay'], 'If-Satz Typ 1: if + simple present, dann will.'],
    tipp('Setze ein: „She is going ___ buy a new bike.“', 'to', 'going to + Grundform.')] },
  alt['e-vergleich'] ] },

{ id: 'geschichte', name: 'Geschichte', farbe: '#ff9fba', waechter: ['mumie', 'Mumie'], themen: [
  { id: 'g-alt', name: 'Altsteinzeit', kurz: 'Jäger, Sammler, Feuer', g: 'zeitstrahl', regel: ['Die Altsteinzeit ist die längste Zeit der Menschheitsgeschichte. Sie endete vor rund 12 000 Jahren.', 'Die Menschen lebten als Jäger und Sammler und zogen den Tieren nach (Nomaden).', 'Das Feuer brachte Wärme, Licht, Schutz und gekochtes Essen.', 'Werkzeuge waren aus Stein, Holz und Knochen. Wichtig war der Faustkeil.'], fragen: [
    ['Wie besorgten sich die Menschen in der Altsteinzeit ihr Essen?', ['Durch Jagen und Sammeln', 'Durch Ackerbau', 'Durch Handel mit Geld', 'Durch Viehzucht'], 'Ackerbau und Viehzucht kamen erst in der Jungsteinzeit.'],
    ['Was sind Nomaden?', ['Menschen ohne festen Wohnsitz', 'Menschen in großen Städten', 'Die ersten Bauern', 'Höhlenmaler'], 'Sie zogen umher, immer dorthin, wo es Nahrung gab.'],
    ['Welches Werkzeug ist typisch für die Altsteinzeit?', ['Faustkeil', 'Pflug', 'Bronzeschwert', 'Webstuhl'], 'Der Faustkeil diente zum Schneiden, Schaben und Hacken.'],
    ['Wozu nutzten die Menschen das Feuer nicht?', ['Zum Schmelzen von Eisen', 'Zum Kochen', 'Zum Schutz vor Tieren', 'Zum Wärmen'], 'Eisen konnte man erst viele Jahrtausende später verarbeiten.'],
    ['Was zeigen viele Höhlenmalereien?', ['Tiere wie Pferde und Wisente', 'Pyramiden', 'Getreidefelder', 'Schiffe'], 'Berühmt sind die Höhlen von Lascaux in Frankreich.'],
    ['Woher hat der Neandertaler seinen Namen?', ['Vom Neandertal bei Düsseldorf', 'Von einem Forscher', 'Von einer Höhle in Afrika', 'Von einem Werkzeug'], 'Dort fand man 1856 seine Knochen.'],
    ['Auf welchem Kontinent entwickelten sich die ersten Menschen?', ['Afrika', 'Europa', 'Asien', 'Amerika'], 'Von Afrika aus verbreiteten sie sich über die Erde.'],
    tipp('Wie heißen Forscher, die alte Dinge ausgraben?', ['Archäologen', 'Archäologinnen', 'Archäologe', 'Archäologin', 'Archaeologen'], 'Archäologinnen und Archäologen erforschen Funde aus früheren Zeiten.')] },
  { id: 'g-jung', name: 'Jungsteinzeit', kurz: 'Die ersten Bauern', g: 'zeitstrahl', regel: ['Die Menschen wurden sesshaft: Sie bauten Häuser und Dörfer.', 'Sie lebten von Ackerbau und Viehzucht.', 'Der Anfang lag im „Fruchtbaren Halbmond“ im Nahen Osten. In Mitteleuropa begann es um 5500 v. Chr.', 'Neu waren Tongefäße, geschliffene Steinbeile, Webstuhl und Vorräte.'], fragen: [
    ['Was bedeutet „sesshaft“?', ['An einem festen Ort wohnen', 'Immer weiterziehen', 'In Höhlen malen', 'Auf Pferden reiten'], 'Wer Felder bestellt, muss am Ort bleiben.'],
    ['Wie nennt man den großen Wandel zum Bauernleben?', ['Neolithische Revolution', 'Industrielle Revolution', 'Völkerwanderung', 'Eiszeit'], '„Neolithisch“ heißt jungsteinzeitlich.'],
    ['Wo begannen Ackerbau und Viehzucht zuerst?', ['Im Fruchtbaren Halbmond', 'In Norddeutschland', 'In Australien', 'Am Rhein'], 'Das Gebiet liegt im Nahen Osten.'],
    ['Wozu brauchten die Bauern Tongefäße?', ['Um Vorräte aufzubewahren', 'Um zu jagen', 'Um Feuer zu machen', 'Um Bäume zu fällen'], 'Getreide blieb darin trocken und geschützt.'],
    ['Was gehört NICHT in die Jungsteinzeit?', ['Schwerter aus Eisen', 'Langhäuser', 'Webstühle', 'Geschliffene Steinbeile'], 'Die Eisenzeit kam erst viel später.'],
    ['Welchen Nachteil hatte das Bauernleben?', ['Schlechte Ernten führten zu Hunger', 'Man hatte nie Vorräte', 'Man musste ständig umziehen', 'Es gab keine Tiere'], 'Die Menschen hingen vom Wetter ab und arbeiteten hart.'],
    ['Aus welchem wilden Tier wurde der Hund?', ['Wolf', 'Fuchs', 'Bär', 'Luchs'], 'Den Hund gab es schon vor der Jungsteinzeit. Er ist das älteste Haustier.'],
    ordnen('Bringe in die richtige Reihenfolge: zuerst das Älteste.', ['Faustkeil', 'Ackerbau', 'Pyramiden', 'Olympische Spiele'], 'Altsteinzeit, Jungsteinzeit, Ägypten, Griechenland.')] },
  { id: 'g-nil', name: 'Ägypten: Nil und Pharao', kurz: 'Hochkultur und Gesellschaft', g: 'zeitstrahl', regel: ['Der Nil trat jedes Jahr über die Ufer und hinterließ fruchtbaren Schlamm.', 'Um 3000 v. Chr. entstand ein gemeinsames Reich mit einem Pharao an der Spitze.', 'Hochkultur heißt: Staat, Schrift, Städte, Arbeitsteilung, große Bauwerke.', 'Die Gesellschaft war wie eine Pyramide aufgebaut: oben wenige Mächtige, unten viele Bauern.'], fragen: [
    ['Warum war der Nil so wichtig?', ['Er brachte Wasser und fruchtbaren Schlamm', 'Er schützte vor Kälte', 'In ihm fand man Gold', 'Er trennte Ägypten von Rom'], 'Ohne den Nil wäre Ägypten fast nur Wüste.'],
    ['Wer stand an der Spitze Ägyptens?', ['Der Pharao', 'Der Wesir', 'Der Kaiser', 'Der Schreiber'], 'Der Pharao galt als göttlich.'],
    bild('pyramide', 'Tippe auf die Stufe der Bauern.', 'Bauern', 'Die Bauern waren die größte Gruppe und standen ganz unten.'),
    bild('pyramide', 'Tippe auf die Stufe des Wesirs.', 'Wesir', 'Der Wesir war der höchste Beamte, direkt unter dem Pharao.'),
    bild('pyramide', 'Wo standen Schreiber und Priester?', 'Schreiber und Priester', 'Schreiber konnten lesen und schreiben und waren deshalb angesehen.'),
    ['Wie heißt die Schrift der alten Ägypter?', ['Hieroglyphen', 'Keilschrift', 'Alphabet', 'Runen'], 'Die Keilschrift stammt aus Mesopotamien.'],
    ['Worauf schrieben die Ägypter oft?', ['Auf Papyrus', 'Auf Papier aus Holz', 'Auf Plastik', 'Auf Birkenrinde'], 'Papyrus wurde aus einer Pflanze am Nil hergestellt.'],
    ['Welches Merkmal gehört zu einer Hochkultur?', ['Eine Schrift', 'Leben als Nomaden', 'Nur Werkzeuge aus Stein', 'Keine Herrscher'], 'Dazu kommen Staat, Städte, Arbeitsteilung und große Bauwerke.'],
    tipp('Wie heißt der Fluss, an dem die Ägypter lebten?', ['Nil', 'der Nil'], 'Der Nil fließt von Süden nach Norden ins Mittelmeer.')] },
  { id: 'g-tod', name: 'Ägypten: Pyramiden und Götter', kurz: 'Mumien, Glaube, Jenseits', regel: ['Die Pyramiden waren Gräber für Pharaonen.', 'Die Ägypter glaubten an ein Leben nach dem Tod. Deshalb erhielten sie den Körper als Mumie.', 'Sie verehrten viele Götter, zum Beispiel Re, Osiris, Isis und Anubis.', 'Beim Totengericht wurde das Herz gegen eine Feder gewogen.'], fragen: [
    ['Wozu dienten die Pyramiden?', ['Als Gräber der Pharaonen', 'Als Wohnhäuser', 'Als Getreidespeicher', 'Als Festungen'], 'Später wurden Pharaonen im Tal der Könige in Felsengräbern bestattet.'],
    ['Warum wurden Tote mumifiziert?', ['Weil der Körper im Jenseits gebraucht wurde', 'Weil es keine Friedhöfe gab', 'Als Strafe', 'Damit sie leichter wurden'], 'Nach dem Glauben der Ägypter ging das Leben nach dem Tod weiter.'],
    ['Wie heißt der Glaube an viele Götter?', ['Polytheismus', 'Monotheismus', 'Atheismus'], '„Poly“ heißt viel, „mono“ heißt eins.'],
    ['Welcher Gott hat den Kopf eines Schakals?', ['Anubis', 'Re', 'Osiris', 'Isis'], 'Anubis war für die Mumifizierung zuständig.'],
    ['Für wen wurde die größte Pyramide in Giza gebaut?', ['Cheops', 'Tutanchamun', 'Kleopatra', 'Ramses'], 'Sie war ursprünglich fast 147 Meter hoch.'],
    ['Was lag beim Totengericht auf der anderen Seite der Waage?', ['Eine Feder', 'Ein Goldstück', 'Ein Stein', 'Ein Brot'], 'Die Feder stand für Wahrheit und Gerechtigkeit (Maat).'],
    ordnen('So entstand eine Mumie. Bringe die Schritte in Ordnung.', ['Organe entnehmen', 'Körper mit Salz trocknen', 'Mit Leinenbinden umwickeln', 'In den Sarg legen'], 'Das Trocknen mit Natronsalz dauerte etwa 40 Tage.')] },
  { id: 'g-griechen', name: 'Griechenland (Vorschau)', kurz: 'Polis, Olympia, Götter', g: 'zeitstrahl', regel: ['Griechenland war kein einheitliches Reich, sondern bestand aus vielen Stadtstaaten (Poleis).', 'Eine Polis hieß zum Beispiel Athen, eine andere Sparta.', 'In Athen entwickelte sich die Demokratie. Mitbestimmen durften aber nur männliche Bürger.', 'Die Olympischen Spiele fanden zu Ehren von Zeus statt.'], fragen: [
    ['Was ist eine Polis?', ['Ein Stadtstaat', 'Ein Tempel', 'Ein König', 'Ein Schiff'], 'Die Mehrzahl heißt Poleis.'],
    ['Was bedeutet „Demokratie“?', ['Herrschaft des Volkes', 'Herrschaft eines Königs', 'Herrschaft der Götter', 'Herrschaft der Soldaten'], 'demos = Volk, kratein = herrschen.'],
    ['Wer durfte in Athen mitbestimmen?', ['Nur erwachsene männliche Bürger', 'Alle Einwohner', 'Alle Frauen und Männer', 'Nur Priester'], 'Frauen, Sklaven und Zugezogene waren ausgeschlossen.'],
    ['Zu Ehren welches Gottes fanden die Olympischen Spiele statt?', ['Zeus', 'Poseidon', 'Anubis', 'Hermes'], 'Sie fanden in Olympia statt.'],
    ['Wann wurden die ersten Olympischen Spiele der Überlieferung nach gefeiert?', ['776 v. Chr.', '3000 v. Chr.', '776 n. Chr.', '1896'], '1896 begannen die Olympischen Spiele der Neuzeit.'],
    ['Wofür war Sparta besonders bekannt?', ['Für sein Militär', 'Für seine Pyramiden', 'Für sein Theater', 'Für seine Demokratie'], 'Jungen wurden dort von klein auf zu Kriegern erzogen.']] } ] },

{ id: 'erdkunde', name: 'Erdkunde', farbe: '#ffd96b', waechter: ['krabbe', 'Wattkrabbe'], themen: [
  { id: 'k-karte', name: 'Rund um die Nordsee', kurz: 'Länder, Inseln und Städte auf der Karte', g: 'nordsee', regel: ['An die Nordsee grenzen Norwegen, Dänemark, Deutschland, die Niederlande, Belgien, Frankreich und Großbritannien.', 'Der Ärmelkanal verbindet die Nordsee im Südwesten mit dem Atlantik.', 'Vor der deutschen Küste liegen die Nordfriesischen Inseln (z. B. Sylt) und die Ostfriesischen Inseln (z. B. Norderney).', 'Helgoland ist Deutschlands einzige Hochseeinsel.'], fragen: [
    bild('nordsee', 'Tippe auf Deutschland.', 'DE', 'Deutschland liegt im Südosten der Nordsee.'), bild('nordsee', 'Tippe auf Dänemark.', 'DK', 'Dänemark liegt nördlich von Deutschland.'),
    bild('nordsee', 'Tippe auf die Niederlande.', 'NL', 'Die Niederlande liegen westlich von Deutschland.'), bild('nordsee', 'Tippe auf Belgien.', 'BE', 'Belgien liegt zwischen Frankreich und den Niederlanden.'),
    bild('nordsee', 'Tippe auf Großbritannien.', 'GB', 'Großbritannien liegt westlich der Nordsee.'), bild('nordsee', 'Tippe auf Norwegen.', 'NO', 'Norwegen liegt im Nordosten der Nordsee.'),
    bild('nordsee', 'Wo liegt der Ärmelkanal?', 'Ärmelkanal', 'Er liegt zwischen England und Frankreich.'),
    bild('bucht', 'Tippe auf die Insel Sylt.', 'Sylt', 'Sylt liegt ganz im Norden, kurz vor Dänemark.'), bild('bucht', 'Tippe auf Helgoland.', 'Helgoland', 'Helgoland liegt weit draußen im Meer.'),
    bild('bucht', 'Tippe auf Norderney.', 'Norderney', 'Norderney gehört zu den Ostfriesischen Inseln.'), bild('bucht', 'Tippe auf Hamburg.', 'Hamburg', 'Hamburg liegt im Binnenland an der Elbe und hat trotzdem einen Seehafen.'),
    bild('bucht', 'Tippe auf Cuxhaven.', 'Cuxhaven', 'Bei Cuxhaven mündet die Elbe in die Nordsee.')] },
  { id: 'k-gezeiten', name: 'Ebbe und Flut', kurz: 'Gezeiten und wie sie entstehen', g: 'gezeiten', regel: ['Flut: Das Wasser steigt. Ebbe: Das Wasser sinkt.', 'Hochwasser ist der höchste Stand, Niedrigwasser der tiefste.', 'Von einem Hochwasser zum nächsten dauert es etwa 12 Stunden und 25 Minuten.', 'Der Unterschied zwischen Hoch- und Niedrigwasser heißt Tidenhub.', 'Grund sind vor allem die Anziehungskraft des Mondes und die Fliehkraft.'], fragen: [
    ['Was bedeutet „Ebbe“?', ['Das Wasser sinkt', 'Das Wasser steigt', 'Der höchste Wasserstand', 'Eine Sturmflut'], 'Ebbe ist der Vorgang, Niedrigwasser ist der tiefste Stand.'],
    bild('gezeiten', 'Tippe auf das Hochwasser.', 'A', 'A ist der höchste Punkt der Kurve.'), bild('gezeiten', 'Tippe auf das Niedrigwasser.', 'C', 'C ist der tiefste Punkt der Kurve.'),
    bild('gezeiten', 'An welchem Punkt ist gerade Ebbe, das Wasser fällt also?', 'B', 'Bei B geht die Kurve nach unten.'), bild('gezeiten', 'An welchem Punkt ist gerade Flut, das Wasser steigt also?', 'D', 'Bei D geht die Kurve nach oben.'),
    ['Wie heißt der Höhenunterschied zwischen Hoch- und Niedrigwasser?', ['Tidenhub', 'Wattweg', 'Seegang', 'Priel'], '„Tide“ ist ein anderes Wort für Gezeit.'],
    ['Wer oder was verursacht die Gezeiten vor allem?', ['Der Mond', 'Der Wind', 'Die Schiffe', 'Die Flüsse'], 'Auch die Sonne wirkt mit, aber schwächer.'],
    ['Um 8:00 Uhr ist Hochwasser. Wann ungefähr ist Niedrigwasser?', ['Gegen 14:10 Uhr', 'Gegen 10:00 Uhr', 'Gegen 20:25 Uhr', 'Am nächsten Tag'], 'Es dauert gut 6 Stunden. Um 20:25 Uhr ist schon das nächste Hochwasser.'],
    ['Was ist eine Springflut?', ['Eine besonders hohe Flut bei Voll- und Neumond', 'Eine Flut ohne Wasser', 'Eine Welle durch ein Erdbeben', 'Jede Flut im Sommer'], 'Sonne, Mond und Erde stehen dann in einer Linie.']] },
  { id: 'k-watt', name: 'Wattenmeer', kurz: 'Leben im Watt, Nationalpark', regel: ['Watt ist Meeresboden, der bei Niedrigwasser trockenfällt.', 'Priele sind Wasserläufe im Watt. Bei Flut füllen sie sich zuerst, das ist gefährlich.', 'Typische Tiere: Wattwurm, Herzmuschel, Strandkrabbe, Seehund, viele Zugvögel.', 'Das Wattenmeer ist Nationalpark und seit 2009 UNESCO-Welterbe.'], fragen: [
    ['Was ist das Watt?', ['Meeresboden, der bei Niedrigwasser frei liegt', 'Ein Damm gegen Sturmfluten', 'Eine Insel ohne Bewohner', 'Ein Fischerboot'], 'Zweimal am Tag wird es überflutet.'],
    ['Was ist ein Priel?', ['Ein Wasserlauf im Watt', 'Ein Seehundbaby', 'Ein Deichtor', 'Eine Muschelart'], 'Priele können Wattwanderern den Rückweg abschneiden.'],
    ['Welches Tier hinterlässt die Sandhäufchen im Watt?', ['Der Wattwurm', 'Die Möwe', 'Der Seehund', 'Die Garnele'], 'Er frisst Sand, verdaut die Nahrung darin und scheidet den Rest aus.'],
    ['Wie heißt ein verlassenes Seehundbaby?', ['Heuler', 'Welpe', 'Kitz', 'Frischling'], 'Den Namen hat es von seinem Rufen. Nicht anfassen, sondern Fachleute rufen!'],
    ['Warum ist das Watt für Zugvögel wichtig?', ['Sie finden dort viel Nahrung', 'Dort ist es immer warm', 'Dort gibt es keine Menschen', 'Sie schlafen unter Wasser'], 'Millionen Vögel rasten dort auf ihrem Weg.'],
    ['Was solltest du bei einer Wattwanderung tun?', ['Mit einer Führung gehen und die Gezeiten kennen', 'Bei Flut starten', 'Allein bei Nebel losgehen', 'Durch tiefe Priele waten'], 'Das Wasser kommt schneller zurück, als man denkt.'],
    tipp('Wie nennt man ein streng geschütztes Gebiet wie das Wattenmeer?', ['Nationalpark', 'National park'], 'Dort hat die Natur Vorrang.')] },
  { id: 'k-kueste', name: 'Küstenschutz', kurz: 'Deich, Sturmflut, Marsch', g: 'deich', regel: ['Deiche schützen das flache Land vor Sturmfluten.', 'Zum Meer hin sind Deiche flach, damit die Wellen auslaufen.', 'Salzwiesen vor dem Deich bremsen die Wellen.', 'Hinter dem Deich liegt die Marsch: flach und fruchtbar.'], fragen: [
    bild('deich', 'Tippe auf den Deich.', 'Deich', 'Er ist der hohe Erdwall mit Gras.'), bild('deich', 'Tippe auf die Salzwiese.', 'Salzwiese', 'Sie liegt vor dem Deich und wird manchmal überflutet.'),
    bild('deich', 'Wo liegt die Marsch?', 'Marsch', 'Die Marsch liegt geschützt hinter dem Deich.'), bild('deich', 'Wo liegt das Watt?', 'Watt', 'Das Watt liegt zwischen Meer und Salzwiese.'),
    ['Warum ist ein Deich zum Meer hin flach?', ['Damit die Wellen langsam auslaufen', 'Damit man besser rodeln kann', 'Damit er billiger ist', 'Damit Schiffe anlegen können'], 'An einer steilen Wand würden die Wellen den Deich zerstören.'],
    ['Wann entsteht eine Sturmflut?', ['Wenn starker Wind das Wasser bei Flut an die Küste drückt', 'Wenn es lange regnet', 'Bei jeder Ebbe', 'Wenn es windstill ist'], 'Besonders gefährlich ist es, wenn sie mit einer Springflut zusammenfällt.'],
    ['Warum weiden oft Schafe auf dem Deich?', ['Sie halten das Gras kurz und treten den Boden fest', 'Sie warnen vor Wellen', 'Sie fressen das Salz', 'Sie vertreiben Möwen'], 'So bleibt die Grasdecke dicht.'],
    ['Wozu dient ein Sperrwerk?', ['Es verschließt eine Flussmündung bei Sturmflut', 'Es erzeugt Wellen', 'Es fängt Fische', 'Es misst die Temperatur'], 'Ein Beispiel ist das Eidersperrwerk.']] },
  { id: 'k-nutzung', name: 'Wie Menschen die Nordsee nutzen', kurz: 'Fischerei, Häfen, Windkraft, Urlaub', regel: ['Wichtige Nutzungen: Fischerei, Schifffahrt, Windkraft, Öl und Gas, Tourismus.', 'Windparks im Meer heißen Offshore-Windparks.', 'Überfischung heißt: Es werden mehr Fische gefangen, als nachwachsen.', 'Tourismus bringt Arbeitsplätze, belastet aber auch die Natur.'], fragen: [
    ['Was bedeutet „offshore“ bei Windparks?', ['Sie stehen im Meer', 'Sie stehen auf Bergen', 'Sie sind ausgeschaltet', 'Sie stehen in Städten'], 'Auf dem Meer weht der Wind stärker und gleichmäßiger.'],
    ['Was ist Überfischung?', ['Es werden mehr Fische gefangen, als nachwachsen', 'Es gibt zu viele Fische', 'Fische schwimmen zu schnell', 'Fische werden zu groß'], 'Fangquoten sollen das verhindern.'],
    ['Welcher deutsche Hafen ist der größte?', ['Hamburg', 'Cuxhaven', 'Husum', 'Norderney'], 'Er liegt an der Elbe, etwa 100 km vom Meer entfernt.'],
    ['Was ist ein Nachteil von sehr viel Tourismus?', ['Mehr Müll und Verkehr', 'Mehr Arbeitsplätze', 'Mehr Geld für Hotels', 'Mehr Restaurants'], 'Die anderen Antworten sind eher Vorteile.'],
    ['Welches Tier wird mit Kuttern im Watt oft gefangen?', ['Die Nordseegarnele („Krabbe“)', 'Der Hai', 'Der Wal', 'Der Karpfen'], 'Die „Nordseekrabben“ sind eigentlich Garnelen.'],
    ['Was wird neben Wind noch als Energiequelle aus der Nordsee gewonnen?', ['Erdöl und Erdgas', 'Kohle', 'Holz', 'Uran'], 'Gefördert wird auf Plattformen, zum Beispiel vor Norwegen.']] } ] },

{ id: 'bio', name: 'Bio', farbe: '#ffc2d4', waechter: ['frosch', 'Froschkönig'], themen: [
  { id: 'b-klassen', name: 'Die fünf Wirbeltierklassen', kurz: 'Fische, Amphibien, Reptilien, Vögel, Säugetiere', regel: ['Alle Wirbeltiere haben ein Innenskelett mit Wirbelsäule.', 'Fische: Kiemen, Schuppen. Amphibien: feuchte Haut, Larven im Wasser. Reptilien: trockene Hornschuppen.', 'Vögel: Federn, Eier mit Kalkschale. Säugetiere: Haare, säugen ihre Jungen.', 'Gleichwarm sind nur Vögel und Säugetiere. Die anderen sind wechselwarm.'], fragen: [
    ['Was haben alle Wirbeltiere gemeinsam?', ['Eine Wirbelsäule', 'Vier Beine', 'Haare', 'Eine Lunge'], 'Schlangen haben keine Beine, Fische atmen mit Kiemen.'],
    ['Zu welcher Klasse gehört der Delfin?', ['Säugetiere', 'Fische', 'Reptilien', 'Amphibien'], 'Er atmet mit Lungen und säugt seine Jungen.'],
    ['Zu welcher Klasse gehört der Pinguin?', ['Vögel', 'Säugetiere', 'Fische', 'Reptilien'], 'Er hat Federn und legt Eier, auch wenn er nicht fliegen kann.'],
    ['Zu welcher Klasse gehört die Fledermaus?', ['Säugetiere', 'Vögel', 'Reptilien', 'Amphibien'], 'Sie hat Fell und säugt ihre Jungen.'],
    ['Zu welcher Klasse gehört der Feuersalamander?', ['Amphibien', 'Reptilien', 'Fische', 'Säugetiere'], 'Er hat eine feuchte Haut, und seine Larven leben im Wasser.'],
    ['Zu welcher Klasse gehört die Schildkröte?', ['Reptilien', 'Amphibien', 'Fische', 'Säugetiere'], 'Sie atmet mit Lungen und hat Hornschuppen.'],
    ['Welches Tier ist KEIN Wirbeltier?', ['Regenwurm', 'Aal', 'Maus', 'Ringelnatter'], 'Der Regenwurm hat kein Skelett.'],
    ['Welche Klassen sind gleichwarm?', ['Vögel und Säugetiere', 'Fische und Amphibien', 'Reptilien und Vögel', 'Alle fünf'], 'Ihre Körpertemperatur bleibt immer ungefähr gleich.'],
    tipp('Wie nennt man Tiere, deren Körpertemperatur von der Umgebung abhängt?', ['wechselwarm', 'wechselwarme tiere', 'wechselwarme'], 'Dazu gehören Fische, Amphibien und Reptilien.')] },
  { id: 'b-skelett', name: 'Säugetiere und Skelett', kurz: 'Knochen beschriften, Merkmale', g: 'skelett', regel: ['Die Wirbelsäule stützt den Körper und schützt das Rückenmark.', 'Der Schädel schützt das Gehirn, die Rippen schützen Herz und Lunge.', 'Säugetiere haben Haare, sind gleichwarm und säugen ihre Jungen.', 'Das Gebiss passt zur Nahrung: Raubtiere haben spitze Fangzähne und Reißzähne.'], fragen: [
    bild('skelett', 'Tippe auf die Wirbelsäule.', 'Wirbelsäule', 'Sie zieht sich vom Kopf bis zum Schwanz.'), bild('skelett', 'Tippe auf die Rippen.', 'Rippen', 'Sie schützen Herz und Lunge.'),
    bild('skelett', 'Welcher Knochen schützt das Gehirn?', 'Schädel', 'Das Gehirn liegt im Schädel.'), bild('skelett', 'Tippe auf die Schwanzwirbel.', 'Schwanzwirbel', 'Der Schwanz ist die Verlängerung der Wirbelsäule.'),
    bild('skelett', 'Tippe auf das Hinterbein.', 'Hinterbein', 'Mit den Hinterbeinen stößt sich der Hund ab.'),
    ['Was schützen die Rippen?', ['Herz und Lunge', 'Das Gehirn', 'Den Magen und den Darm', 'Das Rückenmark'], 'Zusammen mit dem Brustbein bilden sie den Brustkorb.'],
    ['Welches Merkmal haben nur Säugetiere?', ['Sie säugen ihre Jungen mit Milch', 'Sie atmen mit Lungen', 'Sie haben vier Beine', 'Sie sind gleichwarm'], 'Lungen haben auch Vögel und Reptilien.'],
    ['Woran erkennst du das Gebiss eines Raubtiers?', ['An langen Fangzähnen und Reißzähnen', 'An breiten Mahlzähnen ohne Eckzähne', 'Es hat keine Zähne', 'An Stoßzähnen'], 'Pflanzenfresser brauchen breite Backenzähne zum Zermahlen.'],
    ['Was liegt zwischen den einzelnen Wirbeln?', ['Bandscheiben', 'Muskelzellen', 'Rippen', 'Fettpolster'], 'Sie federn Stöße ab.']] },
  { id: 'b-fische', name: 'Fische', kurz: 'Flossen, Kiemen, Schwimmblase', g: 'fisch', regel: ['Fische atmen mit Kiemen: Sie nehmen Sauerstoff aus dem Wasser auf.', 'Die Schwanzflosse treibt an, die Rückenflosse hält aufrecht, Brust- und Bauchflossen steuern.', 'Mit der Schwimmblase können viele Fische im Wasser schweben.', 'Mit dem Seitenlinienorgan spüren sie Strömungen.'], fragen: [
    bild('fisch', 'Tippe auf die Schwanzflosse.', 'Schwanzflosse', 'Sie sorgt für den Antrieb.'), bild('fisch', 'Tippe auf die Rückenflosse.', 'Rückenflosse', 'Sie verhindert, dass der Fisch umkippt.'),
    bild('fisch', 'Tippe auf den Kiemendeckel.', 'Kiemendeckel', 'Darunter liegen die empfindlichen Kiemen.'), bild('fisch', 'Tippe auf die Seitenlinie.', 'Seitenlinie', 'Damit spürt der Fisch Bewegungen im Wasser.'),
    bild('fisch', 'Tippe auf die Brustflosse.', 'Brustflosse', 'Sie liegt direkt hinter dem Kiemendeckel.'), bild('fisch', 'Tippe auf die Afterflosse.', 'Afterflosse', 'Sie liegt unten, kurz vor dem Schwanz.'),
    ['Wozu dient die Schwimmblase?', ['Zum Schweben im Wasser', 'Zum Atmen', 'Zum Fressen', 'Zum Hören von Musik'], 'Der Fisch verändert die Gasmenge darin und damit seinen Auftrieb.'],
    ['Wie atmen Fische?', ['Mit Kiemen', 'Mit Lungen', 'Mit Flossen', 'Gar nicht'], 'Das Wasser strömt durch das Maul an den Kiemen vorbei.'],
    ['Wie heißen die Eier der Fische?', ['Rogen', 'Daunen', 'Kaulquappen', 'Schuppen'], 'Nach der Befruchtung im Wasser schlüpfen Larven.']] },
  { id: 'b-lurche', name: 'Amphibien und Reptilien', kurz: 'Frosch, Molch, Eidechse, Schlange', g: 'froschkreis', regel: ['Amphibien (Lurche): Frosch, Kröte, Molch, Salamander. Feuchte Haut, Eier im Wasser (Laich).', 'Reptilien (Kriechtiere): Eidechse, Schlange, Schildkröte, Krokodil. Trockene Haut mit Hornschuppen.', 'Die Entwicklung vom Ei über die Kaulquappe zum Frosch heißt Metamorphose.', 'Kaulquappen atmen mit Kiemen, erwachsene Frösche mit Lunge und Haut.'], fragen: [
    ordnen('Bringe die Entwicklung des Froschs in die richtige Reihenfolge.', ['Laich', 'Kaulquappe', 'Kaulquappe mit Beinen', 'Frosch'], 'Diese Verwandlung heißt Metamorphose.', 'froschkreis'),
    ['Wie heißt die Verwandlung von der Kaulquappe zum Frosch?', ['Metamorphose', 'Mumifizierung', 'Häutung', 'Winterschlaf'], 'Das Wort kommt aus dem Griechischen und bedeutet „Umgestaltung“.'],
    ['Womit atmen Kaulquappen?', ['Mit Kiemen', 'Mit Lungen', 'Mit der Schwimmblase', 'Mit dem Schwanz'], 'Erst der Frosch bekommt Lungen.'],
    ['Warum müssen Schlangen sich häuten?', ['Weil ihre Hornhaut nicht mitwächst', 'Weil ihnen zu warm ist', 'Weil sie alt sind', 'Weil sie sich tarnen'], 'Die alte Haut heißt Natternhemd.'],
    ['Zu welcher Klasse gehört die Zauneidechse?', ['Reptilien', 'Amphibien', 'Säugetiere', 'Fische'], 'Sie hat trockene Haut mit Hornschuppen.'],
    ['Warum sonnen sich Eidechsen?', ['Weil sie wechselwarm sind und Wärme brauchen', 'Damit sie braun werden', 'Um Eier auszubrüten', 'Um Wasser zu trinken'], 'Erst aufgewärmt können sie sich schnell bewegen.'],
    ['Wie heißen die Eier von Fröschen?', ['Laich', 'Gelege mit Kalkschale', 'Larven', 'Puppen'], 'Sie haben eine Gallerthülle und liegen im Wasser.'],
    ['Wohin legen Reptilien ihre Eier meistens?', ['An Land', 'Ins offene Meer', 'In Baumkronen', 'In Bäche'], 'Auch Meeresschildkröten kommen dafür an den Strand.']] },
  { id: 'b-voegel', name: 'Vögel', kurz: 'Federn, Knochen, Ei', regel: ['Vögel sind an das Fliegen angepasst: leichte, teils hohle Knochen, Federn, Flügel, Luftsäcke.', 'Schwungfedern tragen beim Fliegen, Daunen halten warm.', 'Der Schnabel passt zur Nahrung.', 'Vögel legen Eier mit Kalkschale und brüten sie aus.'], fragen: [
    ['Warum sind viele Vogelknochen hohl?', ['Damit der Vogel leicht ist', 'Damit er schwimmen kann', 'Damit er wächst', 'Damit er Wasser speichert'], 'Wenig Gewicht hilft beim Fliegen.'],
    ['Welche Federn halten besonders warm?', ['Daunen', 'Schwungfedern', 'Schwanzfedern', 'Schmuckfedern'], 'Sie liegen unter den Deckfedern und halten Luft fest.'],
    ['Wie nennt man Vögel, die das ganze Jahr hierbleiben?', ['Standvögel', 'Zugvögel', 'Wattvögel', 'Laufvögel'], 'Ein Beispiel ist der Haussperling.'],
    ['Welcher Vogel ist ein Zugvogel?', ['Rauchschwalbe', 'Haussperling', 'Amsel im Stadtpark', 'Waldkauz'], 'Sie überwintert in Afrika.'],
    ['Zu welcher Nahrung passt ein kräftiger Hakenschnabel?', ['Fleisch', 'Nektar', 'Kleine Samen', 'Algen'], 'Greifvögel zerreißen damit ihre Beute.'],
    ['Was ist das Eigelb für das Küken?', ['Nahrung', 'Eine Schutzhülle', 'Das Küken selbst', 'Ein Luftvorrat'], 'Das Küken entwickelt sich aus der Keimscheibe und ernährt sich vom Dotter.'],
    tipp('Wie heißen junge Enten und Gänse, die gleich nach dem Schlüpfen laufen können? Nestflüchter oder Nesthocker?', ['Nestflüchter'], 'Nesthocker wie die Amsel schlüpfen nackt und blind.')] } ] }
],
diktate: [
  { id: 'dk1', name: 'Der Drache am Fluss', kurz: 's, ss und ß', saetze: ['Am großen Fluss saß ein kleiner Drache.', 'Er wusste, dass das Wasser sehr kalt war.', 'Trotzdem ließ er seine Füße hineinhängen.', 'Plötzlich biss ihn ein Fisch in den Zeh.', 'Der Drache musste so laut lachen, dass alle Vögel aufflogen.'] },
  { id: 'dk2', name: 'Ein Tag am Meer', kurz: 'Doppelkonsonanten und ie', saetze: ['Im Sommer fahren wir immer an die Nordsee.', 'Die Wellen rollen schnell über den nassen Sand.', 'Mein Bruder sammelt am liebsten Muscheln.', 'Wir spielen Ball, bis die Sonne verschwindet.', 'Dann essen wir müde, aber zufrieden zu Abend.'] },
  { id: 'dk3', name: 'Die Mumie', kurz: 'Groß- und Kleinschreibung', saetze: ['Beim Graben im Sand entdeckten die Forscher etwas Besonderes.', 'Vor ihnen lag eine Treppe aus hellem Stein.', 'Das Öffnen der Tür dauerte den ganzen Morgen.', 'Im Inneren gab es nichts Lebendiges, aber viel Schönes.', 'Am Abend schrieben sie alles Wichtige auf.'] },
  { id: 'dk4', name: 'Regen in der Pause', kurz: 'Kommas setzen', saetze: ['Als es klingelte, rannten alle auf den Hof.', 'Lena blieb drinnen, weil es stark regnete.', 'Sie hoffte, dass der Regen bald aufhört.', 'Nachdem die Pause vorbei war, schien die Sonne.', 'Obwohl alle nass waren, hatten sie gute Laune.'] },
  { id: 'dk5', name: 'Nachts im Wald', kurz: 'Wörtliche Rede', saetze: ['Tim flüsterte: „Hast du das gehört?“', '„Das war nur eine Eule“, sagte Mia.', '„Komm schnell!“, rief er und lief los.', 'Mia lachte: „Du hast ja Angst!“'] }
],
uebersetzen: [
  { id: 'ue1', name: 'In den Ferien', kurz: 'Simple past', saetze: [['Letzten Sommer sind wir nach England gefahren.', ['Last summer we went to England.', 'We went to England last summer.', 'Last summer we drove to England.', 'Last summer we travelled to England.']], ['Das Wetter war schön.', ['The weather was nice.', 'The weather was good.', 'The weather was beautiful.', 'The weather was lovely.', 'The weather was great.']], ['Ich habe keine Haie gesehen.', ['I didn’t see any sharks.', 'I did not see sharks.', 'I saw no sharks.', 'I didn’t see sharks.']], ['Hast du Fisch gegessen?', ['Did you eat fish?', 'Did you have fish?', 'Did you eat any fish?']], ['Wir haben viele Fotos gemacht.', ['We took a lot of photos.', 'We took many photos.', 'We took lots of photos.', 'We took a lot of pictures.', 'We took many pictures.', 'We took lots of pictures.']]] },
  { id: 'ue2', name: 'Was gerade passiert', kurz: 'Present progressive und simple present', saetze: [['Schau! Der Hund schwimmt im See.', ['Look! The dog is swimming in the lake.']], ['Meine Schwester hört gerade Musik.', ['My sister is listening to music.', 'My sister is listening to music at the moment.', 'My sister is listening to music right now.', 'My sister is listening to music now.', 'At the moment my sister is listening to music.']], ['Er spielt jeden Montag Fußball.', ['He plays football every Monday.', 'Every Monday he plays football.', 'He plays soccer every Monday.']], ['Ich mag keinen Käse.', ['I don’t like cheese.']], ['Was machst du gerade?', ['What are you doing?', 'What are you doing right now?', 'What are you doing at the moment?', 'What are you doing now?']]] },
  { id: 'ue3', name: 'Pläne', kurz: 'going to und will', saetze: [['Ich werde morgen meine Oma besuchen. (Plan)', ['I’m going to visit my grandma tomorrow.', 'Tomorrow I’m going to visit my grandma.', 'I’m going to visit my grandmother tomorrow.', 'I’m going to visit my granny tomorrow.']], ['Ich glaube, es wird schneien.', ['I think it will snow.', 'I think it’s going to snow.']], ['Wir werden nicht zu spät kommen.', ['We won’t be late.', 'We aren’t going to be late.']], ['Wirst du mir helfen?', ['Will you help me?', 'Are you going to help me?']]] },
  { id: 'ue4', name: 'Schon erlebt?', kurz: 'Present perfect', saetze: [['Ich habe meinen Schlüssel verloren.', ['I’ve lost my key.']], ['Warst du schon einmal in London?', ['Have you ever been to London?', 'Have you been to London?', 'Have you been to London before?']], ['Sie hat ihre Hausaufgaben schon gemacht.', ['She has already done her homework.', 'She has done her homework already.']], ['Wir haben noch nicht gegessen.', ['We haven’t eaten yet.', 'We have not eaten yet.']]] }
],
schreiben: [
  { id: 'fr1', fach: 'Deutsch', name: 'Velvors schlechter Tag', f: 'Erzähle eine Geschichte: Velvor wacht auf und kann kein Feuer mehr spucken. Was passiert?', min: 60, check: ['Einleitung, Hauptteil und Schluss sind da', 'Alles steht im Präteritum', 'Mindestens einmal kommt wörtliche Rede vor', 'Satzanfänge wechseln ab', 'das/dass und Kommas noch einmal geprüft'] },
  { id: 'fr2', fach: 'Deutsch', name: 'Ein Tier beschreiben', f: 'Beschreibe ein Tier so genau, dass andere es erraten können. Nenne den Namen nicht.', min: 50, check: ['Alles steht im Präsens', 'Reihenfolge: erst der ganze Körper, dann Einzelheiten', 'Genaue Adjektive statt „schön“ oder „groß“', 'Keine eigene Meinung'] },
  { id: 'fr3', fach: 'Englisch', name: 'My last weekend', f: 'Write about your last weekend. What did you do? Who was with you?', min: 50, check: ['Verbs in the simple past', 'At least one negative sentence with didn’t', 'Linking words: first, then, after that', 'He/she/it checked'] },
  { id: 'fr4', fach: 'Englisch', name: 'A message to a friend', f: 'Write to a friend in England. Tell them about your plans for the holidays.', min: 50, check: ['going to for plans', 'At least two questions to your friend', 'Greeting and ending', 'Days and months with a capital letter'] }
],
vokabeln: BASIS.faecher.find(f => f.id === 'englisch').themen.find(t => t.id === 'e-woerter').karten.map(([d, e]) => [e, d]) };
}
