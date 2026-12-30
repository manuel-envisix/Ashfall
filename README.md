# Ashfall – Die achte Marke

Beim Start ein Konto erstellen oder „Lokale Charaktere“ wählen. Über Esc kommst du zurück zur Auswahl. Musik und Effekte sind getrennt schaltbar. „Reduzierte Grafik“ senkt den Aufwand für WebGL 2. Wer Probleme mit dem Grafiktreiber hat, kann „CPU-3D“ wählen. Diese Variante zeichnet vereinfachte Gebäude, Figuren und Gelände mit einer eigenen perspektivischen Dreiecksberechnung. Bei fehlendem WebGL 2 oder Verlust des Grafikkontexts übernimmt CPU-3D automatisch. Esc zeigt den aktiven Modus an. Über die Charakterauswahl lässt sich WebGL erneut versuchen. Für den geschlossenen Test siehe [Pre-Release](DEPLOY.md).

Im Chor führen türkisfarbene Kreise zu vier Handrädern. Mit F kann die Gruppe einmal je Kammer die Wachen verlangsamen, Veyr unterbrechen, die Zwillinge blockieren oder die Gruppe heilen. Umschalt + F leert alle persönlichen Truhen in Reichweite. Unter Esc lässt sich das Sammeln beim Öffnen einer Truhe dauerhaft einschalten.

Am Osthang jagt der Rostläufer. Bringe Falk drei Schwungfedern und ein Wolfsfell für einen Moosumhang. Tab bevorzugt Gegner vor dir. Im Chor zeigt das Ritual die verbleibende Zeit und meldet, ob du sicher stehst.

Neue Figuren beginnen mit Namenswahl, sechs Klassen und vier Haarfarben. Mit C öffnest du den Charakterbogen samt Beutel. Ziehe Kleidung auf den Platz oder zurück in den Beutel. Rechtsklick auf Gegenstände wechselt die Ausrüstung. Rechtsklick auf Figuren und Beutetruhen interagiert in Reichweite.

**Spielbarer Prototyp · Richtung A**. Starte mit Node.js 24 oder neuer. Im Git-Checkout zuerst `npm ci`, dann `npm start`. Im fertigen ZIP genügt `node server.cjs`. Öffne http://localhost:3000.

Heb mit **F** die Plane an, gehe mit **W** durchs Tor und sprich rechts mit Lysa. Nimm ihren Auftrag ausdrücklich an. Die goldene Raute auf der Karte zeigt den nächsten Ort. Mit **L** wechselst du den verfolgten Auftrag. **X** setzt den Ballen ab, du kannst ihn am Wagen wieder aufnehmen. Nach der Abgabe kannst du die Jacke sofort oder später mit **B** anziehen.

Es gibt 17 Hauptaufträge und zwanzig Wahlgeschichten. Die Waffe kommt bei der sechsten Aufgabe, die freie Spezialisierung nach der zwölften. Bei Lysa nimmt man den Auftrag für den Chor an. Der Ausgang der Geschichte bleibt persönlich. Alte Charaktere behalten ihr freies Spiel. Für die Kampagne bei der Anmeldung einen freien Platz wählen.

[Plan und Richtung A](Planung/Richtung-A.md) · [Kampagne](Planung/02_Arbeitsbuch.md)

Alle Laufzeiten sind Ziele. Das Tal ist noch kompakt, viele Handlungen sind als interaktive Dialoge, Wegpunkte und Reihenfolgen umgesetzt. Die Figuren sind eigene prozedural erzeugte Skelettmodelle. Die vier Kämpfe im Chor verwenden noch den bisherigen Kampfablauf. Für die 3D-Qualität und Leistung auf echter Hardware steht eine Abnahme aus.

## Freies Spiel für bestehende Figuren

## Dein erster Tag am Rabenpass

Sprich am Markt mit Wächter Elric und nimm „Wölfe vor dem Tor“ an. Erst danach zählen die Abschüsse. Nördlich des Marktes patrouillieren die Wölfe. Plündere ihre Truhen, bevor du nach spätestens drei Minuten die Beute verlierst. Bei einem Fragezeichen kannst du den Auftrag persönlich abgeben.

Bram und Lysa bieten Aufgaben und Waren an. Wähle im Gespräch „Handeln“. Im Verkaufsfenster kannst du einzelne Gegenstände aus dem Rucksack verkaufen. Angelegte Ausrüstung bleibt geschützt. 100 Silber ergeben 1 Gold. Die Waffen werden je Klasse gespeichert. Rüstung, Stiefel und Umhang nutzen alle Klassen desselben Charakters. Die Anzeige SPS schätzt den Schaden pro Sekunde beim Grundangriff ohne vorübergehende Verstärkungen.

