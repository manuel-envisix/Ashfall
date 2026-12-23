# Ashfall · Die achte Marke | Art Guide 01

**Status** Entwurf zur visuellen Prüfung. Die gewählte Variante ist A. Dieses Paket erteilt keinen Entwicklungsauftrag. Die PNGs sind KI-generierte Stilentwürfe. Die drei JPGs zeigen den vorhandenen Prototyp. Die Bilder dienen als Referenz für neue 3D-Arbeit. Keines davon belegt Animationen, verfügbare Modelle oder die Leistung im Browser.

## Wie die Freigabe funktioniert

1. **Stil wählen.** Vergleiche die beiden Hofbilder einmal aus einiger Entfernung. Welche Richtung fühlt sich wie dein Spiel an? Benenne auch ein konkretes Detail, das du aus der jeweils anderen Variante behalten würdest.
2. **Formen prüfen.** Bei der Kleidung zuerst Schnitt und Haltung anschauen, dann die Naht. Bei den Figuren die Berufe ohne Namen erkennen. Beim See in zwei Sekunden den nächsten begehbaren Schritt finden.
3. **Entscheidung festhalten.** Im Prüfbogen je Motiv ein Urteil und eine kurze Änderung eintragen. Das Ergebnis als Markdown speichern. Die Datei enthält Bildkennung und, falls gesetzt, die Position des Kommentars. Das Ergebnis bleibt lokal. Eine nicht bewertete Seite bleibt offen.
4. **Später im Spiel prüfen.** Nach ausdrücklichem Auftrag zuerst die Figur und einen Hof bauen. Einen ungeschnittenen Durchgang plus einen gekennzeichneten Rüstungsvergleich vorlegen. Erst dann über den Ausbau entscheiden.

Das entspricht einem üblichen Ablauf größerer Teams. Eine Stilentwicklung mit Varianten führt zu ausgewählten Zielbildern. Ein Art Guide hält Form, Material, Farbe und Regeln fest. Eine kleine begehbare Grafikprobe prüft die technische Machbarkeit. Eine kurze vollständig spielbare Strecke mit Eingaben und Konsequenzen ist der nächste Schritt, oft „Vertical Slice“ genannt. Die Studio-Bezeichnungen variieren.

## Vorrang bei Widersprüchen

- Die ausdrückliche Entscheidung des Nutzers und seine Änderungen gelten vor den Vorschlägen in diesem Dokument. Wenn zwei Freigaben kollidieren, die konkrete Abweichung im Prüfprotokoll benennen.
- Für den Handlungszustand gilt der Kampagnenplan. Für Kleidung gilt Bild 02, für die beiden Personen Bild 04. Die ausgewählte Hofvariante bestimmt den Grad der Vereinfachung aller übrigen Motive. Das Seebild legt den Verlauf des Wegs fest. Für Blickhöhe und Bildausschnitt gilt die Kameraregel.
- Eine Figur im Beispiel legt weder Geschlecht noch Körperbau der späteren Charakterauswahl fest. Die Rüstung ist ein Beispiel der Eisenwache. Andere Rollen behalten ihren im Arbeitsbuch beschriebenen Schnitt.
- Falls eine Auswahl „Ändern“ oder „Verwerfen“ lautet, zuerst einen Ersatz für genau dieses Motiv zur Sichtung vorlegen. Kein stilles Übernehmen. Kommentare an Bestandsbildern beschreiben den Ausgangspunkt. Eine Freigabe für Bilder ersetzt keine gesonderte Freigabe für eine Änderung am Spiel.
- Ohne 3D-Quelle die Lücke angeben. Konzeptbilder sind weder Spieletexturen noch flache Hintergründe für den Laufweg. Bilder und Entwurfsdaten außerhalb des veröffentlichten Spielordners halten.

## Bildregeln

### Farbe und Materialien

Orientierung für die Malerei in neutralem Licht. Diese sRGB-Farben bilden eine vorgeschlagene Palette. Sie sind keine gemessenen Albedo-Werte. Die Figur muss auch in Graustufen lesbar bleiben.

| Anker | sRGB | Anwendung |
|---|---|---|
| Leinen | #C9B89B | heller Schwerpunkt am Anfang, gedämpftes Creme im Speicher |
| Rostwolle | #854934 | Wiedererkennung der ersten Jacke, später in kleinen Flächen unter dem Schutz |
| Blauer Faden | #5483B8 | an der linken Schulter und an Ilvas Garn, niemals leuchtend |
| Schiefer | #515D60 | ruhige kühle Flächen im Fels und in der Ferne |
| Eiche | #533C2C | tragende Balken, Kanten heller, Nässe dunkler |
| Erle | #5D693D | Vegetationsgruppen mit warmen Spitzen und kühlem Schatten |
| Esse | #E9A052 | kleiner aktiver Glutkern, kein allgemeiner Orangefilter |

