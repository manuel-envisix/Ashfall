# Ashfall – Die achte Marke

**Entwurf für eine deutsche Online-Rollenspielkampagne**  
Lesefassung mit den Seitenkennungen des PDF. Keine Umsetzung.

---

## 02 · Der erste Lohn ist eine Jacke.

*Entscheidung — Warum der erste Blick auf den Rücken mehr entscheidet als die Größe der Welt.*

> Als du am Rabenpass ankommst, hast du zwei nasse Ärmel und keinen trockenen Platz zum Schlafen. Zehn Stunden später erkennt dich die Wache am Gang. Am Kragen deiner Rüstung steckt noch der blaue Faden von damals.

Der spannendste Unterschied zwischen einem Neuankömmling und einer erfahrenen Figur liegt hier im Alltag. Am Anfang musst du um Einlass bitten. Später vertraut man dir die Schlüssel zur Wasserkammer an. Wenn du zum Schluss die Marktstraße hochgehst, siehst du, wer durch deine Entscheidung noch Arbeit hat.

### Meine Empfehlung

**Zuerst eine Rückenansicht und einen Hof beweisen.** Dieselbe Person in nassem Leinen, in der ersten Arbeitsjacke und in ihrer späteren Ausrüstung. Daneben Lysa und Bram bei der Arbeit. Alles in der echten Browserkamera, bei Bewegung und ohne Namensschilder. Erst bei sichtbarem Qualitätssprung weitere Figuren bestellen oder bauen.

**Eine zusammenhängende Geschichte.** Eine vermisste Schleusenwärterin, eine verheimlichte achte Stelle im Schichtplan und ein Hammerwerk, von dem ein ganzer Ort lebt. Jede neue Fähigkeit zahlt auf die Rettung ein. Keine Auserwähltenrolle und kein Weltuntergang.

**Eine kompakte, vertikale Region.** Ein Markt, der dreimal anders aussieht. Ein See, den man später von innen sieht. Eine Festung, in der man den Hebel findet, den man unten nur gehört hat.

> Arbeitsannahme • Der Browser bleibt die Zielplattform. Eine Fraktion, sechs Spezialisierungen, deutscher Text, freie Einzelspielerroute und ein Finale für fünf Plätze bleiben erhalten. Die zehn Stunden sind ein Testziel für den ersten Durchgang.

### Lesepfade

| Frage | Kapitel im Dokument |
| --- | --- |
| Was soll mich umhauen? | S. 3–7  ·  Bestand, Dramaturgie und der erste Abend |
| Wie sollen Figuren und Häuser aussehen? | S. 15–21  ·  Bildregie, Menschen und Ortsplan |
| Was spielt man zehn Stunden lang? | S. 5–14  ·  Kampagne, Wahlgeschichten und Finale |
| Wie lässt sich das später bauen? | S. 22–32  ·  Technik, Aufträge und Prüfplan |

---

## 03 · Warum alle wie Wachen wirken

*Bestand — Analyse des gegenwärtigen Spielstands · Die Bilder zeigen den Bestand.*

*Bestandsbild im PDF, character.jpg — C-Menü. Schon auf Stufe 1 dominieren Stahl, Gold, Wappen und Schild.*

### Was man heute tatsächlich sieht

**Ein Ritter ist die Ausgangsform.** In world.js erzeugt knight() Körper, Kleidung und Waffen zusammen. Beim Rang null liefert die Rüstung Stahl. Plattenschultern und Umhang gehören zur Geometrie. Ein anderes Material allein lässt die Figur daher kaum ärmer aussehen.

**Der Beruf steckt im Namensschild.** Bram nutzt die Duellantenvariante, Lysa die Feuermagierin. Am Markt tragen sie dadurch die Körpersprache von Kämpfern. Die Person, die Stoff verkauft, muss am Schneidermaß, ihrer Handbewegung und ihrem Arbeitsplatz zu erkennen sein.

**Bewegung verrät das Modell.** Beine und Arme pendeln als Einheit, die Attacke dreht Arm und Rumpf. Bei einem getaperten Ärmel, gebeugten Knie und belasteten Fuß erwartet das Auge, dass sie gegeneinander arbeiten. Ein schärferes Texturbild kann den fehlenden Schwerpunktwechsel nicht ersetzen.

### Der wirtschaftliche Widerspruch

game.js startet mit 12 Silber und vier Heiltränken. items.js legt einen zusätzlichen Umhang in die Tasche. Ein erstes Rüstungsstück kostet 8 Silber. Bei Mara ergeben 4 Silber drei Tränke, deren Ankauf 6 Silber bringt. Wiederholbar entsteht Geld ohne Spielhandlung.

> Folgerung • Körper, getragene Gegenstände, Beruf, Klasse und Wohlstand getrennt festlegen. Erst dann lassen sich ein mittelloser Magier und ein wohlhabender Schneider glaubwürdig darstellen.

---

## 04 · Ein Tal mit elf Sekunden Tiefe

*Bestand — Welche Teile der heutigen Welt den Ausbau tragen und wo die Illusion bricht.*

*Bestandsbild im PDF, pass.jpg — Der heutige Markt. Fast spiegelgleiche Stände und Giebel bilden einen Mittelgang.*

Die Außenwelt wird auf 38 × 61 Einheiten begrenzt. Bei 5,7 Einheiten pro Sekunde ergeben 61 ÷ 5,7 knapp 11 Sekunden freie Laufzeit. Das ist eine Abschätzung ohne Kurven, Hindernisse oder Stiefelbonus. Zeit für einen dichten Markt ist vorhanden. Für eine Expedition braucht es zusätzliche Räume.

| Befund | Konsequenz für den Entwurf |
| --- | --- |
| Vier gespiegelt platzierte Hauspaare, ähnliche Fassaden | Werkstatt, Speicher, Wohnhaus und Wasserbau nach ihrer Funktion entwerfen. Spielbare Höfe statt einer breiteren Straße. |
| 17 von 18 Aufgaben sind anfangs grundsätzlich verfügbar | Ein örtlicher Anlass öffnet die nächste Geschichte. Das erste Gespräch braucht nur eine echte Bitte. |
| Verlies per J erreichbar, Malrec liefert bereits legendäre Beute | J bleibt zugänglich. Der Zutritt zum Geschichtenlauf und seine Beute brauchen Kapitelprüfung. |
| Lokal gespeicherte Figur und gemeinsam simulierte Gegner | Persönliche Entscheidungen getrennt von den Regeln eines laufenden Gruppenkampfs halten. |

### Behalten

Die vertraute Steuerung, F für Interaktion, getrennte Handelsoption, Rucksack, C-Ansicht, Questannahme, Beutetruhen, sechs Rollen, Pergamentkarte, Reiseansicht F8 und KI-Gefährten bilden eine gute Grundlage. Die Materialien der Außenwelt bleiben als Bibliothek nutzbar.

> Ein Detail aus dem Sprachtest • In der Kampfmeldung steht noch „slain.“. Der spätere deutsche Textdurchlauf umfasst auch kurze Meldungen, Fehler, Handel, Chat-Systemtexte und die Benennung der Tasten.

---

## 05 · Wem gehört die achte Marke?

*Leitgeschichte — Die Wahrheit hinter dem Fall. Ab hier enthält der Plan das Ende.*

> Sieben Leute kamen aus dem Stollen. Sieben Namen stehen im Lohnbuch. Warum hat jemand mit blauen Garnresten eine achte Messingmarke an ein Stück Holz gebunden?

### Was vor deiner Ankunft geschah

Die Rabenfeste steht über einem alten Wasserwerk. Im Berg verzweigt sich der Zufluss. Er treibt Brams Hammer an und hält über ein Gegengewicht den Stollen trocken. Im Hochwasser muss bei blockierter Automatik ein Mensch am Handrad bleiben. Eine Schicht umfasst sieben Leute für das Gestein und eine Person am Rad.

Fürst Malrec band das Werk einst an einen Eid. Der Chor im Fels wiederholt die letzten Befehle des Fürsten, solange eine Schicht nicht vollständig abgemeldet ist. Seine eiserne Krone sitzt als Zahnkranz im Getriebe. Die heutigen Bewohner halten die Antworten aus dem Fels für ein Echo. Auch im automatischen Betrieb gehört die achte Marke ans Brett. Sie steckt dann am Schlüssel der Sicherung.

Elric musste den Pass vor dem Winter öffnen. Er meldete das defekte Gegengewicht als repariert. Eine bezahlte Handwache hätte die Lüge bei der nächsten Prüfung verraten. Bram baute ihm einen provisorischen Sperrkeil. Lysa nähte ihrer Schwester Ilva, die heimlich die achte Stelle übernahm, eine Innentasche für die Marke. Nero entfernte den stillgelegten Wartungsweg aus der amtlichen Karte.

### In der Sturmnacht

Der Keil bricht. Ilva lässt die sieben anderen entkommen, wechselt auf Handbetrieb und verriegelt das Rad taktenweise. Sie schickt die Marke im Entlastungsrohr talwärts. Die unvollständige Abmeldung weckt Malrecs Wachen. Bruder Veyr, der letzte lebende Hüter des Chors, versiegelt den Hauptzugang aus Angst vor einem Wassereinbruch.

### Was die Figur daran bindet

Du bist eine mittellose Durchreisende oder ein mittelloser Durchreisender. Der abgerissene Südsteig und der leere Geldbeutel halten dich im Tal. Lysa gibt dir ein trockenes Kleidungsstück auf Vorschuss, obwohl sie selbst kaum etwas hat. Du entscheidest, wie weit du dieses Vertrauen trägst.

> Regel der Welt • Der Chor kann einen alten Befehl und einen alten Klopfrhythmus wiederholen. Er kann keinen neuen Rhythmus beantworten. Diese Grenze lässt sich vor dem Finale selbst prüfen.

---

## 06 · Sechs Kapitel bis zum Morgen

*Dramaturgie — Zwei Arten von Zeit. In der Geschichte vergeht ein Tag bis zum nächsten Morgen. Am Bildschirm zählen aktive Spielminuten.*

> Zuerst gibt dir jemand trockene Kleidung. Später vertraut man dir eine Waffe an. Am Ende halten sieben Menschen den Atem an, während du einen Hebel ziehst.

| Kapitel | Kern | Wahl | Ende im Beispiel | Sichtbarer Gewinn |
| --- | --- | --- | --- | --- |
| I   Nach dem Sturm | 45 | 0 | 0:45 | Geflickte Arbeitsjacke |
| II   Sieben Löhne | 75 | 25 | 2:25 | Riemen und Werkzeug |
| III   Der trockene Fall | 95 | 50 | 4:50 | Gesteppter Schutz |
| IV   Der Preis der Wache | 95 | 50 | 7:15 | Klassensilhouette |
| V   Vor der Flut | 80 | 25 | 9:00 | Erste echte Rüstung |
| VI   Die letzte Schicht | 60 | 0 | 10:00 | Spange und Nachspiel |

### Was die Zahlen bedeuten

Der Pflichtweg umfasst 450 Minuten. Dazu kommen im Beispiel sechs von zehn freien Geschichten zu je ungefähr 25 Minuten. Das ergibt 600 Minuten. Wer direkt der Spur folgt, darf nach rund 7½ Stunden fertig sein. Alle zehn Vertiefungen ergeben auf dem Papier 11 Stunden und 40 Minuten. Ergebnisse aus Spieltests liegen dafür noch nicht vor.

Die Tageszeit wechselt mit dem Kapitelabschluss. Kein echter Countdown, keine verpassbare Tageszeit und kein Warten auf die nächste Nacht. Der gemeinsame Markt behält für alle dieselben Wege. Dramatische Lichtwechsel passieren im persönlichen Blick oder in eigenen Abschnitten.

### Wie sich das Spielen verändert

| Anfang | Mitte | Ende |
| --- | --- | --- |
| Helfen, zuhören, umgehen | Spuren vergleichen, trainieren, Wege öffnen | Vorbereiten, koordinieren, entscheiden |
| Wenig Wissen und kein Ansehen | Wahl der Methode und der Vertrauten | Eine öffentliche Verantwortung |
| Ein Hof und eine Bitte | Verzweigte Wege und Rückkehr | Bekannte Orte unter Druck |

> Bei Unterlänge • Eine echte Gegenhandlung, eine weitere zugängliche Werkstatt oder eine neue Route ergänzen. Keine verlangsamte Laufgeschwindigkeit, Pflichtrunden oder künstlichen Sammelquoten.