## Lehrstellen und Erkundung

Öffne die Karte mit Umschalt + M und klicke auf einen Ort, um einen Wegpunkt zu setzen. Das rote Kreuz auf der kleinen Karte weist die Richtung. Der Wegpunkt verschwindet beim Erreichen oder beim Neuladen. Mehrere Lehren können unabhängig voneinander abgeschlossen werden. Nach jeder Lehrprobe kostet der Unterricht 8 Silber.

| Person | Wo du sie findest | Was sie anbietet |
|---|---|---|
| Bram | Westlicher Marktstand | Nach „Feuer und Eisen“ kannst du deine Klassenwaffe für 22 Silber fertigen und für 15 Silber die Schleiftechnik lernen. |
| Falk | Westlich des Nordwegs vor dem Steg | Untersuche die Jagdzeichen. Nach der Ausbildung geben gewöhnliche Wölfe zwei Felle. Falk zahlt 5 Silber pro Fell oder zeigt dir, wie du einen Umhang nähst. |
| Mara | Südviertel östlich der Straße | Sammle Wassersterne am Spiegelsee. Drei Heiltränke kosten danach 4 Silber. Ein einmaliges Elixier erhöht deine Lebenspunkte dauerhaft. |
| Nero | Südviertel westlich der Straße | Vermesse drei Punkte zwischen Südtor und Nordbogen. Entscheide anschließend zwischen 15 zusätzlichen Lebenspunkten und 35 Silber. Die Wahl bleibt im Spielstand gespeichert. |

## Klassen und Gruppen

Mit H wählst du am Pass eine von sechs Spezialisierungen der Aschenwacht. Die Vorhut kämpft als Eisenwache oder Duellant, der Waldläufer als Langbogen oder Frostjäger, der Zirkel als Feuermagier oder Lichtrufer. Jede Stufe gibt zwei Talentpunkte. Jede Spezialisierung hat eine eigene Verteilung. Die Eisenwache erzeugt mehr Bedrohung und kann Gegner provozieren. Lichtrufer heilen mit 2 das gewählte Gruppenmitglied oder automatisch den schwersten Verwundeten und mit 3 die Gruppe.

Mit O kannst du bis zu vier Mitspieler einladen. Einladungen verfallen nach 30 Sekunden. In der Nähe eines besiegten Gegners erhalten Gruppenmitglieder innerhalb von 30 Metern eigene Beute und Fortschritt für passende angenommene Aufträge. Beginne Gruppennachrichten mit `/p `.

Für „Der versunkene Chor“ bietet Elric vier Aufgaben an. Öffne mit J das Verlies und vereinbare mit deinen Freunden denselben Gruppencode. Beim Eintritt verlässt du die Gruppe im Freien. Der erste Teilnehmer legt fest, ob freie Plätze durch KI-Gefährten besetzt werden. Sie machen Platz für weitere Spieler. Die Gruppe fasst maximal fünf Charaktere. Bezwingt die Wachen, Bruder Veyr, die Zwillinge und Fürst Malrec. Weicht den roten Kreisen aus. Plündert vor dem Verlassen mit J. Wenn der letzte Spieler geht, wird die Instanz geschlossen.

## Steuerung

| Taste | Funktion |
|---|---|
| W / S | Vorwärts / rückwärts |
| A / D und Q / E | Drehen und seitlich laufen |
| Linke / rechte Maustaste ziehen | Kamera schwenken / Richtung ändern |
| Beide Maustasten / Mausrad | Laufen / Abstand ändern |
| Leertaste / Num / Num-Division | Springen / Dauerlauf / Gehen |
| Tab / Umschalt + Tab | Nächstes / vorheriges Ziel |
| Links- / Rechtsklick | Auswählen / angreifen oder ansprechen |
| F / T | Interagieren / automatischer Angriff |
| Umschalt + Rechtsklick | Truhe vollständig plündern |
| 1 bis 8 | Angriffe, Fähigkeiten und Heiltrank |
| 9 / 0 | Verband / Heimkehr, außerhalb des Kampfes stehen bleiben |
| Tasten rechts neben 0 | Gegnernamen / Reiselaterne |
| F8 / V | Reisemodus / Gegnernamen |
| C / B / L | Charakter / Rucksack / Tagebuch |
| M / Umschalt + M | Talente / Karte |
| H / J / O | Klassen / Verlies / Gruppe |
| F2 bis F6 / G | Heilziel auswählen / Angriffsziel übernehmen |
| Eingabe / F1 / Esc | Chat / Hilfe / Abbruch oder Menü |