Große Flächen aus Figur, Weg und Architektur zuerst als einfache helle oder dunkle Formen lesen. Danach Nähte, Fugen und Scharten ergänzen. Nässe dort konzentrieren, wo Wasser bleibt. Trockene Steine unter dem Dach. Tuch saugt Licht, nasses Holz spiegelt in Streifen, Stahl zeigt harte Glanzkanten. Unlackiertes Metall erhält eine metallische Oberfläche, Stoff, Rost und Leder eine nichtmetallische. Keine eingebrannten Glanzpunkte auf drehenden Teilen.

### Kamera, Spielraum und Sollbild

Die aktuelle Perspektive nutzt 54° vertikales Sichtfeld, Neigung 0,12 rad und einen Standardabstand von 7,65 Einheiten. Die Kamera kann bei Kollision näher kommen. Quellen sind world.js, Einstieg, und game.js, Funktion camera. Für die spätere Probe zunächst dieselbe Perspektive als Vergleich sichern.

Ziel für einen frei begehbaren Weg ohne Hindernis hinter der Kamera sind 25–33 % sichtbare Figurenhöhe vom Scheitel bis zur Sohle. Bei 1366 × 768 entspricht das rund 192–253 px, bei 1920 × 1080 rund 270–356 px. Füße oberhalb der mittleren Aktionsleiste halten. Im geplanten Maßstab von 1 Einheit je Meter bei 1,75 m Körperhöhe mit rund 5,8–6,4 m Abstand und 54° beginnen. Danach nach Bildmaß einstellen. Bestehende Spielwerte und die neue Skala getrennt behandeln. Ein Gespräch erlaubt mehr Nähe. Die Kamera bleibt lösbar.

Vergleich bei 1366 × 768, zusätzlich 1920 × 1080 und 1024 × 600. Datum, Version, Position, Blickrichtung, Sichtfeld, Abstand, Wetter und Ausrüstung festhalten. Pro Einstellung die volle Oberfläche und den reduzierten Modus F8 zeigen. F8 lässt Teile der Oberfläche wie die Balken sichtbar. Eine vollständig freie Aufnahme separat bezeichnen. Die Bildgrenzen des Prüfbogens sind eine Orientierung für den Abstand.

### Bewegungsregeln

Beim Anhalten lastet das Gewicht auf dem vorderen Fuß. Ein Schritt auf der Treppe setzt auf der Oberseite auf. Beim Tragen halten beide Hände den Ballen. Beim Absetzen lösen sich die Finger vor dem Wegziehen. Beim Armheben verschiebt sich der Ärmel. Der Stich bleibt Teil des verformten Kleidungsstücks. Eine Tasche folgt dem Schritt leicht verzögert. Keine durchgehenden Überschneidungen von Arm und Brust, Gurt und Hals, Schuh und Stufe. Die Schritte an die zurückgelegte Strecke koppeln.

### Technische Übergabe

- Für A02 einen bearbeitbaren, maßstäblichen Grundkörper mit Skelett, nutzbaren Fingern und einer Bindepose bereitstellen. Koordinaten, Einheiten, Quellen und Rechte dokumentieren. Gemeinsames Skelett für dieses Körpermodell und seine Kleidung. Hände, Rücken, Gürtel und Kopf erhalten benannte Haltepunkte. Verdecktes Gewebe ausblenden.
- Ausgangsdatei archivieren, glTF 2.0 als GLB für Three.js. Eigene Posen für Held und C-Menü prüfen. Ein Wechsel im Porträt darf die Weltfigur nicht verdrehen. Einfache und mittlere Detailstufen aus derselben Silhouette ableiten.
- Als Versuchswert 25.000–45.000 sichtbare Dreiecke für die Hauptfigur samt Kleidung und 4–7 Materialgruppen. Texturkompression und Materialzusammenlegung erst nach Sichtvergleich. Fernschatten, Spiegelungen und Blätter vereinfachen, bevor Hände oder Schulterlinie leiden.
- Zwölf Bewegungen für die Probe. Ruhezustand, Gehen, Laufen, Stoppen, links und rechts ausweichen, Drehen, Anheben, Tragen, Absetzen, Anziehen und einfacher Hieb. Hinzu kommen Gesten von Bram und Lysa. Ein Modell in Bindepose genügt zur Prüfung des Schnitts. Für die Bewegungsfreigabe braucht es die Spielkamera.