---

## 07 · Nach dem Sturm

*I   /   Morgen — 00:00–00:45  ·  45 Minuten Kernweg  ·  Noch ohne Klasse*

> Die Kamera steht im Regen unter einer Wagenplane. Vor dir läuft Wasser aus einem Rohr bergab. Ein Stück Holz schlägt gegen den Rost. Aus dem Rohr kommt dieselbe Antwort, zweimal.

### H01   Etwas im Gitter    /    0–10 Minuten

**0–3.** Du kannst die Figur sofort bewegen. Der offene Kragen klebt am Hals, das Hemd ist am linken Ellenbogen eingerissen. Du hörst die Wache über dir an einem Wagen ziehen. F hebt die Plane an. Durch den Spalt siehst du einen roten Flaschenzug und die Häuser über dem Südtor.

**3–7.** Lysa braucht ihre Stoffballen unter Dach. Im Gespräch nimmst du den Auftrag an. Eine Kiste kann seitlich geschoben oder ein Seil über einen Pfosten gelegt werden. Beides öffnet den Abfluss. Das Holz mit der Messingmarke treibt an deinen Stiefel. Wer zuerst zum Tor läuft, bekommt denselben Auftrag von Lysa am zweiten Zugang.

**7–10.** Du bringst das Holz zu Lysa. Sie erkennt ihren blauen Faden. „Lass das dran. Meine Schwester bindet so, wenn sie einen Knoten im Dunkeln wiederfinden muss.“ Sie legt dir eine Decke um. Die Acht wird ins Tagebuch gerieben. Die Marke bleibt bis zum Finale geschützt.

### H02   Ein trockener Platz    /    10–25 Minuten

Das Tor ist für Fuhrwerke gesperrt. Trag einen Ballen über die schmale Treppe oder öffne mit Brams Hebel die Seitentür. Auf der Treppe lernst du die Dächer kennen, im Hof siehst du den gebrochenen Splint. Beide Wege führen durch Lysas Speicher. Dort hängt neben sieben feuchten Arbeitshemden ein leerer Haken. Lysa näht dir aus einem beschädigten Ballen eine Jacke. Erst beim Anlegen siehst du den kräftigen blauen Stich am linken Schulterblatt.

### H03   Ein Schlag zu viel    /    25–45 Minuten

Bram will einen einzigen Probehub. Prüfe Riemen und Bremse, ziehe die Sperre und leite einen Eimerstrom aufs Rad. Bei falscher Reihenfolge spritzt Wasser in die Esse. Bram zeigt die Bremse, du versuchst es sofort erneut. Der Hammer fällt einmal, aus dem Berg kommt ein zweiter Schlag. Im offenen Ablauf stecken Fasern vom selben blauen Garn.

> Abschluss • Bram zahlt 6 Silber und steckt dir den Werkhofschlüssel zu. Die Kamera bleibt bei dir. Wer zurückgeht, sieht noch Wasser vom Rad tropfen und Lysa am leeren Haken stehen.

---

## 08 · Sieben Löhne

*II   /   Vormittag — 00:45–02:25  ·  75 Minuten Kernweg und ein Wahlauftrag  ·  Erster eigener Kampfweg*

> „Die achte Marke ist Ausschuss“, sagt Elric. Auf dem Rand klebt frisches Wachs von seinem eigenen Siegel.

### H04   Der verschwundene Sold    /    20 Minuten

Elric schickt dich zum Zahlmeisterstand, um den Sold der sieben Rückkehrer zu finden. Ein schwerer Kasten wurde über den Hof gezogen. Löse den Haken des Lastenkrans und folge seiner Schleifspur ins Lager. Du kannst den Lagerknecht zur Rede stellen oder über die Empore eine zweite Sichtlinie suchen. Unter der Kiste liegen sieben Quittungen und acht Essensmarken. Im Tagebuch stehen beide Zahlen nebeneinander.

### H05   Die erste Schicht    /    25 Minuten

Bram, Falk und Mara bieten jeweils eine Lehrprobe. Eine davon reicht. Wähle im Gespräch zwischen Arbeit, Ausbildung und Handel. Für die ersten Versuche erhältst du Werkzeug auf Leihbasis. Die Lehre bestimmt deinen Zugang zum Problem, deine Kampfspezialisierung wählst du unabhängig davon.

| Lehrprobe | Spielhandlung | Erkenntnis |
| --- | --- | --- |
| Bram · Feuer und Eisen | Zwei Bruchflächen anpassen, Stahl erwärmen und beim passenden Farbton abschrecken | Der Keil war nur für einen Probelauf geeignet. |
| Falk · Die Spur am Wasser | Am Ufer zwischen Schleifspur und Wolfsspur unterscheiden, dem trockenen Kies folgen | Der Wartungssteg wurde letzte Nacht benutzt. |
| Mara · Der Atem des Sees | Wasser von oberhalb und unterhalb des Rads vergleichen, Pflanzensaft als Indikator nutzen | Ein zweiter Zufluss bringt Grubenwasser. |

### H06   Wölfe vor dem Tor    /    30 Minuten

Beim Übungshof leihst du dir einen Knüppel mit Handschutz, einen einfachen Bogen oder einen Haselstab. Ein kurzer Versuch an drei Stationen ist rückgängig zu machen. Am Waldsaum drängt das Rudel einen verletzten Bergmann gegen den Zaun. Lock es mit einem blutigen Lappen weg, halte es am Durchlass auf oder kämpfe. Der Mann sah Ilva die Notbremse ziehen. Er nennt Falk den Weg zum See.

> Rückweg • Die Trageschlaufe der Probe wird zum dauerhaften Lederriemen. Die übrigen Lehrproben bleiben später als kurze Übung zugänglich. Sie zählen nicht zu den zehn Wahlgeschichten.

---

## 09 · Der trockene Fall

*III   /   Mittag — 02:25–04:50  ·  95 Minuten Kernweg und zwei Wahlaufträge  ·  Die erste große Enthüllung*

> Zum ersten Mal fehlen auf dem Bild die Häuser. Auf der Tonspur bleibt nur Wasser. Nach dem Öffnen des Überlaufs hörst du für einen Moment jeden Schritt deiner Gruppe.

### H07   Schwarzfangs Revier    /    25 Minuten

Falk kennt den unteren Pfad. Der Leitwolf schützt seinen Bau neben dem Schacht. Spuren im Lehm verraten zwei Zugänge. Von oben lässt sich ein morscher Ast als Ablenkung herunterstoßen. Unten stellt sich das Tier direkt in den Weg. Die Gruppe entscheidet über Umgehung, Vertreibung oder Jagd. Die Beweisspur liegt am Bau und bleibt ohne Tötung erreichbar. Eine verbogene Strebe trägt Brams Zeichen.

### H08   Ein Weg für zwei Herren    /    30 Minuten

Nero bittet um eine einzige brauchbare Abschrift. Richte zwei Sichtlinien vom Wehr und vom Grat auf den Schornstein aus. Die dritte Linie läuft durch eine ausradierte Stelle der Karte. Nero gibt zu, den Wartungsweg für Elric entfernt zu haben. Du ergänzt den Pfad und übergibst das versiegelte Blatt an die Wache oder die Händler.

**Wache.** Ein Trupp stellt Leitern am Nordbogen auf. Im vierten Kapitel begleitet dich eine Wache an der Engstelle. **Händler.** Ein Wagen öffnet den Lagerkeller. Dort findest du Verbandszeug und einen stillen Zugang. Beide Wege treffen an derselben Zisterne zusammen.

### H09   Hinter dem Donner    /    40 Minuten

Setze die Strebe in die kleine Schleuse, öffne zuerst die seitliche Rinne, dann den Ablauf. Die Nebenfälle schwellen an. Ein Vorhang reißt auf und gibt verrußte Stufen frei. Der Hauptstrom läuft weiter. Du steigst hinter den Fall. Beim ersten Ruf antwortet die Wand mit deiner eigenen Stimme.

Du klopfst einen frei gewählten kurzen Rhythmus an ein Rohr. Die Wand wiederholt ihn unverändert. Von weiter unten kommt derselbe Rhythmus **mit einem zusätzlichen Schlag**. Man sieht den Ausschlag am Druckzeiger und kann statt Hören die geprägten Kerben verfolgen. Ilva lebt. Das Gitter bleibt als Abkürzung offen. Ein gefluteter Schacht trennt dich noch von Ilva. Nur von der Feste aus lässt sich das Wasser ablassen.

> Belohnung • Lysa näht ein gestepptes Futter in die Jacke. Im linken Saum steckt jetzt eine kleine Tasche für den Keil. Das erinnert dich im Finale an die Notbremse.

---

## 10 · Der Preis der Wache

*IV   /   Spätnachmittag — 04:50–07:15  ·  95 Minuten Kernweg und zwei Wahlaufträge  ·  Die Feste wird begehbar*

> An der Festungsmauer siehst du die Stelle des ersten Bildes von oben. Lysa zieht gerade die Plane ab, unter der du heute früh gelegen hast.

### H10   Der letzte Bote    /    30 Minuten

Begleite den Zeugen zur Zisterne. Auf der Wachroute sichern zwei Leute eine Leiter, während du am Ausfalltor einen Riegel löst. Im Lagerkeller setzt du mit einer Handwinde ein Gegengewicht um und führst den Zeugen unter dem Tor hindurch. Bei Gefahr springt der Zeuge in Deckung und wartet. Sein Überleben hängt nicht von der Wegfindung ab.

### H11   Die Unterschrift    /    35 Minuten

Im Archiv der Feste liegen eine Reparaturrechnung, eine gestrichene Lohnzeile und ein Befehl für die Nachtschicht. Zwei Belege genügen, der dritte verändert Elrics Aussage. Der Schlüssel aus Kapitel I öffnet den Lieferanteneingang. Alternativ lässt sich auf dem Wehrgang ein alter Aufzug bedienen. Zwei Eidwachen regen sich, sobald du den zweiten Beleg herausziehst. Eine angehobene Falltür trennt sie voneinander.

Elric bestreitet zunächst alles. Zeigst du ihm Marke und Rechnung, gibt er zu, eine erfolgreiche Reparatur gemeldet zu haben. Mit dem Dienstbefehl nennt er auch den Grund. Bei Sperrung des Werks hätten die Fuhrleute das Tal vor Wintereinbruch aufgegeben. Ilva hatte nur einem einzigen Probelauf zugestimmt.

### H12   Aussage gegen Aussage    /    30 Minuten

Du kannst Elric vor den sieben Arbeitern aussagen lassen oder sein Geständnis zunächst Lysa anvertrauen. Die erste Variante kostet ihn sofort das Kommando. Am Tor steht danach seine Stellvertreterin. In der zweiten behält er es bis zum Morgen, Lysa versiegelt die Aussage eigenhändig. Beide Wege liefern den Schlüssel zum Ablass. Im Wehrhaus senkst du den Pegel bis zur versiegelten Kapelle.

> Belohnung • Wahl der Spezialisierung im Übungshof. Die Vorhut lernt, einen Durchlass zu halten oder rasch die Seite zu wechseln. Die Fern- und Magierollen lösen dasselbe Problem mit anderen Bewegungen und Werkzeugen.

---

## 11 · Vor der Flut

*V   /   Abend — 07:15–09:00  ·  80 Minuten Kernweg und ein Wahlauftrag  ·  Den Preis kennen, bevor man wählt*

> Am Schichtbrett hängt die achte Marke zum ersten Mal auf einem eingezeichneten Platz. Darunter hat Lysa mit Kohle den Namen ihrer Schwester geschrieben.

### H13   Wachtfeuer    /    25 Minuten

Bringe eine Warnung vom Nordbogen bis zum Südtor. Entscheide zwischen einer schnellen Strecke über die Dächer und dem geschützten Lastengang. Auf den Dächern trennst du ein gespanntes Seil und rollst eine Leiter aus. Im Gang öffnest du die verriegelten Werkhöfe von innen. Beim Rückweg tragen Leute die Stoffballen hoch, Mara schichtet Verbände um und Falk führt die Tiere weg. Die Fluchtwege bleiben offen.

### H14   Das gebrochene Siegel    /    30 Minuten

