// Kapitel nach dem hessischen Lehrplan G9, Jahrgangsstufe 6, und dem Stand von Amys Klasse.
// t = Level-ids des Kapitels (leer = kommt bald). jetzt = Kapitel, das die Klasse gerade hat (zählt ab 0).
// Neue Themen für bisher leere Kapitel stehen unten in NEU.
{
const tipp = (f, l, e, mehr) => ({ a: 'tipp', f, l: [].concat(l), e, ...mehr });
const ordnen = (f, l, e) => ({ a: 'ordnen', f, l, e });

const NEU = {
mathe: [
  { id: 'm-daten', name: 'Daten und Häufigkeiten', kurz: 'Relative Häufigkeit, Mittelwert, Chancen', regel: ['Absolute Häufigkeit: wie oft etwas vorkommt, zum Beispiel 5 Kinder.', 'Relative Häufigkeit: Anzahl geteilt durch alle, zum Beispiel 5 von 25 = 5/25 = 1/5 = 20 %.', 'Mittelwert (Durchschnitt): alle Werte addieren und durch ihre Anzahl teilen.', 'Gewinnchance: günstige Fälle durch alle möglichen Fälle.'], fragen: [
    ['In einer Klasse mit 25 Kindern haben 5 einen Hund. Wie groß ist die relative Häufigkeit?', ['1/5', '5', '1/25', '5/20'], '5 von 25 = 5/25 = 1/5, also 20 %.'],
    ['Was ist der Mittelwert von 2, 4 und 9?', ['5', '4', '15', '3'], '(2 + 4 + 9) : 3 = 15 : 3 = 5.'],
    ['Ein Würfel wird 60-mal geworfen. Wie oft erwartest du ungefähr eine 6?', ['10', '6', '60', '1'], 'Jede Zahl hat die Chance 1/6. 60 : 6 = 10. Genau 10 werden es aber selten.'],
    ['Wie viel Prozent sind 12 von 48?', ['25 %', '12 %', '36 %', '4 %'], '12/48 = 1/4 = 25 %.'],
    ['Welche Gewinnchance ist am größten?', ['3 von 10', '1 von 4', '2 von 9'], '3/10 = 30 %, 1/4 = 25 %, 2/9 ist ungefähr 22 %.'],
    ['Wofür eignet sich ein Säulendiagramm besonders?', ['Um Häufigkeiten zu vergleichen', 'Um einen Winkel zu messen', 'Um einen Bruch zu kürzen'], 'Die Höhe der Säulen zeigt auf einen Blick, was öfter vorkommt.'],
    tipp('Lea hat die Noten 2, 3, 1 und 2. Wie ist ihr Durchschnitt?', ['2'], '(2 + 3 + 1 + 2) : 4 = 8 : 4 = 2.'),
    tipp('Wie groß ist die Chance, eine gerade Zahl zu würfeln? Schreibe als gekürzten Bruch.', ['1/2'], '2, 4 und 6: 3 von 6 = 3/6 = 1/2.')] },
  { id: 'm-flaeche', name: 'Flächen und Körper', kurz: 'Flächeninhalt, Umfang, Volumen', regel: ['Rechteck: Flächeninhalt A = a · b, Umfang u = 2 · a + 2 · b.', 'Quader: Volumen V = a · b · c. Würfel: V = a · a · a.', '1 m² = 100 dm² = 10 000 cm². 1 cm² = 100 mm².', '1 dm³ = 1 Liter. 1 cm³ = 1 Milliliter.'], fragen: [
    ['Ein Rechteck ist 6 cm lang und 4 cm breit. Wie groß ist sein Flächeninhalt?', ['24 cm²', '20 cm²', '10 cm²', '24 cm'], '6 · 4 = 24. Flächen misst man in cm².'],
    ['Wie groß ist der Umfang dieses Rechtecks (6 cm lang, 4 cm breit)?', ['20 cm', '24 cm', '10 cm', '20 cm²'], '2 · 6 + 2 · 4 = 20 cm. Der Umfang ist eine Länge.'],
    ['Ein Würfel hat die Kantenlänge 3 cm. Wie groß ist sein Volumen?', ['27 cm³', '9 cm³', '18 cm³', '27 cm²'], '3 · 3 · 3 = 27 cm³.'],
    ['Wie viele cm² sind 1 m²?', ['10 000', '100', '1000', '100 000'], '1 m² = 100 cm · 100 cm = 10 000 cm².'],
    ['Wie viel passt in 1 dm³?', ['1 Liter', '10 Liter', '100 Liter', '0,1 Liter'], '1 dm³ ist ein Würfel mit 10 cm Kante: genau 1 Liter.'],
    ['Warum heißt die Einheit „Quadratzentimeter“?', ['Man zählt, wie viele Quadrate mit 1 cm Seitenlänge hineinpassen', 'Weil man zwei Seiten addiert', 'Weil alle Flächen quadratisch sind'], 'a · b sagt, wie viele 1-cm-Quadrate in Reihen nebeneinanderpassen.'],
    ['Welche Oberfläche hat ein Würfel mit 2 cm Kantenlänge?', ['24 cm²', '8 cm²', '12 cm²', '16 cm²'], '6 Flächen mit je 2 · 2 = 4 cm²: 6 · 4 = 24 cm².'],
    tipp('Ein Quader ist 5 cm lang, 2 cm breit und 3 cm hoch. Wie viele cm³ ist sein Volumen?', ['30', '30 cm³', '30cm³'], '5 · 2 · 3 = 30 cm³.')] }],
deutsch: [
  { id: 'd-wortarten', name: 'Wortarten und Wortbildung', kurz: 'Nomen, Verb, Adjektiv, Pronomen und mehr', regel: ['Nomen: Artikel davor möglich, großgeschrieben. Verben: lassen sich konjugieren (ich gehe, du gehst).', 'Adjektive beschreiben und lassen sich steigern (gut, besser, am besten).', 'Pronomen stehen für ein Nomen (sie, er, es). Präpositionen zeigen Verhältnisse (auf, unter, mit).', 'Konjunktionen verbinden Wörter oder Sätze (und, weil, dass). Adverbien sagen wann, wo oder wie (morgen, dort, gern).'], fragen: [
    ['„Wir gehen morgen ins Kino.“ Welche Wortart ist „morgen“?', ['Adverb', 'Nomen', 'Verb', 'Adjektiv'], '„morgen“ sagt, wann. Es ist klein und verändert sich nicht.'],
    ['„Sie liest ein spannendes Buch.“ Welche Wortart ist „spannendes“?', ['Adjektiv', 'Adverb', 'Verb', 'Nomen'], 'Es beschreibt das Nomen „Buch“.'],
    ['„Lisa ruft an. Sie ist krank.“ Welche Wortart ist „Sie“?', ['Personalpronomen', 'Nomen', 'Präposition', 'Konjunktion'], 'Es steht für „Lisa“.'],
    ['„Ich bleibe drinnen, weil es regnet.“ Welche Wortart ist „weil“?', ['Konjunktion', 'Präposition', 'Adverb', 'Pronomen'], '„weil“ verbindet zwei Sätze.'],
    ['„Die Katze sitzt unter dem Tisch.“ Welche Wortart ist „unter“?', ['Präposition', 'Konjunktion', 'Adverb', 'Adjektiv'], 'Präpositionen zeigen, wie Dinge zueinander stehen.'],
    ['Welches Wort ist KEIN zusammengesetztes Nomen?', ['Freundschaft', 'Haustür', 'Schulbus', 'Regenschirm'], 'Freundschaft = Freund + Nachsilbe -schaft. Die anderen bestehen aus zwei Wörtern.'],
    ['Welches Wort gehört NICHT zum Wortfeld „sprechen“?', ['laufen', 'flüstern', 'rufen', 'murmeln'], 'Ein Wortfeld sammelt Wörter mit ähnlicher Bedeutung.'],
    ['Was ist eine Metapher?', ['Ein Ausdruck mit übertragener Bedeutung, z. B. „Sie hat ein Herz aus Gold“', 'Ein Wort, das sich reimt', 'Ein besonders langes Wort'], 'Das Herz ist nicht wirklich aus Gold. Gemeint ist: Sie ist sehr gütig.'],
    tipp('Wie heißt die höchste Steigerung von „gut“? (am …)', ['am besten', 'besten'], 'gut – besser – am besten.')] },
  { id: 'd-sage', name: 'Sagen', kurz: 'Wahrer Kern, Helden, Ortssagen', regel: ['Sagen wurden lange mündlich weitererzählt.', 'Sie haben oft einen wahren Kern: einen echten Ort, eine echte Person oder ein echtes Ereignis.', 'Dazu kommen fantastische Dinge, zum Beispiel Riesen oder Götter.', 'Heldensagen erzählen von Helden wie Odysseus. Ortssagen erklären, wie ein Ort oder Name entstand.'], fragen: [
    ['Was unterscheidet eine Sage von einem Märchen?', ['Sie hat oft einen wahren Kern, zum Beispiel einen echten Ort', 'Sie beginnt mit „Es war einmal“', 'In ihr sprechen nur Tiere', 'Sie ist immer lustig'], 'Märchen bleiben bei Ort und Zeit unbestimmt.'],
    ['Wie wurden Sagen früher weitergegeben?', ['Sie wurden mündlich weitererzählt', 'Sie standen in der Zeitung', 'Sie wurden im Theater erfunden'], 'Erst später schrieb man sie auf.'],
    ['Welcher Held kämpfte in der griechischen Sage gegen den Zyklopen Polyphem?', ['Odysseus', 'Herakles', 'Perseus', 'Achill'], 'Odysseus blendete den einäugigen Riesen und entkam.'],
    ['Was ist eine Ortssage?', ['Eine Sage, die erklärt, wie ein Ort oder Name entstand', 'Eine Sage nur über Tiere', 'Eine Sage ohne Ort'], 'Viele Burgen, Felsen und Seen haben eine eigene Sage.'],
    ['Ein Fuchs überlistet einen Raben, am Ende steht eine Lehre. Welche Textsorte ist das?', ['Fabel', 'Sage', 'Märchen', 'Bericht'], 'Sprechende Tiere und eine Lehre: typisch Fabel.'],
    ['Was ist typisch für Märchen?', ['Ort und Zeit bleiben unbestimmt', 'Es gibt genaue Jahreszahlen', 'Es spielt immer in Athen', 'Es hat keinen Helden'], '„Es war einmal …“ sagt nicht, wann und wo.']] },
  { id: 'd-bericht', name: 'Berichten und Beschreiben', kurz: 'W-Fragen, Zeitform, sachlich schreiben', regel: ['Bericht: Er beantwortet die W-Fragen (Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen?).', 'Ein Bericht steht im Präteritum, ist sachlich und enthält keine eigene Meinung.', 'Beschreibung: im Präsens, mit genauen Adjektiven, in einer sinnvollen Reihenfolge.', 'Erlebniserzählung: spannend, mit Gefühlen und wörtlicher Rede.'], fragen: [
    ['In welcher Zeitform schreibt man einen Bericht?', ['Präteritum', 'Präsens', 'Futur I', 'Plusquamperfekt'], 'Ein Bericht erzählt, was geschah.'],
    ['Was gehört NICHT in einen Unfallbericht?', ['„Das war voll schlimm!“', 'Die Uhrzeit', 'Der Ort', 'Wer beteiligt war'], 'Gefühle und Meinungen bleiben draußen.'],
    ['Welche Fragen beantwortet die Einleitung eines Berichts?', ['Wer? Was? Wann? Wo?', 'Was denkst du darüber?', 'Wie geht es weiter?'], 'Der Leser soll sofort das Wichtigste wissen.'],
    ['In welcher Zeitform schreibt man eine Beschreibung?', ['Präsens', 'Präteritum', 'Plusquamperfekt'], 'Man beschreibt, wie etwas ist oder wie man etwas macht.'],
    ['Was macht eine Erlebniserzählung anders als ein Bericht?', ['Sie ist spannend, mit Gefühlen und wörtlicher Rede', 'Sie ist möglichst kurz und sachlich', 'Sie besteht nur aus Stichpunkten'], 'Die Erzählung will unterhalten, der Bericht informieren.'],
    ordnen('Bringe den Bericht in die richtige Reihenfolge.', ['Am Montag um 8 Uhr stießen zwei Radfahrer zusammen.', 'Ein Radfahrer bog ohne Handzeichen ab.', 'Ein Junge stürzte und verletzte sich am Knie.', 'Ein Krankenwagen brachte ihn ins Krankenhaus.'], 'Erst die W-Fragen, dann der Ablauf, am Ende die Folgen.')] }],
englisch: [
  { id: 'e-pastprog', name: 'Past progressive', kurz: 'was/were + -ing', regel: ['Bildung: was/were + Verb mit -ing. I was reading. They were playing.', 'Es zeigt, dass etwas gerade im Gange war.', 'Oft wird es von etwas unterbrochen: I was watching TV when the phone rang.', 'while + past progressive: While we were having dinner, …'], fragen: [
    ['I ___ TV when the phone rang.', ['was watching', 'watched', 'am watching', 'were watching'], 'Das Fernsehen lief schon, dann klingelte es.'],
    ['While we ___ dinner, the lights went out.', ['were having', 'had', 'have', 'are having'], 'Nach while steht meist das past progressive.'],
    ['She was reading when her brother ___ in.', ['came', 'was coming', 'comes', 'come'], 'Die Unterbrechung steht im simple past.'],
    ['___ you sleeping when I called?', ['Were', 'Did', 'Was', 'Are'], 'Frage: Were + you + -ing.'],
    ['Wie bildet man das past progressive?', ['was/were + Verb mit -ing', 'had + 3. Form', 'did + Grundform', 'will + Grundform'], 'Wie das present progressive, nur mit was/were.'],
    tipp('Setze ein: „It ___ raining when we left.“ (was oder were)', ['was'], 'it → was.'),
    tipp('Setze ein: „We ___ walking home.“ (was oder were)', ['were'], 'we → were.')] },
  { id: 'e-adverb', name: 'Adjektiv oder Adverb?', kurz: 'careful oder carefully', regel: ['Ein Adjektiv beschreibt ein Nomen: a careful driver.', 'Ein Adverb der Art und Weise beschreibt ein Verb: He drives carefully.', 'Bildung: Adjektiv + -ly. Aus y wird -ily: happy → happily.', 'Ausnahmen: good → well, fast → fast, hard → hard. Achtung: hardly heißt „kaum“.'], fragen: [
    ['He drives very ___.', ['carefully', 'careful', 'carefuly', 'care'], 'Es beschreibt, WIE er fährt: Adverb.'],
    ['She is a ___ singer.', ['good', 'well', 'goodly', 'best'], 'Es beschreibt das Nomen singer: Adjektiv.'],
    ['She sings very ___.', ['well', 'good', 'goodly', 'best'], 'Das Adverb von good heißt well.'],
    ['Welches Adverb von „happy“ ist richtig geschrieben?', ['happily', 'happyly', 'happly', 'happiely'], 'Aus y wird -ily.'],
    ['He works ___ (hart).', ['hard', 'hardly', 'hardy', 'harder'], 'hard bleibt hard. hardly heißt „kaum“.'],
    ['The dog ran ___ (schnell) across the garden.', ['fast', 'fastly', 'faster', 'fasting'], 'fast bleibt als Adverb gleich.'],
    tipp('Wie heißt das Adverb von „quick“?', ['quickly'], 'quick → quickly.')] },
  { id: 'e-relativ', name: 'Relativsätze', kurz: 'who, which, that', regel: ['who für Personen: the girl who lives next door.', 'which für Dinge und Tiere: the bike which I got.', 'that geht für beides.', 'Ist das Relativpronomen Objekt, kann es wegfallen: the film (which) we saw. Das heißt contact clause.'], fragen: [
    ['The girl ___ lives next door is my friend.', ['who', 'which', 'what', 'where'], 'Das Mädchen ist eine Person: who.'],
    ['The bike ___ I got for my birthday is red.', ['which', 'who', 'where', 'what'], 'Das Fahrrad ist ein Ding: which.'],
    ['This is the bus ___ goes to the station.', ['that', 'who', 'where', 'what'], 'that geht für Dinge und Personen.'],
    ['In welchem Satz kann das Relativpronomen wegfallen?', ['The film which we saw was great.', 'The boy who helped me is nice.', 'The car which hit the tree was red.'], 'Hier ist which Objekt (we saw the film). Dann geht: The film we saw …'],
    ['Wofür benutzt man „who“?', ['Für Personen', 'Für Dinge', 'Für Orte', 'Für Zeiten'], 'who = wer, für Menschen.'],
    tipp('Setze ein: „I have a friend ___ speaks French.“ (who oder which)', ['who', 'that'], 'Ein Freund ist eine Person.')] }],
geschichte: [
  { id: 'g-einf', name: 'Wie wir Geschichte erforschen', kurz: 'Quellen, Zeitrechnung, Epochen', g: 'zeitstrahl', regel: ['Quellen sind alles, woraus wir etwas über früher erfahren: Gegenstände, Texte, Bilder, Erzählungen.', 'Sachquellen sind Überreste wie Werkzeuge oder Gebäude. Textquellen sind schriftliche Zeugnisse.', 'Wir zählen die Jahre ab Christi Geburt: vor Christus (v. Chr.) und nach Christus (n. Chr.).', 'Epochen: Urgeschichte, Antike, Mittelalter, Neuzeit.'], fragen: [
    ['Was ist eine historische Quelle?', ['Alles, woraus wir etwas über die Vergangenheit erfahren', 'Nur alte Bücher', 'Ein Brunnen aus der Steinzeit', 'Ein heutiges Schulbuch'], 'Auch ein Topf oder ein Foto kann eine Quelle sein.'],
    ['Ein alter Topf wird ausgegraben. Was für eine Quelle ist das?', ['Eine Sachquelle', 'Eine Textquelle', 'Eine Bildquelle'], 'Gegenstände sind Sachquellen.'],
    ['Was bedeutet „v. Chr.“?', ['vor Christi Geburt', 'vor der Chronik', 'vom Christentum'], 'Davor zählt man die Jahre rückwärts.'],
    ['Was war früher: 500 v. Chr. oder 300 v. Chr.?', ['500 v. Chr.', '300 v. Chr.', 'Beides gleichzeitig'], 'Vor Christus gilt: Je größer die Zahl, desto länger ist es her.'],
    ['In welchem Jahrhundert liegt das Jahr 1492?', ['15. Jahrhundert', '14. Jahrhundert', '16. Jahrhundert'], 'Die Jahre 1401 bis 1500 bilden das 15. Jahrhundert.'],
    ['In welchem Jahrhundert leben wir?', ['21. Jahrhundert', '20. Jahrhundert', '2. Jahrhundert'], 'Seit 2001 läuft das 21. Jahrhundert.'],
    ordnen('Bringe die Epochen in die richtige Reihenfolge.', ['Urgeschichte', 'Antike', 'Mittelalter', 'Neuzeit'], 'Zu Ägypten, Griechenland und Rom sagt man Antike.')] }],
erdkunde: [
  { id: 'k-europa', name: 'Europa im Überblick', kurz: 'Länder, Hauptstädte, Meere, Klima', regel: ['Europa grenzt an den Atlantik, das Nordpolarmeer und das Mittelmeer. Nebenmeere sind z. B. Nordsee und Ostsee.', 'Das Uralgebirge gilt als Grenze zwischen Europa und Asien.', 'Im Westen herrscht Seeklima: milde Winter, kühle Sommer, viel Regen.', 'Je weiter nach Osten, desto mehr Landklima: kalte Winter, heiße Sommer. Am Mittelmeer: heiße, trockene Sommer.'], fragen: [
    ['Welches Gebirge gilt als Grenze zwischen Europa und Asien?', ['Ural', 'Alpen', 'Pyrenäen', 'Karpaten'], 'Der Ural liegt in Russland.'],
    ['Was ist die Hauptstadt von Frankreich?', ['Paris', 'Lyon', 'Marseille', 'Brüssel'], 'Brüssel ist die Hauptstadt Belgiens.'],
    ['Was ist die Hauptstadt von Polen?', ['Warschau', 'Krakau', 'Prag', 'Danzig'], 'Warschau liegt an der Weichsel.'],
    ['Was ist die Hauptstadt von Tschechien?', ['Prag', 'Brünn', 'Wien', 'Budapest'], 'Wien ist die Hauptstadt Österreichs, Budapest die Ungarns.'],
    ['Was ist die Hauptstadt von Spanien?', ['Madrid', 'Barcelona', 'Sevilla', 'Lissabon'], 'Lissabon ist die Hauptstadt Portugals.'],
    ['Welches Meer liegt zwischen Europa und Afrika?', ['Mittelmeer', 'Ostsee', 'Nordsee', 'Schwarzes Meer'], 'An der engsten Stelle, bei Gibraltar, sind es nur etwa 14 km.'],
    ['Wie ist das Klima in Westeuropa, zum Beispiel in Irland?', ['Mild und feucht: Seeklima', 'Sehr kalte Winter und heiße Sommer', 'Das ganze Jahr heiß und trocken'], 'Der Atlantik gleicht die Temperaturen aus.'],
    ['Warum sind die Winter in Moskau viel kälter als in London?', ['Moskau liegt weit weg vom Meer, das im Winter Wärme abgibt', 'Moskau liegt hoch in den Bergen', 'In Moskau scheint im Winter nie die Sonne'], 'Das Meer speichert Sommerwärme und gibt sie im Winter ab.'],
    ['Welcher ist der längste Fluss Europas?', ['Wolga', 'Donau', 'Rhein', 'Elbe'], 'Die Wolga fließt durch Russland ins Kaspische Meer.']] }],
geschichte2: [
  { id: 'g-rom1', name: 'Rom: Gründung und Republik', kurz: 'Romulus, Patrizier, Senat, Konsuln', regel: ['Der Sage nach gründete Romulus die Stadt Rom im Jahr 753 v. Chr. Er und sein Zwillingsbruder Remus sollen von einer Wölfin gesäugt worden sein.', 'Zuerst herrschten Könige. Um 509 v. Chr. vertrieben die Römer ihren König, und Rom wurde eine Republik.', 'In der Republik regierten jedes Jahr zwei gewählte Konsuln, beraten vom Senat.', 'Die reichen Familien hießen Patrizier, das einfache Volk Plebejer. Die Plebejer erkämpften sich nach und nach mehr Rechte.'], fragen: [
    ['Wer soll Rom der Sage nach gegründet haben?', ['Romulus', 'Caesar', 'Augustus', 'Odysseus'], 'Laut Sage im Jahr 753 v. Chr.'],
    ['Welches Tier soll Romulus und Remus gesäugt haben?', ['Eine Wölfin', 'Eine Bärin', 'Eine Ziege', 'Eine Löwin'], 'Die Wölfin ist bis heute ein Wahrzeichen Roms.'],
    ['Was bedeutet „Republik“?', ['Der Staat ist eine Sache des Volkes, es gibt keinen König', 'Ein Kaiser herrscht allein', 'Die Priester regieren'], 'res publica heißt „öffentliche Sache“.'],
    ['Wie viele Konsuln regierten gleichzeitig?', ['Zwei', 'Einer', 'Zehn', 'Hundert'], 'Zwei Konsuln für ein Jahr: So konnte keiner allein zu mächtig werden.'],
    ['Wer waren die Plebejer?', ['Das einfache Volk', 'Die reichen Adelsfamilien', 'Die Sklaven', 'Die Priester'], 'Die Adelsfamilien hießen Patrizier.'],
    ['Wie hieß die Versammlung erfahrener Männer, die die Konsuln beriet?', ['Senat', 'Polis', 'Pharao', 'Forum'], 'Das Forum war der Marktplatz und Mittelpunkt der Stadt.'],
    ['Welcher Feldherr aus Karthago zog mit Elefanten über die Alpen gegen Rom?', ['Hannibal', 'Alexander', 'Perikles', 'Spartacus'], 'Das war im Zweiten Punischen Krieg, 218 v. Chr. Am Ende siegte Rom.'],
    tipp('In welchem Jahr wurde Rom der Sage nach gegründet? (nur die Zahl)', ['753'], 'Merkspruch: „Sieben, fünf, drei – Rom schlüpft aus dem Ei.“')] },
  { id: 'g-rom2', name: 'Rom: Kaiserzeit und Ende', kurz: 'Caesar, Augustus, Limes, 476', regel: ['Julius Caesar wurde sehr mächtig und 44 v. Chr. im Senat ermordet.', 'Sein Großneffe Augustus wurde der erste römische Kaiser. Damit endete die Republik.', 'Das Reich reichte rund ums Mittelmeer. Der Limes schützte die Grenze in Germanien, auch durch Hessen (Saalburg).', 'Römische Straßen, Städte, Bäder und die lateinische Sprache verbreiteten sich: Romanisierung. 476 n. Chr. endete das Weströmische Reich.'], fragen: [
    ['Was geschah 44 v. Chr. mit Julius Caesar?', ['Er wurde im Senat ermordet', 'Er wurde zum Pharao gekrönt', 'Er gründete Rom', 'Er überquerte die Alpen mit Elefanten'], 'Senatoren fürchteten, dass er König werden wollte.'],
    ['Wer war der erste römische Kaiser?', ['Augustus', 'Caesar', 'Nero', 'Romulus'], 'Caesar war nie Kaiser, sein Name wurde aber zum Titel („Kaiser“).'],
    ['Was war der Limes?', ['Ein befestigter Grenzwall des Römischen Reiches', 'Ein römisches Bad', 'Ein Gott der Römer', 'Ein Wagenrennen'], 'In Hessen kann man das nachgebaute Kastell Saalburg besuchen.'],
    ['Was ist ein Aquädukt?', ['Eine Wasserleitung, oft auf hohen Bögen', 'Ein Theater', 'Ein Kriegsschiff', 'Ein Tempel für Jupiter'], 'So kam frisches Wasser in die Städte, für Brunnen und Bäder.'],
    ['Was bedeutet „Romanisierung“?', ['Andere Völker übernahmen römische Sprache und Lebensweise', 'Rom wurde zerstört', 'Die Römer lernten Griechisch', 'Rom bekam einen König'], 'Darum stecken in vielen Sprachen lateinische Wörter, auch im Deutschen: Mauer von murus.'],
    ['Wann endete das Weströmische Reich?', ['476 n. Chr.', '753 v. Chr.', '44 v. Chr.', '1492'], 'Ein germanischer Heerführer setzte den letzten Kaiser ab.'],
    ['Welche Religion wurde im Römischen Reich später zur Staatsreligion?', ['Das Christentum', 'Der Glaube an Re und Osiris', 'Der Buddhismus'], 'Zuerst wurden Christen verfolgt, Ende des 4. Jahrhunderts wurde ihr Glaube Staatsreligion.'],
    ordnen('Bringe in die richtige Reihenfolge.', ['Gründung Roms (Sage)', 'Rom wird Republik', 'Caesar wird ermordet', 'Ende des Weströmischen Reiches'], '753 v. Chr., um 509 v. Chr., 44 v. Chr., 476 n. Chr.')] }],
englisch2: [
  { id: 'e-some', name: 'some und any', kurz: 'some, any, no und ihre Zusammensetzungen', regel: ['some steht in bejahten Sätzen: I have some apples.', 'any steht in Fragen und verneinten Sätzen: Have you got any apples? I haven’t got any.', 'Bei Angeboten und Bitten steht some: Would you like some tea?', 'Genauso: somebody, anybody, nobody, something, anything, nothing.'], fragen: [
    ['I’ve got ___ sweets. Do you want one?', ['some', 'any', 'no one', 'anything'], 'Bejahter Satz: some.'],
    ['Have you got ___ brothers or sisters?', ['any', 'some', 'nobody', 'something'], 'In Fragen steht meist any.'],
    ['There isn’t ___ milk in the fridge.', ['any', 'some', 'no', 'nothing'], 'Verneinung mit not: any. Ohne not ginge: There is no milk.'],
    ['Would you like ___ cake?', ['some', 'any', 'nothing', 'anybody'], 'Angebote mit some, weil man ein Ja erwartet.'],
    ['I can’t find my keys ___.', ['anywhere', 'somewhere', 'nowhere', 'everywhere'], 'Verneinung mit can’t: anywhere.'],
    ['Is there ___ at home?', ['anybody', 'somebody', 'nobody', 'something'], 'Frage nach einer Person: anybody.'],
    tipp('Setze ein: „___ knocked at the door, but I didn’t see who.“ (somebody oder anybody)', ['somebody', 'someone'], 'Bejahter Satz: somebody.')] },
  { id: 'e-modal', name: 'Hilfsverben', kurz: 'could, have to, must, might, be able to', regel: ['could = konnte (oder: könnte). Für die Zukunft: will be able to.', 'have to = müssen. don’t have to = nicht müssen.', 'mustn’t = nicht dürfen. Das ist eine Falle: mustn’t heißt nicht „nicht müssen“!', 'might = vielleicht: It might rain. Shall I …? = Soll ich …?'], fragen: [
    ['When I was five, I ___ swim.', ['could', 'can', 'have to', 'might'], 'Fähigkeit in der Vergangenheit: could.'],
    ['You ___ use your phone during the test. It’s forbidden!', ['mustn’t', 'don’t have to', 'might', 'could'], 'Verboten = mustn’t.'],
    ['It’s Saturday. I ___ get up early.', ['don’t have to', 'mustn’t', 'can’t to', 'haven’t'], 'Ich muss nicht, darf aber: don’t have to.'],
    ['Take an umbrella. It ___ rain later.', ['might', 'must', 'has to', 'could to'], 'Vielleicht: might.'],
    ['___ I open the window?', ['Shall', 'Will', 'Do', 'Have'], 'Angebot: Shall I …?'],
    ['Next year I ___ drive a car. (können)', ['won’t be able to', 'can’t', 'couldn’t', 'mustn’t'], 'Für die Zukunft: will be able to, verneint won’t be able to.'],
    tipp('Setze ein: „She ___ to wear a school uniform.“ (muss)', ['has'], 'he/she/it: has to.')] }],
erdkunde2: [
  { id: 'k-wirtschaft', name: 'Wirtschaft und Verkehr in Europa', kurz: 'Tourismus, Landwirtschaft, Rohstoffe, Verkehr', regel: ['Am Mittelmeer wachsen Oliven, Zitrusfrüchte und Wein. Im trockenen Sommer muss oft bewässert werden.', 'Viele Menschen machen Urlaub am Mittelmeer und in den Alpen. Massentourismus bringt Geld und Arbeit, aber auch Müll, Verkehr und Wassermangel.', 'Im Norden (Schweden, Finnland) ist Holz ein wichtiger Rohstoff. Unter der Nordsee liegen Erdöl und Erdgas.', 'Fossile Rohstoffe sind endlich. Wind, Sonne und Wasser sind erneuerbare Energien.'], fragen: [
    ['Welche Früchte sind typisch für die Landwirtschaft am Mittelmeer?', ['Oliven und Zitronen', 'Kartoffeln und Rüben', 'Bananen und Kakao', 'Roggen und Hafer'], 'Sie vertragen heiße, trockene Sommer.'],
    ['Warum müssen viele Felder am Mittelmeer bewässert werden?', ['Weil es im Sommer kaum regnet', 'Weil es zu viel regnet', 'Weil der Boden gefroren ist'], 'Mittelmeerklima: heiße, trockene Sommer, milde, feuchte Winter.'],
    ['Was ist ein Nachteil von Massentourismus?', ['Viel Müll, Verkehr und Wasserverbrauch', 'Mehr Arbeitsplätze', 'Mehr Einnahmen für Hotels'], 'Die anderen beiden sind Vorteile.'],
    ['Wodurch fahren Züge zwischen Frankreich und England?', ['Durch einen Tunnel unter dem Ärmelkanal', 'Über eine Brücke über die Nordsee', 'Gar nicht, es gibt nur Fähren'], 'Der Eurotunnel wurde 1994 eröffnet.'],
    ['Welcher Rohstoff ist in Schweden und Finnland besonders wichtig?', ['Holz', 'Baumwolle', 'Kaffee', 'Kakao'], 'Dort gibt es riesige Nadelwälder.'],
    ['Was ist eine erneuerbare Energie?', ['Windkraft', 'Erdöl', 'Kohle', 'Erdgas'], 'Wind geht nicht aus, Erdöl schon.'],
    ['Welche Stadt hat den größten Seehafen Europas?', ['Rotterdam', 'Hamburg', 'Paris', 'Wien'], 'Rotterdam liegt in den Niederlanden an der Rheinmündung.']] },
  { id: 'k-gradnetz', name: 'Das Gradnetz', kurz: 'Breitenkreise, Längenhalbkreise, Zeitzonen', regel: ['Breitenkreise laufen parallel zum Äquator (0°) bis zu den Polen (90° Nord oder Süd).', 'Längenhalbkreise (Meridiane) laufen von Pol zu Pol. Der Nullmeridian geht durch Greenwich in London. Von dort zählt man bis 180° Ost oder West.', 'Jeder Ort hat eine Adresse aus Breite und Länge, zum Beispiel Frankfurt am Main: etwa 50° N, 9° O.', 'Die Erde dreht sich in 24 Stunden um 360°, also 15° pro Stunde. Deshalb gibt es Zeitzonen.'], fragen: [
    ['Welcher Breitenkreis teilt die Erde in Nord- und Südhalbkugel?', ['Der Äquator', 'Der Nullmeridian', 'Der Polarkreis'], 'Der Äquator hat 0° Breite.'],
    ['Durch welche Stadt verläuft der Nullmeridian?', ['London (Greenwich)', 'Paris', 'Rom', 'Berlin'], 'Darauf einigte man sich 1884.'],
    ['Welche Breite haben die Pole?', ['90°', '0°', '180°', '45°'], 'Nordpol: 90° N, Südpol: 90° S.'],
    ['Wie viel Grad dreht sich die Erde in einer Stunde?', ['15°', '24°', '360°', '1°'], '360° : 24 Stunden = 15° pro Stunde.'],
    ['In Deutschland ist es 12 Uhr. Ist es in New York früher oder später am Tag?', ['Früher, dort ist es erst Vormittag', 'Später, dort ist schon Abend', 'Genauso spät'], 'Die Sonne geht im Osten auf. Im Westen ist es noch früher. Meist sind es 6 Stunden Unterschied.'],
    ['Frankfurt liegt bei etwa 50° N und 9° O. Was bedeutet „O“?', ['Östlich des Nullmeridians', 'Oberhalb des Äquators', 'Ozean'], 'N oder S sagt die Breite, O oder W die Länge.'],
    tipp('Wie viele Grad Länge zählt man vom Nullmeridian höchstens nach Osten?', ['180', '180°'], 'Bis 180° Ost und 180° West, das ist derselbe Meridian.')] },
  { id: 'k-asien', name: 'Russland und Nordasien', kurz: 'Sibirien, Taiga, Baikalsee, Aralsee', regel: ['Russland ist das größte Land der Erde. Es reicht von Europa bis an den Pazifik und hat 11 Zeitzonen.', 'Sibirien hat sehr kalte, lange Winter. Der Boden ist dort oft das ganze Jahr gefroren (Dauerfrostboden).', 'Im Norden liegt die Tundra mit Moosen und Flechten, südlich davon die Taiga, ein riesiger Nadelwald.', 'Unter Sibirien liegen viele Bodenschätze wie Erdöl und Erdgas. Der Baikalsee ist der tiefste See der Welt.'], fragen: [
    ['Welches ist das größte Land der Erde?', ['Russland', 'China', 'Kanada', 'USA'], 'Russland ist fast doppelt so groß wie Kanada.'],
    ['Was ist Dauerfrostboden?', ['Boden, der das ganze Jahr gefroren bleibt', 'Ein Boden aus Eis am Meer', 'Ein besonders fruchtbarer Boden'], 'Im Sommer taut nur die oberste Schicht auf.'],
    ['Wie heißt der riesige Nadelwald in Sibirien?', ['Taiga', 'Tundra', 'Steppe', 'Regenwald'], 'In der Tundra weiter nördlich wachsen kaum Bäume.'],
    ['Welcher See ist der tiefste der Welt?', ['Baikalsee', 'Aralsee', 'Bodensee', 'Kaspisches Meer'], 'Er ist über 1600 Meter tief.'],
    ['Warum ist der Aralsee größtenteils ausgetrocknet?', ['Seinen Zuflüssen wurde Wasser für Baumwollfelder entnommen', 'Ein Erdbeben hat ihn geleert', 'Es hat zu viel geschneit'], 'Ein Beispiel dafür, wie Menschen eine Landschaft zerstören können.'],
    ['Welche Bahnstrecke verbindet Moskau mit dem Pazifik?', ['Die Transsibirische Eisenbahn', 'Der Orient-Express', 'Der Eurotunnel'], 'Sie ist über 9000 km lang, eine Fahrt dauert etwa eine Woche.'],
    ['Wie viele Zeitzonen hat Russland?', ['11', '1', '3', '24'], 'Wenn in Moskau Morgen ist, ist im Osten schon Abend.']] }],
bio: [
  { id: 'b-tiere', name: 'Tiere halten und pflegen', kurz: 'Artgerecht und verantwortungsvoll', regel: ['Artgerecht heißt: so, wie es den Bedürfnissen der Tierart entspricht.', 'Viele Tiere brauchen Artgenossen, zum Beispiel Meerschweinchen und Kaninchen.', 'Vor dem Kauf klären: Platz, Zeit, Kosten, Pflege im Urlaub, Allergien.', 'Ein Haustier ist eine Verantwortung für sein ganzes Leben.'], fragen: [
    ['Was bedeutet „artgerecht“?', ['So, wie es den Bedürfnissen der Tierart entspricht', 'So billig wie möglich', 'So, wie es dem Menschen gefällt'], 'Jede Art braucht anderes Futter, Platz und Gesellschaft.'],
    ['Warum sollte man Meerschweinchen nicht allein halten?', ['Sie leben in Gruppen und brauchen Artgenossen', 'Sonst werden sie zu dick', 'Sonst schlafen sie zu viel'], 'Allein werden sie einsam und krank.'],
    ['Ersetzt ein Kaninchen einem Meerschweinchen den Artgenossen?', ['Nein, sie verständigen sich ganz unterschiedlich', 'Ja, das ist ideal', 'Nur im Sommer'], 'Jedes Tier braucht Partner der eigenen Art.'],
    ['Was solltest du VOR der Anschaffung eines Haustiers klären?', ['Wer sich im Urlaub kümmert', 'Welche Farbe der Käfig hat', 'Wie das Tier heißen soll'], 'Auch Zeit, Platz und Kosten gehören dazu.'],
    ['Hunde stammen vom Wolf ab und leben im Rudel. Was folgt daraus?', ['Sie brauchen viel Kontakt und sollten nicht lange allein sein', 'Sie brauchen keinen Auslauf', 'Sie fressen nur Pflanzen'], 'Für einen Hund ist seine Familie das Rudel.'],
    ['Was fressen Kaninchen hauptsächlich?', ['Heu, Gras und frisches Grün', 'Fleisch', 'Brot und Kekse', 'Schokolade'], 'Brot und Süßes machen sie krank.']] }]
};

const I = window.INHALTE, alt = {}; BASIS.faecher.forEach(f => f.themen.forEach(t => alt[t.id] = t));
I.faecher.find(f => f.id === 'mathe').themen.push(alt['m-teilbar'], alt['m-winkel']);
I.faecher.find(f => f.id === 'deutsch').themen.push(alt['d-fabel']);
for (const [f, l] of Object.entries(NEU)) I.faecher.find(x => x.id === f.replace('2', '')).themen.push(...l);

I.quelle = 'hessischen Lehrplan G9 für Klasse 6';
I.kapitel = {
  mathe: [
    { n: 'Teilbarkeit', k: 'Teiler, Primzahlen, ggT und kgV', t: ['m-teilbar'] },
    { n: 'Brüche verstehen', k: 'Anteile, Kürzen, Erweitern, Prozente', t: ['m-bild', 'm-kuerzen', 'm-prozent'] },
    { n: 'Rechnen mit Brüchen', k: 'Alle vier Grundrechenarten', t: ['m-addieren', 'm-malgeteilt'] },
    { n: 'Dezimalzahlen', k: 'Umwandeln, runden, rechnen', t: ['m-dezimal'] },
    { n: 'Daten und Zufall', k: 'Häufigkeiten, Mittelwert, Chancen', t: ['m-daten'] },
    { n: 'Winkel und Symmetrie', k: 'Messen, zeichnen, spiegeln', t: ['m-winkel'] },
    { n: 'Flächen und Körper', k: 'Flächeninhalt, Umfang, Volumen', t: ['m-flaeche'] }],
  deutsch: [
    { n: 'Wortarten und Wortbildung', k: 'Nomen, Verb, Adjektiv, Pronomen, Wortfelder', t: ['d-wortarten'] },
    { n: 'Sätze und Satzglieder', k: 'Satzglieder, Haupt- und Nebensätze, Kommas', t: ['d-satzglieder', 'd-komma'] },
    { n: 'Zeitformen', k: 'Perfekt, Plusquamperfekt, Futur', t: ['d-zeiten'] },
    { n: 'Rechtschreibung', k: 'das/dass, s-Laute, lange und kurze Vokale, groß oder klein', t: ['d-rechtschreibung', 'd-dehnung', 'd-gross'] },
    { n: 'Fabeln und Sagen', k: 'Merkmale erkennen und vergleichen', t: ['d-fabel', 'd-sage'] },
    { n: 'Berichten, Beschreiben, Erzählen', k: 'Texte richtig aufbauen', t: ['d-bericht'], schreiben: true }],
  englisch: [
    { n: 'Present tenses', k: 'simple present und present progressive', t: ['e-present'] },
    { n: 'Über die Vergangenheit sprechen', k: 'simple past, unregelmäßige Verben, past progressive', t: ['e-past', 'e-verben', 'e-pastprog'] },
    { n: 'Present perfect', k: 'have/has + 3. Form, Kontrast zum simple past', t: ['e-perfect'] },
    { n: 'Zukunft und if-Sätze', k: 'will, going to, if-Satz Typ 1', t: ['e-future'] },
    { n: 'Vergleichen und Beschreiben', k: 'Steigerung, Adjektiv oder Adverb', t: ['e-vergleich', 'e-adverb'] },
    { n: 'Relativsätze', k: 'who, which, that, contact clauses', t: ['e-relativ'] },
    { n: 'some, any und Hilfsverben', k: 'some/any, could, have to, be able to', t: ['e-some', 'e-modal'] }],
  geschichte: [
    { n: 'Einführung in Geschichte', k: 'Quellen, Zeitrechnung, Epochen', t: ['g-einf'] },
    { n: 'Urgeschichte', k: 'Altsteinzeit und Jungsteinzeit', t: ['g-alt', 'g-jung'] },
    { n: 'Ägypten', k: 'Hochkultur am Nil', t: ['g-nil', 'g-tod'] },
    { n: 'Griechenland', k: 'Leben in der Polis', t: ['g-griechen'] },
    { n: 'Rom', k: 'Vom Dorf zum Weltreich', t: ['g-rom1', 'g-rom2'] }],
  erdkunde: [
    { n: 'Die Nordsee', k: 'Küste, Gezeiten, Watt, Deiche, Nutzung', t: ['k-karte', 'k-gezeiten', 'k-watt', 'k-kueste', 'k-nutzung'] },
    { n: 'Europa im Überblick', k: 'Länder, Hauptstädte, Meere, Klima', t: ['k-europa'] },
    { n: 'Wirtschaft und Verkehr in Europa', k: 'Tourismus, Landwirtschaft, Rohstoffe, Mobilität', t: ['k-wirtschaft'] },
    { n: 'Gradnetz und Nordasien', k: 'Längen- und Breitengrade, Zeitzonen, Sibirien', t: ['k-gradnetz', 'k-asien'] }],
  bio: [
    { n: 'Wirbeltiere und Säugetiere', k: 'Die fünf Klassen, Skelett, Merkmale', t: ['b-klassen', 'b-skelett'] },
    { n: 'Fische', k: 'Angepasst an das Leben im Wasser', t: ['b-fische'] },
    { n: 'Vögel', k: 'Leichtbau, Federn, Flug, Vogelzug', t: ['b-voegel'] },
    { n: 'Amphibien und Reptilien', k: 'Metamorphose, wechselwarm, Häutung', t: ['b-lurche'] },
    { n: 'Tiere halten und pflegen', k: 'Artgerecht und verantwortungsvoll', t: ['b-tiere'] }]
};
I.jetzt = { mathe: 1, deutsch: 3, englisch: 2, geschichte: 2, erdkunde: 0, bio: 0 };
I.hinweis = { erdkunde: 'Im Lehrplan steht die Küste in Klasse 5. Eure Schule hat die Nordsee in Klasse 6, deshalb steht sie hier vorne.' };

// Themen jedes Fachs in die Reihenfolge der Kapitel bringen
for (const f of I.faecher) { const ids = I.kapitel[f.id].flatMap(k => k.t), m = {}; f.themen.forEach(t => m[t.id] = t);
  f.themen = ids.map(i => m[i]).concat(f.themen.filter(t => !ids.includes(t.id))); }
}