## Die fünf Entscheidungen im Prüfbogen

### 1 · Der Hof nach dem Regen

**Welcher Hof passt zu Ashfall?** A gibt die Materialien vor. Von B würde ich die klaren Umrisse und ruhigeren Flächen übernehmen. Wie diese Mischung wirkt, zeigt das Tor.

A · Naturnah · Kühle Ferne und Gebrauchsspuren. Holz, Wolle und nasser Stein reagieren unterschiedlich auf Licht.

B · Stilisierter · Größere Farbflächen, gröbere Felsformen und klare Dachkanten. Die stärkere Sättigung ist eine Stilentscheidung.

- **Hof mit Richtung** Flache Werkhalle links, hoher Speicher rechts. Die Kurve führt ins Dorf. Vom See ist hier noch nichts zu sehen.
- **Erst der Probehub** In H01 und H02 steht das Rad. In A fließt zu viel Wasser. Erst für H03 darf es kurz anlaufen. Anschließend tropft es nach.
- **Gebrauchsspuren** Regen bleibt in den Rinnen. Die Traufe hält den Boden darunter trocken. Blattgruppen lassen den Weg nach oben frei.

### 2 · Die erste eigene Jacke

**Stimmen Abstand und Bildaufbau?** Als erste spielbare Probe empfehle ich diesen Blick. Die normalen Laufwege dürfen etwas mehr Platz lassen. Für den Abstand auf freier Strecke ist das Seebild maßgeblich.

Durchs Tor · Vorschlag für die Spielansicht. Die Figur füllt rund 34 % der Höhe. Am Rand des Tors kann die Kamera etwas näher rücken.

Näher · Der Hof aus A mit rund 41 % Figurenhöhe. Diese Nähe eignet sich für den Torbogen. Sie kostet im freien Lauf Übersicht.

- **Standort** Der dunkle Durchlass rahmt den Weg. Nach Verlassen des Tors fährt die Kamera sanft zurück. Kein Sprung durch die Mauer.
- **Lesbarkeit** Am Boden sind beide Stiefel erkennbar. Die Hauptfigur bleibt auch bei eingeblendeter Aktionsleiste frei sichtbar.
- **Erstes Ziel** Links wartet Bram, rechts steht Lysa. Der Haken zeigt auf die Ladestelle. Am Treppenabsatz kann die Figur umkehren.

### 3 · Drei Leben derselben Jacke

**Fühlt sich der Aufstieg verdient an?** Die Körperform bleibt gleich. Die Schultern werden durch die Kleidung breiter. Die Reparatur am linken Schulterblatt ist der persönliche Faden durch die Geschichte.

Drei Stufen · Formstudie für eine einzelne Testperson. Von links nach rechts siehst du die Ankunft, den ersten Lohn und die späte Eisenwache.

- **H01 · Ohne Besitz** Ankunft in grobem Leinen mit Riss am linken Ellenbogen, Kordel und abgetragenen Wickeln. Leere Hände und kein Wappen.
- **H02 · Der erste Lohn** Kurze rostbraune Wolljacke, kleine blaue Naht links oben und dunkler Flicken rechts unten. Das helle Unterhemd bleibt sichtbar.
- **H15 · Eisenwache** Unter den Platten bleibt der gesteppte Stoff sichtbar. Der Kragen schützt den Hals. Die Kanten lassen die Arme frei.

### 4 · Bram und Lysa

**Erkennst du beide Berufe auf Anhieb?** Wenn die Namen verschwinden, sollen schon die Haltung, das Werkzeug und die Hände verraten, was diese Menschen im Tal tun.

Gespräch · Gemeinsame Figurenstudie. Im Spiel bleiben beide an ihren Arbeitsplätzen, bis der Ablauf sie im Hof zusammenführt.

- **Bram** Breiter Stand, rußige Lederschürze, nur ein Schutzärmel. Vor dem Gespräch legt er das Eisen ab. Beim Schlag reagieren Zange und Werkstück.
- **Lysa** Kopftuch, ockerfarbener Überwurf und Nadelkissen. Sie hebt die Webkante gegen das Licht. Beim blauen Stich hält ihre Hand inne.
- **Gemeinsamer Blick** Die Augen führen zum Faden. Die Finger bleiben am Stoff. Die Kamera lässt sich lösen. Das Bild gibt keine starre Zwischensequenz vor.