In der Kapelle zeigt Veyrs Aufzeichnung eine Schichttafel mit acht Löchern. Prüfe am kleinen Modell, was jede Stellung des letzten Wehrs bedeutet. Der Zulauf kann gefahrlos in den Erzstollen geleitet werden, wenn alle draußen sind. Dann bleiben die Häuser und das Wasserrad erhalten, das Erz ist verloren. Oder der Hammerbaum wird gelöst und blockiert die Druckklappe. Der Stollen bleibt trocken, die einzige große Schmiede verliert auf Monate ihren Antrieb.

Nichts davon ist geheim. Bram und die Rückkehrer sagen laut, wer bei welcher Lösung seinen Winterlohn verliert. Ilva antwortet durch die Leitung. „Keiner bleibt hier unten, um euch das Rechnen zu ersparen.“

### H15   Die achte Stelle    /    25 Minuten

Der gewählte Lehrmeister passt deine erste vollwertige Schutzkleidung an. Du trainierst einmal eine Unterbrechung, den Wechsel auf ein zweites Ziel und den Rückzug aus einem angekündigten Schwall. Eine alte Handwinde öffnet den Zugang vom Steg aus. J zeigt den Treffpunkt und besetzt freie Plätze mit Gefährten, falls du das möchtest.

> Vor dem Abstieg • Die Gruppe kennt die Aufgabe, beide möglichen Kosten und die Zeichen für Gefahr. Bei der Vorbereitung gibt es keine vorgeschriebene Kaufkraft, keinen Rüstungswert als Eintrittskarte und keine Wartepflicht.

---

## 12 · Die letzte Schicht

*VI   /   Nacht — 09:00–10:00  ·  45 Minuten Instanz und 15 Minuten persönlicher Abschluss*

> Unten hängt das gleiche Schichtbrett wie bei Lysa. Hier stehen die Namen der Arbeiter, die vor hundert Jahren zuletzt an Malrecs Rad gedreht haben.

### H16   Der versunkene Chor    /    Fünf Plätze

| Zeit | Begegnung und vorher gelerntes Motiv | Solo mit Gefährten und Fehlerhilfe |
| --- | --- | --- |
| 8 Min. | Zwei Eidwachen halten die Einlässe. Ziehe eine auf die Druckplatte, blockiere die zweite. Der Strom trennt ihre Verbindung. | Ein Bodenzeichen ruft den KI-Tank. Ein fester Bremsklotz ersetzt zur Not die zweite Person. |
| 10 Min. | Veyr hält Ilvas Stimme für ein Echo. Unterbrich seine Versiegelung und antworte über das Rohr. Ein zusätzlicher Schlag beendet den Kampf. | Drei klare Antwortsymbole. Fehlversuche setzen nur die kurze Klangfolge zurück. Veyr lebt und öffnet die Kammer. |
| 12 Min. | Die Zwillinge tragen die beiden Hälften eines Jochs. Bringe sie in getrennte Rinnen und löse die Bremse zwischen zwei Wasserstößen. | Gefährten halten markierte Seiten. Die erste Klinke rastet ein. Niemand muss gleichzeitig zwei Hebel bedienen. |
| 15 Min. | Malrec erhebt sich aus der Krone des Rads. Schütze Ilva beim Wechsel vom Handrad zur Sperrklinke. Brich seinen wiederholten Befehl, hänge die achte Marke ein und löse den Zahnkranz. | Der Zusatzschlag ist sichtbar. Bei einem Fehler springt die Bremse an. Wiederaufnahme am letzten sicheren Stand. |

### H17   Wer morgen Arbeit hat    /    15 Minuten

Alle gelangen in die trockene Kammer. Ilva ist gerettet. Ein provisorischer Riegel hält bis zur letzten Umleitung. Der gemeinsame Sieg ist gespeichert. Im persönlichen Nachspiel führst du eine der beiden aus H14 bekannten Handlungen aus. Der Ausgang der eigenen Geschichte wird niemandem durch die Gruppenleitung vorgeschrieben.

> Die Belohnung • Die alte Messingmarke trägt jetzt eine Kerbe quer durch die Acht. Ilva befestigt sie an der Naht deiner ersten Jacke. Wer eine andere Rüstung trägt, bekommt sie als abnehmbare Spange. Die Spange bleibt eine einmalige Belohnung.

---

## 13 · Der Morgen danach

*Ausgänge — Zwei Schlussbilder, drei Rückbezüge und ein Grund, die letzte Strecke selbst zu gehen.*

### A   Den Erzstollen fluten

Du ziehst den unteren Hebel. Der Wasserspiegel frisst nach und nach die Kreidestriche der Schicht. Oben setzt der Hammer wieder ein. Bram vernietet bereits die erste gebrochene Radnabe eines Fuhrwerks. Das Erz für seine nächsten Aufträge muss er aus dem Nachbartal kaufen.

Am leeren Stollen sitzen die sieben Rückkehrer mit ihren Werkzeugen. Falk zeichnet ihnen den Weg zu einer aufgegebenen Köhlerei. Der erste Bergmann fragt dich, ob es dort im Winter Arbeit gibt. Als Antwort kannst du das Versprechen einer Erkundung geben. Es bleibt im Tagebuch als Ausblick stehen.

### B   Den Hammerbaum opfern

Du schlägst die Sicherung aus dem Lager. Der schwere Balken rutscht vor die Klappe, das Rad dreht ein letztes Mal leer. Zurück am Markt hörst du zum ersten Mal nur das helle Klopfen einzelner Handhämmer. Die Bergleute kommen mit Erzsäcken aus dem Stollen. Bram bringt seine Lehrlinge an die kleinen Ambosse.

Vor dem Südtor wartet ein Wagen mit der ersten Ausfuhr. Lysa spannt über der stillgelegten Halle eine Plane für die Reparaturarbeiten auf. Sie ist aus demselben groben Stoff wie dein erstes Dach.

### Was aus früheren Entscheidungen bleibt

| Erinnerung | Sichtbare Rückzahlung in beiden Ausgängen |
| --- | --- |
| Neros Abschrift | Eine Wache mit eingerollter Leiter oder ein Händler mit leerem Verbandskorb spricht dich am Steg an. |
| Elrics Aussage | Die Stellvertreterin nimmt das Protokoll an oder Elric legt vor Lysa sein Abzeichen ab. Beides klärt die Verantwortung. |
| Die erste Lehrprobe | Bram drückt die Spange flach, Falk zieht den Riemen nach oder Mara reinigt das Messing. Ilva näht es fest. |

> Ilva sieht das Loch an deinem linken Ärmel. „Wer hat dir das denn so schief genäht?“ – „Deine Schwester.“ – „Dann hält’s.“

> Danach • Die Kamera geht in die normale Verfolgeransicht zurück. Der Ort bleibt begehbar. Beide Ausgänge behalten Handwerk, Händler und die Möglichkeit, Freunden im Chor zu helfen.

---

## 14 · Zehn Geschichten am Wegesrand

*Abseits des Hauptwegs — Je rund 25 Minuten als Schätzung. Die ersten sechs frei gewählten Geschichten füllen das Beispielbudget.*

| Ab | Auftrag und Person | Was man tatsächlich tut | Was später anders ist |
| --- | --- | --- | --- |
| II | N01 · Bittere Medizin / Mara | An Geruch und Blattform zwei ähnliche Kräuter unterscheiden. Die letzte Dosis einem Träger oder dem Maultiertreiber geben. | Ein Helfer trägt in H13 Verbände oder räumt die Rampe frei. |
| II | N02 · Kein Maß für Kinder / Lysa | Den Mantel eines abwesenden Arbeiters nach den Abriebstellen anpassen. Im Hof den richtigen Besitzer finden. | Sein geflickter Rücken ist später in der Schichtgruppe erkennbar. |
| II | N03 · Ein leerer Käfig / Falk | Die falsche Spur eines Wilderers vom gerissenen Käfig zurückverfolgen. Falle auslösen oder dem Wilderer zeigen, was darin saß. | Falk stellt am Ufer ein Warnzeichen oder einen Futterplatz auf. |
| III | N04 · Auf den Spuren der Schmuggler / Nero | Den Keller mit einem schräg gesetzten Spiegel ausleuchten. Die Fracht als gestohlene Lampen oder Hilfslieferung melden. | Durchgang zum Steg, mit Zollbank oder geheimer Klappe. |
| III | N05 · Ein Trunk für den Winter / Mara | Wärme der Esse und Kälte des Zulaufs in umkehrbarer Reihenfolge nutzen. Eine haltbare Mischung wählen. | Ein selbst benannter Vorrat steht im Lazarett. Du erhältst eine Probe. |
| III | N06 · Die leere Esse / Bram | Den falschen Ton in einer Reihe unterschiedlich langer Nägel finden. Ein verbogenes Scharnier mit Lehrling Jost richten. | Eine kleine Seitentür öffnet den kurzen Rückweg von der Rinne. |
| IV | N07 · Kopfgeld der Wache / Elric | Kratzer am Wagen mit einem Rudelpfad vergleichen. Einen fingierten Wolfsriss durch eine eingeschnittene Achse belegen. | Der Zeuge erhält Entschädigung oder der Schuldige arbeitet sie ab. |
| IV | N08 · Aus dem Rahmen / Lysa | Mit dem Lastenkran einen blockierten Webrahmen aus dem oberen Lager heben. Ein Gefährte oder eine Klinke hält das Seil. | Der Hof bekommt ein Segeltuchdach. Das Muster wird als Flicken verfügbar. |
| V | N09 · Der stumme Küster / Veyr | Die alte Schichtfolge an stummen Glocken über Zeiger und Seilbewegungen ablesen. Einem Lehrling den Rhythmus zeigen. | In H16 erkennt Veyr die Antwort des Lehrlings und zögert. |
| V | N10 · Ein Platz am Feuer / Jost | Eine trockene Schlafstelle herrichten und die sieben Rückkehrer nach ihren Arbeitsplätzen aufstellen. | Beim Abspann steht ein achter Hocker für Ilva am Ofen. |

> Regeln • Alle bis H15 geöffneten Geschichten bleiben nach dem Schluss erreichbar, bei Bedarf als Rückblick am Schichtbuch. Nur bereits vollendete Hilfen verändern frühere Hauptszenen. Keine Nebengeschichte ist für ein Ende, eine Rolle oder die beste Rüstung erforderlich.

---

## 15 · Die Kamera sieht zuerst den Rücken

*Bildregie — Eine eigene Bildsprache für Ashfall. Ziel ist eine glaubhafte, raue Welt mit lesbaren Formen in Bewegung.*

*Bestandsbild im PDF, see.jpg — Spiegelsee heute. Der Weg zum Ufer, der Größenvergleich zur Figur und die ruhige F8-Ansicht lohnen sich.*

### Aus den Bildreferenzen ableiten

Auf den Vorlagen tragen ungleich hohe Ufer, lange Schatten und mehrere hintereinanderliegende Geländeebenen den Blick. Ein Rücken steht gegen eine ruhigere helle Fläche. Ein schmaler Weg beschreibt eine Kurve, bevor man sein Ziel sieht. Häuser sitzen auf dem Hang und reagieren aufeinander. Die Figur ist Teil des Orts.

### Drei Einstellungen werden zum Maßstab

**A · Der Hof.** Unter der dunklen Plane durch. Die Figur nimmt beim normalen Gehen etwa ein Viertel bis ein Drittel der Bildhöhe ein. Der helle Fleck liegt auf nassem Leinen. Die Esse rahmt links, der Lastenkran rechts. Der Weg knickt vor Bram ab. Die Feste ist nur als Dachkante zu sehen.

**B · Die Hand.** Gleiche Figur, mittlere Gesprächsdistanz. Lysa führt das Garn durch ein Loch. Nadel, Finger und Saum treffen sich. Der Spieler kann den Blick lösen. Die Kamera springt nicht eigenmächtig in eine Nahaufnahme.

**C · Der Fall.** Schulter vor dunklem Stein, Spitzlicht auf Wasser, ein warmer Stoffrest am Rost. Erst ein loses Brett, dann ein ganzer Steg und dahinter die kleine Tür machen die Höhe lesbar.

> Messlatte • Mit und ohne F8 prüfen. Die Bilder müssen im tatsächlichen Spiel bei gewöhnlicher Kamera, wechselndem Licht und ohne nachträgliche Retusche überzeugen. Ein Render aus dem Modellierprogramm reicht zur Freigabe nicht aus.

---

## 16 · Was der Körper erzählt