Ziehe Fähigkeiten auf andere Plätze der Aktionsleiste, um sie zu tauschen. Unter Esc kannst du die Belegung zurücksetzen und zwischen Bergland und Klötzchenlandschaft wechseln. Ein Landschaftswechsel lädt das Spiel neu. Die Wasserfälle und der See gehören zum Bergland.

## Stand des Prototyps

Der Rabenpass ist ein begrenztes Gebiet. Gebäude haben einfache Kollisionsflächen. Viele Dekorationen sind durchlässig. Die Festung am Horizont ist Kulisse. Die Menüs pausieren das Spiel nicht. Gastspielstände liegen im Browser und sind an die jeweilige Adresse gebunden. Nach dem Neuladen beginnt der Charakter wieder am Markt. Der Server steuert Gegner, Gruppen und Instanzen, vertraut aber den Angaben der Clients zu Bewegung, Leben und Schaden. Konten und ihre fünf Spielplätze liegen in SQLite. Nutze den Server nur in vertrauenswürdigen Netzwerken.

## Entwicklung und Quellen

Mit `npm ci` die Entwicklungswerkzeuge installieren. `npm start` baut und startet das Spiel. Nach Änderungen am Client reicht `npm run build`. Änderungen an server.cjs und roles.json benötigen einen Serverneustart. Bei laufendem Server auf Port 3000 prüfen `npm test`, `node mark-test.cjs` und `node view-test.cjs` die Spielabläufe. Die Browserprüfungen erwarten Chromium unter /usr/bin/chromium, steuern die Figur teilweise direkt und rendern ausgewählte Bilder.

Die Lizenzen für Three.js und Cinzel liegen im Verzeichnis licenses. Die eingefärbten Symbole von [Game-icons.net](https://game-icons.net/) stammen von Lorc, Delapouite, John Colburn und weiteren Mitwirkenden über react-icons und stehen unter [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Die Auswahl ist in icons.json gespeichert. Die [Texturen von Poly Haven](licenses/PolyHaven.md) sind CC0.

Als Gestaltungsreferenzen dienten die Nutzerbilder, die [Steam-Bilder zu Gothic II](https://store.steampowered.com/app/39510/) und die [Beschreibung von Spielwelt und Entwicklungssystem](https://de.wikipedia.org/wiki/Gothic_II). Die Referenzbilder sind nicht Bestandteil des Spiels.

## Prüfung der Kampagne

Bei gestartetem Spielserver führt `npm run test:story` die Datenprüfung und den Chromium-Durchlauf bis H17 aus. Der Browsertest setzt die Figur zu den Orten, simuliert Kampfsiege und rendert ausgewählte Szenen. `node raid-test.cjs` prüft die vier Kämpfe getrennt über WebSockets. Die Tests ersetzen keinen zeitlich gemessenen Durchlauf mit menschlichen Spielern.

### Vom Südtor bis zum letzten Schichtbuch

- Hebe mit F die Plane an und sprich bei Lysa am Speicher vor. Im Tagebuch (L) kannst du jederzeit wieder die Hauptgeschichte verfolgen. Mit X legst du den Ballen ab und kannst ihn am Wagen erneut aufnehmen.
- Beim sechsten Auftrag erhältst du deine erste Waffe. Wähle mit Tab einen Gegner und greife mit 1 an. Erst nach Annahme der jeweiligen Aufgabe zählen die Siege.
- Nimm „Der versunkene Chor“ bei Lysa an. Über J oder einen Klick auf das Ziel öffnest du das Verlies. Mit Gefährten lassen sich die vier Kämpfe auch allein spielen. Nach dem Sieg kehrst du über J zum Rabenpass zurück und meldest dich wieder bei Lysa.
- Am Wehr ist die Wahl endgültig. Nach Abgabe des letzten Auftrags hält L den Epilog fest. Die zwanzig Nebengeschichten bleiben spielbar. Ein später abgeschlossener Auftrag verändert die letzte Nacht im Schichtbuch nicht.

Für den längeren Test auf einem separaten lokalen Server in einem Terminal `PORT=3146 node server.cjs` starten und in einem zweiten `PORT=3146 npm run test:durchlauf` ausführen. Dafür muss Chromium unter /usr/bin/chromium installiert sein. Der Test versetzt die Figur zwischen Zielen und deaktiviert die laufende 3D-Ausgabe. Er spielt mit echten Serverkämpfen bis nach dem Chor, lädt diesen Testspielstand für beide Ausgänge und prüft das Tagebuch nach erneutem Laden. Die Datenprüfung kontrolliert die Erreichbarkeit der Gesprächs- und Auftragsorte auf dem Kollisionsraster in Viertelmeterschritten.
