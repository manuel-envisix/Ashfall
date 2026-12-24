# Übergabe · Ashfall auf dem Homeserver

Ziel ist **https://ashfall.envisix.at** als geschlossene Pre-Release hinter Cloudflare Access. Der Host benötigt Docker Engine und Compose v2. Es werden weder Node noch npm auf dem Host benötigt. Das Image verwendet Node 24, den vorgebauten Server dienst.cjs und das Verzeichnis public. Der WebSocket und die Spiel-API laufen über denselben Hostnamen wie die Webseite.

## 1 · Vorbereitungen

- Vorhandene Docker-Projekte, Port 3180, Tunnel und DNS-Einträge prüfen. Bestehende Dienste und Routen erhalten. Eine einzelne Instanz starten, da die gemeinsame Spielwelt im Arbeitsspeicher liegt. Kein Portforwarding am Router.
- Mit einem bis zwei freien CPU-Kernen, ein bis zwei GB freiem RAM und fünf GB freiem Speicher für 5–10 Spieler planen. Ein kurzer lokaler Test mit zehn simulierten Spielern im Tal ergab rund 46 MiB Spitzenspeicher im Node-Prozess und 2,7 Mbit/s ausgehende WebSocket-Nutzdaten. Das entspricht bei gleichbleibender Belegung rund 1,2 GB pro Stunde zuzüglich Protokollaufwand. Anmeldungen, Downloads, Proxy, Betriebssystem und andere Dienste kommen hinzu. Kein Nachweis einer Obergrenze.
- Als Quelle das bereitgestellte Paket entpacken oder den getesteten Commit aus https://github.com/manuel-envisix/Ashfall.git auschecken. Ins Projektverzeichnis wechseln. Den Compose-Projektnamen bei Updates beibehalten, damit das Volume ashfall_saves wiederverwendet wird.

```sh
docker compose -p ashfall config --quiet
docker compose -p ashfall up -d --build --wait spiel
docker compose -p ashfall ps
curl -fsS http://127.0.0.1:3180/ | grep Ashfall
docker compose -p ashfall exec -T spiel node < smoke.cjs
```

Der lokale Port ist nur an Loopback gebunden. Der WebSocket akzeptiert als Browser-Origin ausschließlich https://ashfall.envisix.at. Das ist bei einem lokalen Browser-Test zu beachten.

## 2 · Cloudflare absichern

1. Im richtigen Cloudflare-Konto die Zone envisix.at prüfen. Vor Veröffentlichung in Zero Trust eine selbst gehostete Access-Anwendung für ashfall.envisix.at ohne Pfadeinschränkung anlegen. Nur die vom Eigentümer freigegebenen E-Mail-Adressen oder Gruppen zulassen, beispielsweise per Einmalcode. Ohne Freigabeliste den Zugriff geschlossen lassen. Keine Bypass-Regel.
2. Für den Host WebSockets aktivieren und HTTPS erzwingen. Cache für diesen Host umgehen, besonders die API und game.js. Keine HTML- oder JavaScript-Umschreibung. Keine Cross-Origin-Freigaben. Der Dienst benötigt POST auf /register, /login, /slots, /save und /logout, den Header X-Ashfall und WebSocket-Upgrade auf /.
3. Genau eine der folgenden Tunnelvarianten verwenden. Bei einer veröffentlichten Anwendungsroute im Dashboard wird der DNS-Eintrag üblicherweise mit angelegt. Vorhandene Einträge nicht blind überschreiben. Kein A-Record auf die Heim-IP.

### A · Cloudflared läuft direkt auf dem Host

Im vorhandenen Tunnel die veröffentlichte Anwendungsroute ashfall.envisix.at auf den HTTP-Dienst http://127.0.0.1:3180 legen. Bestehende Routen beibehalten. Bei lokal verwalteten Tunneln die Ingress-Regel vor dem abschließenden Catch-all einfügen, Konfiguration validieren und die DNS-Route zum gewählten Tunnel setzen.

### B · Cloudflared läuft bereits in Docker

Den bestehenden Connector zusätzlich dauerhaft ins Netzwerk ashfall_default aufnehmen, z. B. als externes Netzwerk im Compose-Projekt des Connectors. Das bisherige Netzwerk beibehalten. Als Dienst http://spiel:3000 verwenden. Bei Namenskonflikten zuerst einen eindeutigen Netzwerkalias setzen.

### C · Neuer eigener Tunnel

Nur falls kein passender Connector existiert. Im Dashboard einen verwalteten Cloudflare Tunnel anlegen. Tunnel-Token ausschließlich auf dem Host in einer Datei .env mit Modus 600 als TUNNEL_TOKEN hinterlegen. Niemals Token in Git, Chat oder Logs schreiben. Docker-Administratoren können die Umgebung einsehen. Die Route im Tunnel zeigt auf http://spiel:3000.

```sh
docker compose -p ashfall --profile tunnel up -d --wait
docker compose -p ashfall --profile tunnel ps
```

## 3 · Abnahme

- Inkognito ohne Freigabe muss Access die Spielseite sperren. Mit zugelassenem Konto anmelden, danach ein eigenes Ashfall-Konto anlegen. Das gemeinsame Spiel ist ein Prototyp. Die Spielstände kommen vom Client, Gastnamen und Werte sind manipulierbar. Keine Passwortwiederherstellung. Ein eigenes Testpasswort wählen.
- Zwei freigegebene Browser verbinden, in der Netzwerkanzeige den WebSocket-Status 101 prüfen, im Tal einander sehen und über O eine Gruppe bilden. Musik, Rechtsklick, Questannahme, Spielstandwechsel und erneutes Einloggen prüfen.
- Vor der Einladung weiterer Tester den Spielcontainer neu starten und prüfen, dass der Charakter nach Neuanmeldung bleibt. Ein Neustart trennt Gruppen und beendet Instanzen. Gastspielstände sind an Browser und Domain gebunden. Private Vorschau und Homeserver teilen keine Konten.
- Bei Fehlern zuerst `docker compose -p ashfall logs --tail=80 spiel` prüfen. Bei 502 Zieladresse und Tunnelnetz kontrollieren, bei WebSocket 401 den Origin und bei Access-Fehlern die Richtlinie. Keine Tokens protokollieren.

## 4 · Betrieb

Vor jedem Update bei angekündigter Wartung sichern. Die SQLite-Datei enthält private Daten. Kopie verschlüsselt außerhalb des Servers verwahren. Das Skript stoppt nur den Spielcontainer und startet ihn anschließend wieder.

```sh
sh sicherung.sh
docker compose -p ashfall up -d --build --wait spiel
```

Bei Problemen den vorigen getesteten Stand im selben Projekt erneut bauen. Keine Volumes löschen. Eine Datenbankwiederherstellung zuerst isoliert prüfen. Für Änderungen am Quellcode mit Node 24 vor dem Deployment `npm ci` und `npm run build` ausführen, damit die beiden Bundles aktualisiert werden.