*Figuren — Kleidungsfolge für eine einzige wiedererkennbare Person. Alter, Körperbau und Gesicht bleiben über alle Stufen konsistent.*

| Moment | Was von hinten lesbar wird | Material, Bewegung und Regel |
| --- | --- | --- |
| Strandgut · H01 | Schmales, hängendes Leinenhemd, freie Haare, ausgefranster Hosensaum, Stoffwickel. Leere Hände. | Nässe nur am unteren Saum und an einer Schulter. Finger ziehen kurz am Ärmel. Kein Helm, Schild, Metall, Wappen oder praller Beutel. |
| Vorschuss · H02 | Kurze Jacke, linke Schulter mit blauem Stopfstich. Der Saum rechts ist aus dunklerem Resttuch. | Lysa misst mit dem Unterarm. Die Figur schiebt nach dem Anlegen die Ärmel hoch. Der Wollstoff bricht das Licht weich. |
| Verdient · H05 | Ein diagonaler Lederriemen verläuft neben dem Stich. Ein kleiner, sinnvoll gefüllter Beutel sitzt über der Hüfte. | Das gewählte Werkzeug hängt an zwei Punkten. Die Hand stabilisiert es beim schnellen Abstieg. |
| Erprobt · H09 | Ein Steppwams verbreitert den Oberkörper, schmale Lederkanten schützen Hals und Achsel. Kein Schulterpanzer. | Dicke Lagen werfen größere Falten. Der Keil zeichnet sich am Saum ab. Gesicherte Werkzeuge schlagen nicht durchs Bein. |
| Spezialisiert · H12 | Silhouette teilt sich nach Aufgabe. Schildriemen, Köcher oder gefaltete Stola geben eine eindeutige Leserichtung. | Auch im Gegenlicht erkennbar. Ein Wechsel der Rolle ändert Haltung und passende Werkzeuge, erzeugt kein neues Eigentum. |
| Gerüstet · H15 | Erst jetzt geschlossene Schutzlagen. Stahlkragen, mehrlagiger Jagdrock oder beschlagener Reisemantel. Sichtbares Gewicht, freie Gelenke. | Bram zieht den letzten Riemen nach. Das Gewebe unter den Platten bleibt sichtbar. Je Rolle andere Verschlüsse und Belastung. |
| Rückkehr · H17 | Gekerbte Messingacht auf dem alten blauen Garn. Das neue Metall ist heller als der Stoff darunter. | Spange bleibt separat anlegbar. Frühere Jacke und Ausrüstung sind im Rucksack oder im Schrank weiterhin wählbar. |

### Eine lesbare Materialhierarchie

**Seltenheit** bezeichnet Verarbeitung und Herkunft. Gewöhnlich bedeutet repariert, ungewöhnlich maßgefertigt, selten aufwendig gefüttert, episch meisterlich verbunden, legendär mit einer persönlichen Geschichte verknüpft. Die vorhandenen fünf Farben bleiben als kleine Inventarränder mit Text. Eine seltene Leinenjacke darf kostbarer als ein rostiger Brustpanzer sein.

---

## 17 · Sechs Nachbarn, sechs Berufe

*Figuren — Figuren zuerst ohne Waffen, Namen, farbige Ringe und Symbole prüfen. Dann erst Gespräch und Handel ergänzen.*

| Person | Silhouette und Nahdetail | Was die Figur tut, wenn man stehen bleibt |
| --- | --- | --- |
| Bram · Schmied | Breiter Stand, ein hochgeschobener Ärmel, ein dicker Schutzärmel, verkohlte Schürze und verbrannte Schuhspitzen. | Dreht das Werkstück mit einer Zange. Vor dem Gespräch legt er das Eisen in den Sand. Bei stillstehendem Rad hämmert er von Hand. |
| Lysa · Schneiderin | Schmale Form mit Stoffrolle auf einer Schulter, Nadelkissen am Handgelenk und Kreide an den Fingerspitzen. | Prüft Webkanten im Gegenlicht. Wenn sie den blauen Knoten erkennt, hört ihre Hand mitten in der Bewegung auf. |
| Falk · Jäger | Einseitige Schulterdecke, wadenlange Gamaschen, geflickter Köcher mit verschieden hohen Schäften. Kein schwerer Helm. | Geht in die Hocke und hört ins Schilf. Spricht seitlich zu dir, hält den Blick auf dem Waldrand. Vor dem Schuss streift er den Ärmel zurück. |
| Mara · Alchemistin | Kurzer gewachster Überwurf, feste Handschuhe, gepolsterte Holzbox mit drei Flaschen. An der Hüfte kein Schwert. | Zerreibt Blätter, hält die Flüssigkeit an ein helles Fenster. Nach der Untersuchung lässt sie das getrübte Glas auf dem Sims stehen. |
| Nero · Kartograf | Schiefer Rucksack, lange Kartenröhre über der Schulter, zweifarbige Lederhandschuhe. Tusche am Daumen. | Beschwert die Karte mit Steinen. Wenn du auf die Lücke zeigst, hebt er den Stein darüber erst nach einer Pause an. |
| Elric · Wache | Gepflegter, mehrfach ausgebesserter Kettenkragen, schützende Kappe, gerader Rücken. Nur er trägt am ersten Marktbesuch das Dienstabzeichen. | Zählt die Heimkehrer, greift beim achten Haken an seinen Gurt. Nach der öffentlichen Aussage fehlt die Spange und der Mantel hängt schief. |

### Die beiden Gesichter hinter dem Rätsel

Ilva trägt schwere Hüftstiefel, einen einzelnen öligen Handschuh und dasselbe Garn wie Lysa. Ein alter Abdruck vom Handrad zieht sich über die Handfläche. Veyr hat steife, wachsgetränkte Ärmel und führt ein Senklot. Malrec braucht kein weiteres Rittermodell. Sein Kopf entsteht erst im Schatten zwischen den Speichen der Krone.

> Hintergrundrollen • Fuhrleute schleppen, Lehrlinge reichen Werkzeug, Käufer prüfen Preise. Drei Gesichter, zwei Altersvarianten und austauschbare Kopfbedeckungen für Nebenrollen zuerst. Hauptpersonen erhalten eigene Gesichter, Haare und Gangarten.

---

## 18 · Was die Figur mit den Händen macht

*Spielgefühl — Der Spieler soll die Arbeit eines Menschen und die Last seines Werkzeugs spüren können.*

### Bewegung vor Detail

**1   Gewicht.** Vor dem ersten Schritt wandert das Becken über den Standfuß. Beim Anhalten folgt die Tasche verzögert. Drehungen über große Winkel setzen die Füße neu. Auf Stufen treten die Schuhe auf die Fläche und bleiben beim Stehen dort. Vorwärtsgehen, Rückwärtsgehen und Seitwärtsschritte erhalten unterschiedliche Bewegungsfolgen.

**2   Kontakt.** Linke Hand fasst den Stoff, rechte Hand zieht den Faden. Der Hammer trifft das Eisen im selben Bild, in dem Funken, Klang und die kurze Reaktion des Werkstücks einsetzen. Beim Armheben verschiebt sich der Ärmel. Diese drei Sekunden verkaufen die Qualität besser als ein weiterer Fernblick.

**3   Bereitschaft.** Werkzeuge kommen von einem sichtbaren Haltepunkt. Vor dem Gespräch senkt sich die Waffe. Nach dem Kampf entspannt sich die Schulter. Für das erste Muster genügen Blick, Atmung und zwei Handgesten pro sprechender Hauptfigur. Keine langen stummen Lippenbewegungen.

### Die sechs Rollen aus derselben Herkunft

| Pfad | Haltung, Werkzeug und erste eigene Handlung |
| --- | --- |
| Eisenwache | Kurzer Schwerpunkt, gepolsterter Schildarm. Einen Durchgang gegen Druck halten. Erst spät geschichtete Platte. |
| Duellant | Schmale Seitenstellung. Die zweite Hand fängt einen Hieb ab und öffnet die Rippenlinie. Bewegliches, kurzes Kettenhemd. |
| Langbogen | Sehne bis zur Wange, Rücken zieht mit. Schuss erst nach sichtbarer Lösung. Köcher an der freien Schulter. |
| Frostjäger | Kurzer Bogen und seitlicher Beutel mit geätzten Spitzen. Erst die Pfeilspitze präparieren, dann eine Spur verlangsamen. |
| Feuermagier | Mit beiden Händen einen schweren, rußgeschwärzten Stab führen. Ein kontrollierter Funke springt auf einen Docht. |
| Lichtrufer | Offene Hand zum Verbündeten, kurzer Stab als Stütze. Einen Verwundeten im Gehen abschirmen. Metall nur an stark beanspruchten Stellen. |

> Spielbarkeit • WASD, Maus, Tab, F, T, B, C, L, M und Umschalt + M bleiben. In H01 nur Kontextaktion und Ausweichen durch Bewegung. In H06 kommen Grundangriff und eine Eigenheit des Wegs dazu. In H12 öffnet sich die volle Spezialisierung. Spätere Leistenplätze erscheinen erst mit Inhalt.

---

## 19 · Ein Tal, drei Höhen

*Ortsplan — Geplanter Zusammenhang der Orte. Die Skizze erklärt Spielwege und Höhenbezüge. Die Entfernungen sind schematisch.*

**Lageskizze im PDF, S. 19.**

- Südtor → Markt → westlicher Steg → Gratweg → Feste.
- Markt → Speicherweg → östliche Zisterne → Nordbogen → Feste.
- Querweg vom Steg zum Nordbogen. Zugang unter Tage vom Steg, Pegelsteuerung von der Feste.

### Die Wege haben verschiedene Aufgaben

**Markt bis See.** Der direkte Weg am Wolfsbau braucht ohne Kampf etwa 80–110 Sekunden, die sichere Höhenroute etwa zwei Minuten. Nach Öffnen des Wartungsgitters verkürzt sich die Rückkehr auf etwa 35 Sekunden. Der Schmugglerkeller bietet einen optionalen zweiten Zugang. Das sind Entwurfsziele für den Laufversuch.

**Feste bis Chor.** Vom Hof aus ist der Turm nur teilweise zu sehen. Im Archiv überblickt man das Tal und erkennt das Wasserwerk. Im Untergrund weisen durch dieselbe Mauer sickerndes Licht und Hammerschall wieder nach oben.

**Der Wasserlauf.** Ein hochgelegener Zulauf teilt sich vor dem Hauptfall. Ein kleiner Arm bedient das Werk, der breite Strom fällt in den See. Das Entlastungsrohr mündet tiefer am Südtor. Wasser fließt auch dann plausibel bergab, wenn die Spielfigur den Weg rückwärts nimmt.

> Ein gemeinsamer Ortsplan • Bauten, Eingänge, Kollision, Höhen, Sichtachsen, verfügbare Abkürzungen und Kartensymbole teilen dieselben Ortsdaten. Ein Wegpunkt darf auf das nächstgelegene begehbare Ufer zeigen, niemals in die Felswand.

---

## 20 · Häuser, die ihre Arbeit zeigen

*Architektur — Die gleiche Holzverbindung verbindet den Ort. Nutzung, Alter und Gelände geben jedem Haus seine Form.*

### Vier Bauaufträge

**Die Hammerhalle.** Breit und offen zum Gerinne. Ein Rad von ungefähr zwei Menschenhöhen treibt eine sichtbare Welle durch die Wand. Die Esse steht unter einem gemauerten Rauchfang. Enge, dunkle Spuren führen von Kohle zum Amboss, helle Spritzer zur Wassertonne. Eine gebrochene Schaufel hängt am Eingang. Der Spieler kann den Kraftweg vollständig zu Fuß nachvollziehen.

**Der Tuchspeicher.** Hohes schmales Haus mit überstehendem Obergeschoss, Windeluke und schräg abgestütztem Lastenkran. Im Hof hängen Leinenbahnen quer zur Gasse. Hinter der Tür wird gearbeitet. H02 nutzt Treppe und Seitentür, H04 den Lagerboden, N08 den Kran. Eine Fassade bezahlt damit drei verschiedene Spielszenen.

**Maras Haus.** Niedriger Bruchsteinsockel, tiefe Fensterlaibung, an der Sonnenseite ein hölzernes Trockenregal. Der Fußboden steigt mit dem Gelände um zwei Stufen. Rauch und Kräuter hängen auf unterschiedlichen Höhen. Die drei Gläser im Fenster sind zugleich die Anzeige der Probe.