### 5 · Der Weg am Spiegelsee

**Würdest du ohne Pfeil weiterfinden?** Der helle Fall zieht den Blick an. Die Spur im Boden führt zur kleinen Tür beim roten Tuch. Beim zweiten Blick erklärt das Gerinne, wie das Wasser den Ort versorgt.

Zielbild · Mit rund 31 % Figurenhöhe ist dies die Referenz für freies Gehen. Das Wasser bleibt links, der Weg öffnet sich rechts.

- **Drei Tiefen** Vorn Kies und Schilf. In der Mitte Steg und Felsband. Hinten voneinander getrennte, zunehmend hellere Bergrücken.
- **Wasser mit Ursache** Ein Hauptfall, ein dünner Stufenlauf und ein Abzweig. Beim Absenken werden zuerst die Tritte sichtbar, dann öffnet sich der Durchgang.
- **Ziel im Gelände** Die Spur findet am Zaun vorbei zur Wartungstür. Dach und Tuch machen sie auch ohne Farbhinweis auffindbar.

## So werden Abweichungen aufgelöst

| Detail | Verbindlicher Vorschlag für eine spätere Probe |
|---|---|
| Riss im Hemd | Die Hofbilder setzen ihn rechts. Bild 02 gibt den linken Ellenbogen vor. |
| Blaue Naht | Am oberen linken Schulterblatt der Figur, jeweils aus Sicht der tragenden Person. Beim See liegen die Stiche rechts. Für H09 Naht nach links und Riemen von rechts oben zur linken Hüfte führen. Der Riemen darf die Naht nicht verdecken. |
| Rad am Hof | In 01 kommt Wasser an. Bis zum Probehub H03 bleibt der Zulauf gesperrt. Die Schaufeln sind nass. Etwas Glut für die Handarbeit ist erlaubt. |
| Maßstab am See | Bild 03 zeigt zusätzlich ein Rad am See. Es ist kein zweites gefordertes Hammerwerk. Die räumliche Verbindung von Gerinne und Hauptrad wird auf dem Ortsplan gelöst. Ein Gebäude am See darf diese Verbindung nicht verdoppeln. |
| Haltung und Identität | Für Bram gelten das ältere Gesicht, der graue Bart und der einzelne Schutzärmel aus 04. In der Ferne bleibt dieselbe Person erkennbar. Für das Gespräch auf die Hände achten. Radgröße und Ladekran stammen aus der Hofansicht. |
| Kamera | Der Hof lässt die Person rund 41 % der Bildhöhe einnehmen, das Tor 34 %, der See 31 %. Die ersten beiden sind nähere Einstellungen. Im freien Lauf den Maßstab am See prüfen. Die Stiefel im Torbild für die normale Aktionsleiste etwas höher ins Bild setzen. |

## Erste spätere Probe aus dem Arbeitsbuch

Erst nach Entwicklungsauftrag. Die Abhängigkeiten und Zuständigkeiten der bisherigen 25 Arbeitspakete gelten weiter. Die ersten acht reichen für diese Sichtung.

| Paket | Was zur Prüfung vorliegt |
|---|---|
| A01 | Unveränderte Vergleichsbilder, gespeicherte Kamerapositionen und Hardwaredaten. In view-test.cjs und mark-test.cjs werden einzelne Bilder erzeugt. Laufzeit in einer normal rendernden Fassung erfassen. |
| A02 | Ein Körper, drei Kleidungssätze, Bewegungsdateien und Herkunftsnachweis. Sichtprüfung gegen 02 aus gleicher Höhe. |
| A03 | Ein Testplatz mit Laufkamera und getrenntem Porträt. Je ein Referenzbild bei Wolken, Gegenlicht und Innenlicht. |
| A04 | Gehen, Treppe, Tragen, Anhalten, Anziehen. Standfuß, Handkontakt und die Position der Jackennaht aus der Nähe und in Bewegung kontrollieren. |
| A05 | Gleicher Laufweg in den drei Kleidungssätzen. Ohne Namen, gleiche Tageszeit und Kameradaten. Zusätzlich ein Durchgang in Graustufen für die Form. |
| A06 | Lysa hebt Tuch an und hält inne. Bram legt die Zange ab. Berufe auch im normalen Abstand ohne Namensschilder und Ringe erkennbar. |
| A07 | Hofmodell mit Plane, Rinne, Rad, Speicher und Lastentreppe. Für die spätere Skala 1,75 m Körperhöhe, rund 2,1 m lichte Türhöhe und 3,5 m Raddurchmesser testen. Begehbare Seitentür als zweiten Weg vorsehen. |
| A08 | 90 Sekunden direkt im Browser. Bewegungsablauf und Messwerte liefern. Die Rüstung ist ein separat gekennzeichneter Testzustand. Offene Fehler nennen. Der See bleibt Referenz für einen späteren Abschnitt. |