**Tor und Feste.** Alte, nasse Stützmauer unten, trockener jüngerer Wehrgang oben. Ein niedriger Durchlass rahmt den ersten Blick. Beim zweiten Besuch ragt die neue Leiter der Wache darüber oder unter dem Mauerfuß steht der Wagen der Händler.

### Bauteile mit Maßstab

| Bauteil | Qualitätsregel für das erste begehbare Haus |
| --- | --- |
| Eingang | Richtwert 2,1 m lichte Höhe bei etwa 1,75 m Körpergröße. Prüfen mit Stab, Köcher, Helm und Kamera. |
| Fassade | Sockel in den Boden einlassen. Balken tragen sichtbar Last, Fenster sitzen tief, Regen trifft unter Vorsprüngen seltener auf Putz. |
| Dach | Dicke Traufkante, Sparren, First und eine glaubwürdige Ableitung für Regen. Fahnenmast an der tatsächlichen Dachhöhe verankern. |
| Innenraum | Heller Außenausschnitt als Orientierung. Kamera vor Hindernissen verkürzen und sanft zurückführen. Keine transparenten Wände als Standardlösung. |

> Erster Umfang • Drei vollständig nutzbare Werkplätze. In der Ferne reichen vereinfachte Dächer. Eine auffällige Tür im Questweg muss sich öffnen lassen oder einen glaubwürdigen Grund für die Sperre haben.

---

## 21 · Wasser gibt dem Ort eine Richtung

*Natur und Licht — Ein nasser Arbeitsort braucht sichtbare Ursachen für Schmutz, Vegetation und Licht.*

### Vom höchsten Grat bis zum Stiefel

**Ferne.** Drei gestaffelte Bergrücken mit unterschiedlichen Gipfellinien. Der Dunst trennt die helleren Rücken von der dunkleren Feste. Ein ausgebrochener Grat rahmt den Turm. Die Zinnen dürfen nicht mit den Gipfeln zu einer Zackenlinie verschmelzen.

**Mittlere Distanz.** Hangschichten laufen durch mehrere Felsen weiter. Lichtungen entstehen durch Holzeinschlag. Am viel benutzten Weg stehen Stümpfe, auf dem steilen Gegenhang die alten Bäume. Zwischen dichten Baumgruppen bleiben gezielte Fenster auf Rad, Steg und Schornstein frei.

**Nähe.** Wagenräder schneiden zwei Spuren. An der Kurveninnenseite tritt der Boden frei. Am Hausfuß liegen nur Dinge, deren Gebrauch erkennbar ist. Gras wächst in Inseln zwischen flachem Kies, niemals durch Werkbank oder Treppe.

### Der See als Hauptdarsteller

Ein Hauptfall bricht über eine Kante, ein schmaler Seitenlauf rutscht über drei Stufen. Strömungsrichtung, Schatten unter dem Überhang, dunkler Nasssaum, helle Luftblasen und flacher Kies vor tiefgrünem Wasser ersetzen die heutige Symmetrie. Gischt bleibt durchscheinend. Füße und Pfosten berühren das Wasser mit kleinen Wellen.

Der Wechsel bei H09 braucht zwei handgestaltete Wasserstände mit einem kurzen Übergang. Der Durchgang öffnet erst, wenn der Spieler die Trittflächen sehen kann. Für schwache Geräte reichen bewegte Oberflächennormalen und vorbereitete Spiegelungen.

### Vier Lichtmomente

| Moment | Farb- und Tonregie |
| --- | --- |
| Morgen | Kühles Streulicht im Regen, warmes Leinen unter dem Vordach. Ein einzelner Tropfen löst das erste Klopfen ab. |
| Mittag | Schatten der Bäume wandern langsam. Seitliches Licht zeichnet die Fasern nach. Wenn der Fall aussetzt, bleiben Atmung und Holz. |
| Abend | Niedrige Sonne trennt Dachkanten. Die Feuer der Evakuierung markieren sichere Höfe. Kein pauschaler Orangefilter. |
| Morgen danach | Gleicher Blick wie H02. Entweder dreht das Rad oder die Handhämmer antworten einander. |

> Barrierefreiheit • Laute und Farben haben eine zweite lesbare Form. Bewegungsreduktion schaltet Kamerastoß, starkes Schwanken und flächige Effekte ab. Lautstärken für Musik, Umgebung, Sprache und Kampf getrennt planen.

---

## 22 · Wofür sich Aufwand lohnt

*Grafikentscheidung — Vergleich nach sichtbarer Qualität, Wiederverwendbarkeit, technischem Risiko und notwendigem Handwerk.*

| Weg | Wirkung und Stärke | Preis und Risiko | Urteil |
| --- | --- | --- | --- |
| A · Heutige Formen verfeinern | Sehr schnell neue Umrisse und Stofffarben. Passt zum bestehenden Klötzchenstil. | Knie, Hände, Gesicht und Gewicht bleiben bei der Nahansicht die Grenze. Viel Sonderarbeit pro Outfit. | Für Klötzchenmodus und Ausfallmodell erhalten. |
| B · Eigene modulare Figuren | Eigene Gesichter, bekleidbare Körper und konsistente Bewegungen. Die große künstlerische Kontrolle liegt beim Team. | Hoher Einstieg für Modellierung, Skelett, Hautgewichte und Kleidung. Danach verteilt sich die Arbeit auf alle Menschen. | Empfehlung für Bergland. |
| C · Lizenzierte Figuren und Bewegungen | Schneller Vergleich in echter Spielkamera. Gut für eine neutrale Bewegungsbibliothek und Hintergründe. | Maßstab, Stil, Körperformen und Weitergaberechte können auseinanderlaufen. Anpassung bleibt Arbeit. | Selektiv mit B kombinieren. |
| D · Neue Engine und Installation | Mehr Spielraum für Beleuchtung, dichte Szenen und aufwendige Simulation bei passender Hardware. | Erfordert Portierung von Steuerung, UI, Inhalten und Netzwerk. Eine Engine liefert keine eigene Besetzung. | Erst bei belegter Browsergrenze neu bewerten. |

### Stilentscheidung

**Glaubwürdige Proportionen, klar gestaltete Oberflächen.** Die Haut darf ruhiger sein als in einem fotografischen Scan. Stoffdicke, Haltung, Hände und das Gewicht der Kleidung müssen stimmen. Die Kamera verbringt viel mehr Zeit hinter der Figur als vor ihrem Gesicht. Deshalb zuerst Nacken, Schulterlinie, Rückennähte, Becken und Gang abnehmen.

### Was ein kleineres Modell zuverlässig übernehmen kann

Aufträge zerlegen, Daten prüfen, Modelle einlesen, Ausrüstung wechseln, Vergleichsaufnahmen erstellen und Tests schreiben. Für die entscheidenden Gesichter, sauber gewichtete Kleidung und überzeugende Bewegung muss gutes 3D-Ausgangsmaterial eingeplant werden. Jede Kaufentscheidung folgt einem Test mit einer legal nutzbaren Probe. Noch wurde kein Paket ausgewählt oder gekauft.

> Wenn hochwertiges Figurenmaterial fehlt • Die erste Freigabe bleibt offen. Der nächste sinnvolle Auftrag ist die Beschaffung oder Erstellung eines einzigen passenden Körpers mit Jacke und Laufbewegung. Die übrigen Figuren warten.

---

## 23 · Die erste Figur als Qualitätsvertrag

*Produktion — Ein überschaubarer Auftrag für 3D-Gestaltung und Technik. Alle Werte sind Startannahmen für einen Versuch.*

### Was die 3D-Gestaltung liefern soll

**Ein Grundkörper für den Test.** Eine bearbeitbare Figur mit neutraler Bindepose, Größenreferenz, Koordinatenkonvention und Namen der Knochen. Hände mit funktionierendem Griff, getrennte Haaransätze, freie Schulterbewegung. Ein zweiter Körperbau folgt erst, wenn die Kleidung am ersten funktioniert.

**Drei Bilder derselben Person.** Ein Leinenhemd und Stoffhose. Darauf eine einfache Wolljacke mit blauer Naht. Später gestepptes Unterzeug und ein erster Satz aus Schutzteilen. Jedes sichtbare Teil bekommt Materialflächen für Farbe, Normalen und Oberflächenrauheit. Metall bleibt auf Schnallen und echte Metallteile beschränkt.

**Zwölf Bewegungen für die Probe.** Ruhestand, Gehen, Laufen, Stoppen, Seitwärtsschritt links und rechts, Drehung, Anheben, Tragen, Absetzen, Anziehen und ein einfacher Hieb. Werkstattgesten folgen separat. Die Simulation bestimmt die zurückgelegte Strecke. Die Laufanimation folgt der tatsächlich zurückgelegten Strecke.

### Wie es in den Browser gelangt

1. Modellierung und Anpassung in Blender oder vergleichbarem Werkzeug. Das bearbeitbare Original archivieren. Für den Client glTF 2.0 als GLB ausgeben. Ein Meter entspricht einer Welteinheit im neuen Maßstab. Achsen und Importdrehung einmal am Bodenraster festlegen.

2. Ein gemeinsames Skelett mit eindeutig benannten Haltepunkten für Hände, Rücken, Gürtel und Kopf. Stoffteile werden vom Skelett verformt. Harte Gegenstände sitzen an Haltepunkten. Verdeckte Körperflächen je Outfit abschalten. Keine doppelte Brust unter der Jacke.

3. In Three.js GLTFLoader, AnimationMixer und für unabhängige Skelette SkeletonUtils.clone prüfen. Das C-Porträt nutzt eine eigene Pose mit demselben Aussehen. Es darf die Spielfigur weder verdrehen noch anhalten.

4. Eine mittlere und eine ferne Detailstufe aus derselben Silhouette gewinnen. Erst nach Sichtvergleich Texturen in KTX2 und Geometrie etwa mit Meshopt verdichten. Ladezeit einschließlich Entpacken messen.

> Rechte und Nachlieferung • Pro Datei Herkunft, Autor, Version, Erlaubnis für Änderungen, kommerzielle Nutzung, Browserauslieferung und Downloadarchiv festhalten. Keine unklar lizenzierten Rohdateien in den öffentlichen Ordner aufnehmen.

---

## 24 · Keine Rüstung aus dem Nichts

*Spielsysteme — Die Regeln für eine glaubwürdige erste Stunde. Beispielwerte für neue Charaktere, keine Änderung bestehender Spielstände.*

### Währung und Besitz

| Zeitpunkt | Garantierter Zufluss | Mögliche Ausgabe | Restsilber im Beispiel |
| --- | --- | --- | --- |
| Ankunft | 0 Silber, 0 Tränke, einfache Leinenkleidung | Keine Pflichtkosten. Die Grundkleidung ist unverkäuflich. | 0 |
| H02 und H03 | Arbeitsjacke und 6 Silber | Brot für 1 Silber als optionale kleine Heilung | 5 |
| H04 | 6 Silber Finderlohn | Keine Gebühr am Tor | 11 |
| H05 | Leihwerkzeug und Riemen nach der Probe | 8 Silber für eine dauerhafte Lehre | 3 |
| H06 | 10 Silber und eine einfache gewählte Waffe | Verband für 2 Silber | 11 |

Ein leerer Geldbeutel darf keine Hauptmission verhindern. Bei H05 reicht die bestandene Probe. Die bezahlte Lehre verbessert spätere Rezepturen. Einfache Heilung im Hof, ein reparierbares Leihwerkzeug und ein sicherer Rückweg bleiben frei. Brams 22-Silber-Waffe und Maras dauerhaftes Elixier werden frühestens ab Kapitel III angeboten.

### Keine endlose Tauschschleife

Mara benötigt für drei Tränke 4 Silber und ein selbst gesammeltes Kraut. Der Händler zahlt pro gebrautem Trank höchstens 1 Silber. Drei Tränke bringen damit 3 Silber ein. Bei der Jagd muss ein Fell aus einer echten Jagd stammen. Für jede Rezeptkette Einkauf, Herstellung, Zerlegung, Rabatte und Rückkauf gemeinsam testen.

### Stufen und Klassen

Ziel sind zehn Stufen. H03, H05, H06, H08, H09, H11, H12, H15 und H16 sichern jeweils den nächsten Fortschritt, wenn die Figur ihn nicht bereits erreicht hat. Wahlaufträge ermöglichen früheres Lernen innerhalb des Kapitelrahmens. Keine Pflicht zu Wolfsrunden. Die letzte Stufe setzt H16 voraus.

Zwei Talentpunkte je Aufstieg bleiben als Ausgangswert. Die ersten Punkte lassen sich bis zur Waffenprobe sparen. Ein Talentbaum für Standfestigkeit und Bewegung ist allen zugänglich. H06 öffnet einen der drei Wege, H12 die jeweilige Vertiefung. Die ersten Versuche und die erste Korrektur beim Lehrer sind kostenlos. C zeigt die Herkunft der Werte. Ein Klassenwechsel leiht Übungszeug nur im Hof.

> Trennung • Die Ausbildung bestimmt besondere Lösungen und Herstellung. Der Kampfweg bestimmt Technik und Rolle. Der Kleidungsbesitz bestimmt das sichtbare Outfit. Niemand muss Schmied sein, um Eisenwache zu werden.

---

## 25 · Gemeinsam kämpfen, selbst entscheiden

*Mehrspieler — Eine Fraktion. Fünf Instanzplätze. Der bestehende Server bleibt die Ausgangsbasis für einen privaten Prototyp.*

### Drei Arten von Zustand

| Ebene | Beispiele | Regel |
| --- | --- | --- |
| Eigene Figur | Jacke, Geld, Markenbesitz, Aussagen, Wahl bei Nero, Endentscheidung | Eigene Annahme und Abgabe. Eine Figur kann für andere kämpfen, ohne fremde Entscheidungen zu erben. |
| Gruppe und Instanz | Gegner, Rätsel, offene Gitter, Bossphase, Zwischenstand | Der Server legt die Phase fest. Alle sehen dieselben gefährlichen Flächen und begehbaren Wege. |
| Persönliche Inszenierung | Erinnerung an die Radprobe, ein Gespräch, Schlussbild | Im offenen Ort nur konfliktfreie Details verändern. Bei geänderter Geometrie in eine eigene Szene wechseln. |

### Drei schwierige Fälle vorab entscheiden

**Zwei verschiedene Karten.** Haben Mitglieder in H08 verschieden gewählt, zeigt der Einstieg beide zulässigen Gruppenwege mit Vorschau. Die Leitung entscheidet nur für den gemeinsamen Durchgang. Die Anerkennung des eigenen Auftraggebers und die spätere Begegnung bleiben persönlich. Alle erreichen die Zisterne.

**Zwei verschiedene Kapitel.** Der niedrigste aktive gemeinsame Abschnitt wird angeboten. Weiter fortgeschrittene Figuren können als Helfer zurück. Unvorbereitete Teilnehmer dürfen H16 nicht überspringen, auch nicht über einen bekannten Gruppencode. Eine Übungsvariante im Hof erklärt das Zusammenspiel ohne Endbeute oder Handlungsspoiler.

**Eine abgebrochene Verbindung.** Behalte einen Instanzplatz als Vorschlag 120 Sekunden für die Rückkehr. Ein Begleiter übernimmt vorübergehend. Der Sieg erzeugt genau eine ausstehende persönliche Belohnung. Wiederverbindung nach dem Sieg führt zum letzten bestätigten Stand, bei offenem H17 zur Entscheidung.

### Schutz vor widersprüchlichem Fortschritt

Heute vertraut der Server Angaben zu Position, Gesundheit und Schaden. Das ist für Freunde auf einem vertrauten Netz prototypisch nutzbar. Vor einer persistenten öffentlichen Welt müssen Berechtigungen, Kampf, Kapitel, Besitz und Zahlungsbuchungen auf dem Server entschieden werden. Konten, Moderation und Betrieb sind ein eigenes Projekt.

> Wichtige Grenze • Die Radprobe in H03 ist kurz und lokal sichtbar. Der dauerhaft offene Steg und ein stillstehender Hammer nach dem Finale verändern Wege nur in der betreffenden Geschichte. Das gemeinsam genutzte Marktgebiet bleibt unabhängig vom persönlichen Spielstand begehbar.

---

## 26 · Was sich am Bestand ändern müsste

*Technische Landkarte — Dateien und Funktionsnamen sind Anker für die spätere Arbeit. Vor jedem Auftrag am dann gültigen Stand prüfen.*

| Heute | Nächster stabiler Vertrag | Schutz vor Rückschritten |
| --- | --- | --- |
| items.js · initGear, worn, equip | Ein Gegenstand besitzt eine feste Kennung, Ausrüstungsplatz, Modell, Material, Qualität und Herkunft. Leerer Platz und Grundbekleidung sind eigene Fälle. | Ablegen, Verkauf und Klassenwechsel dürfen weder gratis Gegenstände noch eine unsichtbare Figur erzeugen. |
| world.js · knight, portrait | Dieselbe Person wird in Außenwelt, Porträt und Fremdansicht aus einem Aussehensprofil aufgebaut. Kampfanimation und Berufsgeste sind getrennte Zustände. | Erst hinter einem umschaltbaren Modus wechseln. Altes Modell als vereinfachte, passend bekleidete Reserve. |
| game.js · hero, dress, guides, merchants | An einer Stelle die Figur aus Aussehen, Besitz und Rolle zusammensetzen. Werkzeuge an Beruf statt Spezialisierung binden. | Kleidung wechseln, während ein Gespräch offen ist. Porträt, Hände, fremde Ansicht und Aktionsleiste bleiben konsistent. |
| game.js · jobs, status, advance, questMenu | Stabile Auftragskennungen, Voraussetzungen, einzelne Schritte, Lösungen und einmalige Auszahlung. Annehmen und Abgeben bleiben persönliche Aktionen. | Keine neue Bedeutung durch geänderte Listenreihenfolge. Besuche vor Annahme zählen nur als Entdeckung. |
| world.js · houses, obstructed und game.js · getChart, map | Ortsdaten für Gebäude, Wege, Etagen und Durchgänge. Kollision und Karte daraus ableiten. Senkrecht übereinanderliegende Etagen ausdrücklich benennen. | Verdeckter Schacht und begehbarer Steg können dieselben Kartenkoordinaten besitzen. Eine reine Höhenfunktion reicht hier nicht. |
| server.cjs · room, strike, join und Ausrüstungsdaten | Der bisherige sechsstellige Rangcode braucht eine Version und bekannte Aussehens-IDs. Gegner dürfen nach dem Umbau keine geschlossenen Wände durchlaufen. | Alte und neue Nachrichten prüfen. Gegnerwege, Nahkampfdistanz und Sichtlinie gegen denselben Raum testen. |

### Spielstände ohne Überraschung

Bestehende lokale Plätze vor dem ersten Lesen im neuen Format sichern. Das alte Rang-Null-Set war eine echte Ausrüstung. Bestandsfiguren behalten es als Altbestand. Der arme Einstieg gilt für neue Plätze. Bestehende Figuren dürfen die Einführung getrennt nachspielen. Die alte Wahl bei Nero bleibt einschließlich bereits verbuchter Vorteile bestehen. Import zweimal testen und nie doppelt auszahlen.

---

## 27 · Was aus den 18 Aufträgen wird

*Inhaltsmigration — Vorschlag für eine vollständige Zuordnung. Die Nummer links ist der heutige Index im Auftragsfeld.*

| Alt | Bisheriger Auftrag | Neue Verwendung |
| --- | --- | --- |
| 0 | Bittere Medizin | N01 · Kräuter unterscheiden und knappe Medizin verteilen |
| 1 | Der verschwundene Sold | H04 · Kran, Schleifspur und acht Essensmarken |
| 2 | Wachtfeuer | H13 · begehbare Warnstrecke |
| 3 | Auf den Spuren der Schmuggler | N04 · Spiegel, Keller und zweiter Ausgang |
| 4 | Ein Trunk für den Winter | N05 · Erhitzen und Kühlen am Werk |
| 5 | Der letzte Bote | H10 · Zeuge auf zwei möglichen Wegen |
| 6 | Das gebrochene Siegel | H14 · Modell des Wehrs und Konsequenzvorschau |
| 7 | Kopfgeld der Wache | N07 · fingierten Überfall untersuchen |
| 8–11 | Der gefallene Chor, Ein Schwur in Asche, Doppelter Verrat, Die hohle Krone | H16 · vier Einzelsiegel für Wachen, Veyr, Zwillinge und Malrec. Frühere Siege bleiben als Erinnerungen sichtbar. |
| 12 | Wölfe vor dem Tor | H06 · Bergmann retten, drei Lösungen |
| 13 | Der schwarze Fang | H07 · Bau untersuchen, Jagd optional |
| 14 | Feuer und Eisen | H05a · Schmiedeprobe |
| 15 | Die Spur am Wasser | H05b · Jagdprobe |
| 16 | Der Atem des Sees | H05c · Wasserprobe |
| 17 | Ein Weg für zwei Herren | H08 · Entscheidung und neuer Weg zur Zisterne |

### Auftragsregeln für den Übergang

Zu jedem alten Eintrag bleiben Zustand, gewählte Route, bereits erhaltene Gegenstände und bezahlte Lehre zugeordnet. Neue Dialoge und Rettungsaktionen sind im separaten Geschichtenlauf offen. Frühere Wolfsabschüsse beweisen keine Zeugenrettung. Bei einem Konflikt bleibt der alte Platz lesbar und die neue Geschichte startet als Kopie.

> Prüfsatz • Ein frischer Platz, ein teilweise gefülltes Tagebuch, ein alter Platz vor der Inventareinführung, eine vorhandene Lehre, beide Nero-Varianten und ein abgeschlossener Chor. Vorher und nachher Münzen, Gegenstände, Talente und bereits eingelöste Löhne vergleichen.

---

## 28 · Was im Browser wirklich ankommt

*Leistung — Messvorschläge für einen späteren Vergleich. Keine dieser Zielzahlen ist ein heutiges Messergebnis.*

### Ein dokumentierter Versuchsaufbau

Eine Referenz mit integrierter Grafik und eine mit eigener Mittelklasse-Grafikkarte benennen. Modell, Treiber, Betriebssystem, Bildschirmgröße, Browser und Qualitätsstufe protokollieren. Mit aktivierter Hardwarebeschleunigung dieselbe 90-Sekunden-Strecke dreimal messen. Ein Lauf mit leerem Zwischenspeicher misst den Einstieg separat. Software-Rendering eignet sich für Funktionstests.

| Prüfpunkt | Erster Zielkorridor | Bei Überschreitung zuerst prüfen |
| --- | --- | --- |
| Markt in 1080p | 60 Bilder/s anstreben. Auf mittlerem Gerät 95 % der Bilder in höchstens 22 ms. | Anzahl der Zeichenaufrufe, Schatten, transparente Kronen, Zahl individueller Materialien |
| Integrierte Grafik in 720p | 30 Bilder/s anstreben. 95 % der Bilder in höchstens 38 ms. | Auflösung und Schattenreichweite reduzieren, vereinfachte Spiegelung und Bäume testen |
| Erste steuerbare Szene | Bis 12 MB komprimierte Erstdaten und unter 8 s bei 25 Mbit/s als Versuchswert | Erst Hof, Grundkörper und Jacke. Wald, Festung und Chor später laden. |
| Hauptfigur in Spielnähe | Anfangs 25.000–45.000 sichtbare Dreiecke samt Kleidung, etwa 4–7 Materialgruppen | Körper unter Kleidung ausblenden, Zubehör zusammenfassen. Schattendarstellung mitmessen. |
| Fünf Spieler, zwölf Ortsfiguren | Weder fortlaufender Speicheranstieg nach 50 Wechseln noch ein Einfrieren beim ersten Waffenzug | Gemeinsame Texturen, korrekt freigegebene Instanzen, vorbereitete Bewegungen |

### Was bei knapper Leistung bleiben muss

Gesicht und Hände in Gesprächen, Schulterlinie beim Laufen, die Naht am Rücken sowie verständliche Gegnerwarnungen haben Vorrang. Zuerst Reflexionen, weit entfernte Schatten und dichte Blattebenen reduzieren. Statische Umgebung abschnittsweise bündeln. Wiederkehrende Bäume und Bauteile als Instanzen zeichnen. Türen und bewegliches Werkzeug bleiben getrennt.

> Entscheidung über Installation • Erst den echten Figuren- und Hoftest mit optimierten, identischen Inhalten auf beiden Geräten vergleichen. Ein anderer Renderer wird dann interessant, wenn die unverzichtbare Bildqualität im Browser messbar scheitert und ein Vergleich mit denselben Modellen besser ausfällt.