### Ablauf des Nachweises für A08

| Zeit | Beobachtung |
|---|---|
| 00–12 s | Unter der Plane aufstehen, ins Streulicht treten. Feuchtes Leinen, leere Hände, Rad in Ruhe. |
| 12–28 s | Stufen steigen, auf dem Absatz abbremsen, drehen. Keine gleitenden Füße oder verdeckte Kamera. |
| 28–43 s | Lysa hält inne. Blick, Hände und Faden sind im selben Moment lesbar. |
| 43–57 s | Jacke anlegen und denselben Durchlass passieren. Beide Schuhe und die Naht bleiben im Bild. |
| 57–73 s | Bram legt die Zange ab. Nach einem Probehub stehen Hammer und Rad wieder still. |
| 73–90 s | Wechsel in den ausgewiesenen späten Testzustand. Gleicher Weg in H15-Ausrüstung. |

### Freigabekriterien

- Vorher die Bilder 01 bis 06 mit dem Prüfbogen bewerten. Der nächste Agent übernimmt die exportierten Urteile und nennt bei Abweichungen Bildkennung, Beobachtung und Korrektur. Keine angenommene Zustimmung aus leeren Feldern.
- Später fünf Personen, die den Entwurf nicht kennen, die drei Stufen in gemischter Reihenfolge und die beiden Berufe ohne Namensschilder erkennen lassen. Ziel für die Probe sind vier richtige Zuordnungen von fünf Personen für alle drei Stufen und beide Berufe. Ein anderes Publikum als die heutigen Betrachter der erklärten Bilder einsetzen.
- Die Route mit voller Darstellung auf zwei benannten Geräten je dreimal messen. Integrierte Grafik bei 720p und Mittelklasse bei 1080p. Browser, Treiber, Pixelverhältnis, tatsächliche Renderauflösung, Qualitätsmodus, Median und 95. Perzentil der Bilddauer melden. Ohne echte Hardware gilt die Leistung als offen.
- Versuchsziele des Arbeitsbuchs. 720p mit 30 Bildern/s und 95 % der Bilder in höchstens 38 ms. 1080p mit 60 Bildern/s und 95 % in höchstens 22 ms. Speichertrend nach 50 Kleidungswechseln sowie fünf Spieler und zwölf Testfiguren getrennt prüfen. Kalten Start separat messen. Erstes Steuerungsziel unter 8 s bei 25 Mbit/s und höchstens 12 MB komprimierten Erstdaten. Diese Zahlen sind Ziele für das Spiel und betreffen nicht den Bildband.
- Bei unklarer Form Schnitt und Umriss neu vorlegen. Bei unklarer Bewegung dieselbe Strecke nach Korrektur des Kontakts wiederholen. Bei Leistungsproblemen vereinfachte Umgebungsstufen mit unveränderter Hauptfigur vergleichen. Erst danach die ersten 45 Minuten H01–H03 als spielbaren Ausschnitt mit tatsächlicher Annahme, Lohn und Wiederaufnahme planen.

## Quellen und Übergabe

Alle PNG-Dateien sind eigens erstellte KI-Visualisierungen. Die unveränderten Aufnahmen pass.jpg, see.jpg und character.jpg stammen aus dem vorhandenen Spielstand des Projekts. Das Paket ergänzt „Ashfall – Die achte Marke“, Arbeitsbuch S. 15–23 und 28–30. Die ursprüngliche Auftragsliste liegt hier als Auftraege.csv bei.

Spätere Übergabe an einen Agenten mit kleinem Kontext

> Lies zuerst das ausgefüllte Prüfprotokoll, die Rangfolge im Art Guide und die passende Zeile der Auftragsliste. Öffne nur die zugehörigen Bildreferenzen. Nenne vor Beginn das eine ausdrücklich beauftragte Paket und seinen prüfbaren Abschluss. Behalte Spielstand, Handlung und alle anderen Pakete unverändert. Zeige das Ergebnis im echten Zielmedium mit denselben Kameradaten. Kennzeichne fehlendes Ausgangsmaterial und ausstehende Messungen. Beende die Arbeit nach diesem Paket.