---

## 29 · Die erste Freigabe dauert 90 Sekunden

*Reihenfolge — Ein geplanter, durchgehend im Browser aufgenommener Vergleichsfilm. Er ist der erste Qualitätsnachweis, kein Werbevideo.*

| Zeit | Kamerabild und Aktion | Worauf man achtet |
| --- | --- | --- |
| 0–12 s | Unter der Plane aufstehen. Hemd richtet sich auf dem Rücken auf. Langsam aus dem Schatten treten. | Stoffdicke, belasteter Fuß, bewegter Nacken. Kein Blech und kein Wappen. |
| 12–28 s | Drei Stufen steigen, auf dem Absatz bremsen, zwischen Kisten seitlich ausweichen. | Stufen statt Schweben, Masse beim Stoppen, freie Kamera vor der Tür. |
| 28–43 s | Lysa prüft den Ballen gegen das Licht und erkennt das Garn. Halbnahes Gespräch. | Augenlinie, Finger, Stoffkontakt und Unterbrechung der Tätigkeit. |
| 43–57 s | Die Wolljacke anlegen und denselben Torbogen erneut durchqueren. | Auch ohne Inventar ist der Fortschritt sichtbar. Die Figur bleibt eindeutig dieselbe Person. |
| 57–73 s | Bram legt die Zange ab. Hammer und Rad bewegen sich ein einziges Mal. | Kraftübertragung, Kontaktgeräusch, Staub und Reaktion der beiden Menschen. |
| 73–90 s | Die spätere Rüstung über einen Teststand laden. Gleichen Weg bei gleicher Kamera zurückgehen. | Anderes Gewicht und andere Silhouette. Der blaue Faden bleibt. Der Szenensprung ist im Vergleich ausdrücklich gekennzeichnet. |

### Die Entscheidung nach dem Film

**Grün.** Vier von fünf unvorbereiteten Personen ordnen die drei Kleidungsstufen richtig ein und erkennen beide Berufe. Der Spieler kann sich durchgehend bewegen. Vergleich und Leistung auf echter Hardware liegen vor. Erst jetzt beginnt der spielbare erste Abend.

**Gelb.** Die Figur sieht im Stand gut aus, rutscht aber beim Anhalten oder greift durch Werkzeug. Nur diese Übergänge neu bearbeiten. Die Szene anschließend mit gleicher Kamera wiederholen.

**Rot.** Der Unterschied beruht hauptsächlich auf Licht, einer Nahaufnahme oder der Farbe. Modell, Schnitt und Bewegungsgrundlage neu wählen. Die restliche Besetzung bleibt vorerst klein.

> Größenordnung • Eine handwerklich starke 3D-Probe braucht spezialisiertes Figuren- und Animationswissen. Für eine belastbare Schätzung erst tatsächliche Arbeitstage für Figur, Hof, Integration und Korrekturschleife erfassen. Daraus getrennt Kosten je Outfit, Person und neuer Spielstunde hochrechnen.

---

## 30 · Ein Auftrag pro Modelllauf

*Übergabe — So arbeitet auch ein kleineres Modell mit einem begrenzten Kontext. Die Auftragsliste liefert Kennungen, Abhängigkeiten und Grenzen.*

### Reihenfolge

**A01–A08** sichern den Bestand und prüfen das Bild. A07 kann parallel zu den Figuren entstehen. **B01–B09** verbinden Besitz, Aufträge und Mehrspielerbetrieb mit dem ersten spielbaren Kapitel. **C01–C06** bauen jeweils nur auf einem abgenommenen vorigen Kapitel auf. Bei einem großen Paket jede H-Nummer einzeln vergeben. **D01** wird je verfügbarer Region wiederholt, **D02** schließt erst nach der letzten Wahlgeschichte ab.

### Beispiel für eine spätere Arbeitsanweisung

> Bearbeite ausschließlich B07 und lies die Seiten 7, 16 und 20 sowie die Abnahme von B06. Ziel ist eine sichtbare Jacke, die man durch zwei mögliche Wege im Speicher verdient. Halte die bereits gewählte Figurenbasis bei. Berühre keine weiteren Kapitel.

**Eingang.** Neuer Charakter nach H01, Messingmarke im geschützten Besitz, Decke geliehen. H02 noch offen. Aussehen in beiden Clients nachvollziehbar. Kein Zahlungsmittel oder Kampftalent voraussetzen.

**Schritte.** Im Gespräch annehmen. Entscheide dich für Lastentreppe oder Seitentür. Ein abgelegter Ballen bleibt erreichbar. Am Hakenbrett die Lücke sehen. Lysa nimmt den Ballen und bietet genau eine Arbeitsjacke. Die Decke geht zurück. Erst die Aktion „Anziehen“ ersetzt das Hemd als sichtbare Außenschicht.

**Unterbrechungen.** Bei Verlassen vor Abgabe bleibt die Aufgabe aktiv. Bei Verlust des Ballens steht eine Wiederaufnahme am letzten sicheren Punkt bereit. Nach Abgabe und vor Anprobe liegt die Jacke im Beutel. Wiederholtes Ansprechen erzeugt keine zweite. Ein Freund darf helfen, erhält ohne Annahme aber keinen Lohn.

**Nachweis.** Zwei Wege, Abbruch beim Tragen, Neuladen vor Anprobe, Rückkehr mit angelegter Jacke und Fremdansicht prüfen. Je ein Bild vor und nach dem Anlegen bei gleichem Abstand. Dateien, Messungen, offene Probleme und nächsten erlaubten Schritt berichten.

> Arbeitsregel • Der spätere Agent erhält diese Seiten, die passende Zeile der Auftragsliste und nur die betroffenen Dateien. Wenn ein benötigtes 3D-Modell fehlt, den fehlenden Bestandteil genau benennen. Eine neu eingefärbte Ritterfigur erfüllt die Freigabe nicht.

---

## 31 · Wie wir die zehn Stunden belegen

*Abnahme — Geplante Prüfungen für die spätere Produktion. Der aktuelle Prototyp wurde für dieses Dokument nicht umgebaut.*

### Was beobachtet wird

**Erste Stunde.** Sechs Personen, die den Ort nicht kennen, und zwei Gruppen ohne Entwicklerhilfe beobachten. Eine Person kennt möglichst keine klassischen Online-Rollenspiele. Aufgaben werden vorgelesen, wenn das gewünscht ist, Lösungen bleiben offen. Nach drei Minuten fragen, wem die Person helfen möchte. Nach 45 Minuten fragen, warum sie die Marke behält.

**Kampagne.** Für eine erste Richtungsentscheidung mindestens sechs vollständige Erstläufe und drei Gruppenläufe einplanen. Den direkten Pfad mit einer eigenen Gruppe testen. Beobachtungen als kleine Stichprobe kennzeichnen. Median und Spannweite getrennt für Solo, Koop, Hauptpfad und Wahlanteil veröffentlichen. Gruppenzeit ist verstrichene Spielzeit, keine Summe von Personenstunden.

**Protokoll.** Pro Abschnitt Beginn, Ende, Wegvariante, aktive Handlung, Lesen, Kampf, Erkundung, Rückweg, Fehlschläge und Technikstopp notieren. Pausen, Warteschlange und Verbindungsfehler zählen nicht zur Zielzeit. Reine Wiederholung und Orientierungslosigkeit gesondert ausweisen.

| Entscheidungsfrage | Ziel und Reaktion |
| --- | --- |
| Versteht man den Anfang? | Mindestens fünf von sechs erkennen die Bitte und finden den Speicher ohne externen Tipp. Sonst Blickführung oder Gespräch ändern. |
| Trägt die Geschichte? | Vor H16 können mindestens fünf von sechs sagen, wer fehlt, weshalb die Acht wichtig ist und was jedes Ende kostet. |
| Hat die Welt Gewicht? | Vier von fünf erkennen mindestens vier der sechs Hauptberufe ohne Schilder. Die Schlussbilder werden anhand von Tätigkeit und Geräusch unterschieden. |
| Stimmt das Tempo? | Typischer erster Durchgang 9–11 Stunden. Bei mehr als einem Fünftel ereignisloser Wegzeit Abkürzungen oder neue Situationen einbauen. |
| Funktioniert Koop? | Persönliche Entscheidungen, alle sechs Rollen, Abbruch nach Sieg, Hilfe ohne Lohnverdopplung und unterschiedliche Enden separat prüfen. |

> Abschlusskriterium • Wer im letzten Bild die stille Esse oder das laufende Rad sieht, soll ohne erklärenden Text sagen können, was die eigene Figur dafür getan hat.

---

## 32 · Was feststeht und was offen ist

*Nachweis — Stand der Analyse · Deutschsprachiger Ashfall-Prototyp im gemeinsamen Arbeitsbereich*

### Gelesene Grundlagen

**Spiel und Bestand.** README.md, game.js, world.js, items.js, roles.json und server.cjs. Insbesondere Startbesitz, Rangdarstellung, Quests, Karte, Bewegung, Lehrer, Gruppen und Räume. Als vorhandene Prüfmuster dienen unter anderem view-test.cjs, mark-test.cjs, trade-test.cjs, social-test.cjs und raid-test.cjs.

**Bildquellen.** Die im Dokument abgebildeten Szenen character.jpg, pass.jpg und see.jpg zeigen den vorhandenen Prototyp. Die beiden vom Nutzer geteilten Referenzsammlungen geben die gewünschte Wirkung vor. Die neue Ortsskizze auf Seite 19 ist ein Entwurf für den Spielverlauf, keine Aufnahme einer bereits existierenden Karte.

### Technische Referenzen für die spätere Produktion

Die folgenden Herstellerseiten dienen als Nachschlagepunkte. Vor Integration die zum Projekt passende Three.js-Version und die Nutzungsbedingungen des tatsächlich gewählten Materials prüfen. Es wurde kein externes Figurenpaket beschafft.

[Three.js · GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)

[Three.js · AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html)

[Three.js · SkeletonUtils](https://threejs.org/docs/pages/module-SkeletonUtils.html)

[Three.js · KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html)

[Khronos · glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

### Bewusst offen

Der Arbeitstitel, die Handlung, die wirtschaftlichen Werte, die Anzahl der Nebenhandlungen, der Zielumfang und die Gerätebudgets sind Vorschläge. Der erste Kunsttest entscheidet über den Stil. Kosten und Kalender hängen von der Beschaffung der 3D-Grundlage und der Qualität der Animation ab.

> Lieferumfang • Dies ist eine Analyse mit vollständigem Handlungsbogen und Produktionsplan. Die Dialoge sind Schlüsselszenen, kein fertiges Vertonungsskript. Die Auftragsliste dient einer späteren Umsetzung. Spiel, Server, Assets und Speicherstände bleiben unberührt.

---

# Anhang · Arbeitsaufträge für spätere Modellläufe

Die angegebene Reihenfolge ist ein Vorschlag. Die Aufträge sind **keine Freigabe zur Umsetzung**. Pro Lauf nur den jeweiligen Auftrag, seine Voraussetzungen und die genannten Seiten übergeben.

## A01 · Bestand sichern

**Voraussetzungen** –  
**Seiten** 3–4, 27  
**Bereich** Test und Dokumentation

Bestehende Aufnahmen für Hof, C und See wiederholbar machen. Sieben Speicherfälle aus dem Prüfplan sichern. Geräteprofil notieren.

**Nachweis** Feste Kamera, Bildgrößen und Testdaten sind wiederholbar. Ausgangsfehler getrennt vermerkt.

**Grenze** Keine produktiven Spielstände schreiben.

## A02 · Körper und Stoff beschaffen

**Voraussetzungen** A01  
**Seiten** 15–16, 22–23  
**Bereich** 3D-Gestaltung und Rechte

Eine bekleidete Testperson mit passendem Skelett, Grundhemd, Jacke, Schutzlagen und 12 Bewegungen als Arbeitsprobe spezifizieren und prüfen.

**Nachweis** Rücken und Hände in drei Posen lesbar, Rechte für Browser und Archiv belegt, Quellmaterial nachbearbeitbar.

**Grenze** Keine Käufe ohne separate Freigabe. Kein Ersatz durch bloße Farbwahl.

## A03 · Figur in der echten Kamera

**Voraussetzungen** A02  
**Seiten** 15, 23, 28  
**Bereich** world.js · Modellimport

Eine isolierte Vergleichsansicht in der tatsächlichen Spielkamera mit unabhängigen Figuren, Ausfallmodell und drei Lichtsituationen vorbereiten.

**Nachweis** Stoff, Gewicht und Griff in Bewegung besser erkennbar. Gleiche Kamera wie A01. Keine Veränderung bestehender Speicherplätze.

**Grenze** Noch keine Umstellung der offenen Welt.

## A04 · Übergänge und Handkontakt

**Voraussetzungen** A03  
**Seiten** 18, 23  
**Bereich** Animation und Kamera

Gehen, Stoppen, Drehen, Tragen, Anlegen und Hieb verbinden. Definiere Haltepunkte und Fußkontakt.

**Nachweis** Drei Gangwechsel, eine Stufe und ein tragender Arm im Film ohne auffälliges Rutschen oder Durchdringen.

**Grenze** Keine weiteren Körpervarianten.

## A05 · Drei Rückansichten

**Voraussetzungen** A04  
**Seiten** 16, 23  
**Bereich** 3D-Gestaltung und world.js

Dieselbe Person mit Hemd, Jacke und Rüstung nebeneinander und einzeln beim Gang durch den Hof zeigen.

**Nachweis** Mindestens vier von fünf Personen ordnen die drei Bilder ohne Farbhinweis richtig. Kein Metall am Anfang.

**Grenze** Bei Misserfolg Form und Bewegung neu bearbeiten.

## A06 · Lysa und Bram

**Voraussetzungen** A04  
**Seiten** 17–18  
**Bereich** 3D-Gestaltung, world.js und NPC-Profile

Zwei individuelle Gesichter und Berufssilhouetten, je eine Tätigkeit und eine unterbrechbare Gesprächsgeste.

**Nachweis** Beide Berufe ohne Schilder erkennbar. Zange wird abgelegt, Stoff stoppt beim Knoten. Wechsel der Kampfklasse ändert keinen Beruf.

**Grenze** Keine Vervielfältigung auf übrige Besetzung.

## A07 · Probehof im Maßstab

**Voraussetzungen** A01  
**Seiten** 15, 19–21  
**Bereich** Ortsentwurf und world.js

Südplane, Speichertreppe, Schmiedehof und Rinne im einfachen Maßstab. Festes Kameraprotokoll und kollisionsfreie Routen.

**Nachweis** Beide H02-Wege funktionieren, Feste ist am Tor sichtbar, See bleibt vor der Kurve verdeckt. Tasche und Stab passen durch die Tür.

**Grenze** Keine Weltvergrößerung außerhalb des Hofs.

## A08 · Freigabeszene

**Voraussetzungen** A05 A06 A07  
**Seiten** 15–17, 28–29  
**Bereich** 3D-Gestaltung und Messung

Hof mit drei Personen, echtem Drehweg, einem Wechsel von Regen zu Streulicht und drei Zuständen der Jacke ausarbeiten.

**Nachweis** Vergleichsfilm und Messung gegen A01. Prüfer erkennen Figuren, Materialwechsel und Laufziel. Erfolg schriftlich festhalten.

**Grenze** Keine Serienproduktion vor künstlerischer Freigabe.

## B01 · Besitz und Aussehen

**Voraussetzungen** A08  
**Seiten** 16, 24, 26  
**Bereich** items.js und Datenmodell

Versioniertes Aussehen mit echten leeren Plätzen und unverkäuflicher Leinenbasis. Klasse von Trageberechtigung und tatsächlichem Besitz trennen.

**Nachweis** Neuer Platz hat 0 Silber, 0 Tränke, kein Metall und keine Reserve. Ablegen und Klassenwechsel erzeugen nichts.

**Grenze** Alte Daten noch nicht überschreiben.

## B02 · Auftragskennungen

**Voraussetzungen** A01  
**Seiten** 26–27  
**Bereich** game.js · jobs, status, advance

Die 18 Indexaufträge stabil benennen. Voraussetzungen und Wahlvariablen unabhängig vom Listenplatz erfassen.

**Nachweis** Liste umsortieren, alte Ziele bleiben identisch. Vorzeitiger Fund erzeugt keinen Lohn. Zwei Abgaben zahlen nur einmal.

**Grenze** Keine automatische Erledigung neuer Handlung durch Altaufträge.

## B03 · Kopien übernehmen

**Voraussetzungen** B01 B02  
**Seiten** 26–27  
**Bereich** Speicherverwaltung und Tests

Versionen prüfen, gesicherte Kopien importieren. Ausrüstung, Beutel, Unterricht, Talente und Altentscheidung vergleichen.

**Nachweis** Sieben Varianten zweimal laden. Keine verschwundenen oder doppelten Werte. Alte Version lässt sich weiterhin öffnen.

**Grenze** Keine Löschung oder Überschreibung des Originals.

## B04 · Gemeinsame Darstellung

**Voraussetzungen** B03  
**Seiten** 23, 25–26  
**Bereich** game.js · dress, hero, C und server.cjs

Aussehen versioniert an zwei Clients übertragen. Eigene Skelettkopie im Porträt. Ladefehler und unbekannte Kennungen behandeln.

**Nachweis** Beide Clients und C zeigen dieselbe Jacke. 50 Wechsel, Wiederverbindung, keine fremdgesteuerte Pose oder Speicherzunahme nach Aufwärmen.

**Grenze** Keine ungeprüften Modellpfade aus dem Netz übernehmen.

## B05 · Erzählzustand

**Voraussetzungen** B02  
**Seiten** 5–7, 25  
**Bereich** Auftragsablauf und Server

Persönliche und geteilte Schritte, Belohnungsschlüssel, Ladepunkte und Einladungsvoraussetzungen für den Hof definieren.

**Nachweis** Abbruch vor und nach jedem Schritt, Gruppenbeitritt während des Tragens, kein doppelter Fund oder verlorener Schlüssel.

**Grenze** Keine Konten oder öffentliche Bereitstellung im Prototyp.

## B06 · H01 · Das Gitter

**Voraussetzungen** B04 B05  
**Seiten** 7, 30  
**Bereich** Südtor, Lysa und Anzeige

Erste zehn Minuten mit zwei Zugängen, Annahme, Holz, Marke und Decke ausarbeiten.

**Nachweis** Testperson erreicht ohne Anleitung das Gitter, versteht den Fund und kann ihn nach einem Neuladen abgeben.

**Grenze** Kein Heldenschwert, keine volle Leiste.

## B07 · H02 · Der Speicher

**Voraussetzungen** B06  
**Seiten** 7, 16, 20  
**Bereich** Tuchspeicher und Ausrüstung

Treppe und Seiteneingang mit Tragaktion und Übergabe. Jacke mit blauem Schulternahtzeichen.

**Nachweis** Beide Routen, Rückkehr zur Kiste und Anprobe getestet. Kein sichtbarer Wechsel vor dem Anlegen.

**Grenze** Keine Klasse voraussetzen.

## B08 · H03 · Ein Probehub

**Voraussetzungen** B07  
**Seiten** 7, 20, 25  
**Bereich** Wasserwerk und Akustik

Riemen, Bremse, Rad und Schallantwort mit sichtbarem Äquivalent. Lohn und Schlüssel einmalig.

**Nachweis** Fehlreihenfolge, zweiter Versuch, Verlassen während des Hubs und parallele andere Gruppe getestet.

**Grenze** Keine bleibende globale Blockade.

## B09 · 45-Minuten-Prüfung

**Voraussetzungen** B08  
**Seiten** 6–7, 29–31  
**Bereich** Spieltest

Frische Einzelspieler und Gruppen vom Tor bis zum Lohn beobachten. Engpässe nach Orientierung, Handlung und echter Laufzeit trennen.

**Nachweis** Zeitbericht, Standbilder, Aufnahmen und drei größte Probleme samt Nachtest. Dramaturgie und Figuren erreichen Ziel.

**Grenze** Sollzeit nie durch Pflichtwarten auffüllen.

## C01 · H04–H06 · Lohn und Weg

**Voraussetzungen** B09  
**Seiten** 8, 24  
**Bereich** Markt, Kampf und Wirtschaft

Kran und Quittungen, eine von drei Proben, Übungswaffen, Zeugenrettung. Spätestens hier Falk und Mara voll ausarbeiten.

**Nachweis** Drei Proben mit drei Kampfwegen kreuzen. Bei null Silber bleibt der Hauptweg offen. Kein Rezept erzeugt unendlich Geld.

**Grenze** H12-Spezialisierung bleibt geschlossen.

## C02 · H07–H09 · Der See

**Voraussetzungen** C01  
**Seiten** 9, 19, 21  
**Bereich** Wald, Kartografie und Hydraulik

Schwarzfangs Bau, Neros Reise, Wehr und Echo. Fall mit zwei Zuständen, Wegpunkt und geöffneter Rückroute.

**Nachweis** Jagd umgehen, beide Kartenausgänge und stumme Variante der Rhythmusprobe spielen. Geometrie, Karte und Gegnerwege stimmen.

**Grenze** Keine globale Schleuse für widersprüchliche Kapitel.

## C03 · H10–H12 · Die Feste

**Voraussetzungen** C02  
**Seiten** 10, 18, 25  
**Bereich** Wegführung, Zeuge und Rollen

Zwei Zugänge, Archiv, zwei oder drei Beweise, Aussage, sechs Spezialisierungen.

**Nachweis** Beide Routen führen zur Zisterne. Zwei Belege genügen. Zeuge kann nicht dauerhaft feststecken. Klassenwechsel erzeugt keine Ausrüstung.

**Grenze** Keine separate Kampagne für jede Rolle.

## C04 · H13–H15 · Vorbereitung

**Voraussetzungen** C03  
**Seiten** 11, 16, 20  
**Bereich** Evakuierung, Lehrmeister und Tor

Warnwege, Wehrmodell mit beiden Kosten, Rüstung und Gefährtenwahl einrichten.

**Nachweis** Spieler können beide Konsequenzen vor dem Eintritt erklären. J prüft Kapitel mit und ohne Gruppencode.

**Grenze** Kein erzwungener Beruf oder Kauf.

## C05 · H16 · Die Kammern

**Voraussetzungen** C04  
**Seiten** 12, 25  
**Bereich** server.cjs, Begleiter und Instanz

Vier Phasen auf Grundlage des bestehenden Chors einzeln abnehmen. Erst Wachen, dann Veyr, Zwillinge und Malrec.

**Nachweis** Je Phase ein Fehlerlauf und Rückkehr. Eine Person mit vier KI-Figuren und fünf Menschen können gewinnen. Sechster Platz gesperrt.

**Grenze** Abschluss trennt Gruppensieg und persönliche Wahl.

## C06 · H17 · Beide Morgen

**Voraussetzungen** C05  
**Seiten** 13, 25  
**Bereich** Nachspiel und Speicherung

Zwei begehbare Schlussbilder aus dem Hof von H02, gespeicherte Spange, frühere Entscheidungen in kurzen Szenen zurückzahlen.

**Nachweis** Zwei Spieler wählen unterschiedlich. Nach Neuladen stimmen Ton, Rad, Arbeit, Spange und Tagebuch. Beide können danach zusammenspielen.

**Grenze** Keine wiederholte Hauptvergütung.

## D01 · Zehn Wahlgeschichten

**Voraussetzungen** C01 bis C04 nach Kapitel  
**Seiten** 14  
**Bereich** Spielinhalt und Weltzustand

N01 bis N10 je als Einzelauftrag. Jeweils Tätigkeit, Konflikt, sichtbare Folge, spätere Rückblickvariante und Text liefern.

**Nachweis** Für jede Geschichte einen Weg mit und ohne Abschluss prüfen. Der Hauptpfad bleibt offen. Folgen erscheinen nur bei rechtzeitigem Abschluss.

**Grenze** Je Durchlauf dieses Auftrags nur eine Geschichte ändern.

## D02 · Gesamtabnahme

**Voraussetzungen** C06 D01  
**Seiten** 28–31  
**Bereich** Test, Technik und Redaktion

Vollständige Einzel- und Gruppenläufe, Technikvergleich, deutsche Redaktion, Lizenzverzeichnis und Speicherprüfung.

**Nachweis** Messwerte statt Zielzahlen, bekannte Fehler und erneuter Test aller Blocker. Alle Endvarianten erreichbar, keine Verluste.

**Grenze** Keine Behauptung über zehn Stunden ohne Beobachtung.
