# Ashfall auf ashfall.envisix.at

Ubuntu 24.04 amd64, Docker Engine mit Compose v2, 2 vCPU, 2–4 GB RAM und 20 GB Platte. Der Server verwendet intern HTTP auf **spiel:3000**. Der zweite Container **cloudflared** baut die Verbindung nach außen auf. Keine veröffentlichten Ports, keine Portweiterleitung, kein lokaler TLS-Proxy. Beide Dienste starten mit `unless-stopped`. RAM-Limits sind 768 MiB für das Spiel und 256 MiB für den Tunnel.

## Erststart

1. Einen eigenen verwalteten Cloudflare Tunnel für die VM erstellen. Die veröffentlichte Route **ashfall.envisix.at** auf **http://spiel:3000** legen. DNS über den Tunnel verwalten. Bestehende fremde Routen erhalten. HTTPS erzwingen, WebSockets erlauben und den Cache für den gesamten Host umgehen. Authorization, Origin und Cookies durchreichen. Der Tunnel braucht ausgehend Port 7844 (UDP oder TCP). Keine Zertifikate auf der VM installieren.
2. Im Checkout die lokale Konfiguration anlegen. Bei bestehender Installation die vorhandene .env behalten.

```sh
git clone --branch main https://github.com/manuel-envisix/Ashfall.git
cd Ashfall
umask 077
cp -n .env.example .env
chmod 600 .env
nano .env
```

3. TUNNEL_TOKEN mit dem Connector-Token und TEST_PASSWORD mit einem langen zufälligen Passwort (mindestens 16 Zeichen, z. B. 32 zufällige Hex-Zeichen) füllen. Beide Werte sind Pflicht. Das gemeinsame HTTP-Basic-Konto heißt **tester**. Nur dieses Passwort sicher an die Testgruppe verteilen. Danach nutzt jeder ein eigenes Spielkonto oder einen Gast. Die Spielwerte sind clientseitig beeinflussbar. Nur für eine vertrauenswürdige Testgruppe öffnen. Keine Secrets in Git oder Chat übernehmen. Docker-Administratoren können die Umgebung lesen.
4. Starten und prüfen. Das Repository enthält die fertigen Bundles.

```sh
docker compose config --quiet
docker compose up -d --build --wait
docker compose ps
docker compose exec -T spiel node < smoke.cjs
curl -fsS https://ashfall.envisix.at/healthz
```

Der Healthcheck **http://spiel:3000/healthz** antwortet mit 200 und ok. Er ist der einzige öffentliche Endpunkt ohne Testpasswort. Der interne Test prüft auch den WebSocket-Handshake. Von außen im Browser die Passwortabfrage, dann Anmeldung, Neuladen und zwei Spieler prüfen. Erwartet werden **wss://ashfall.envisix.at/** mit Status 101 und ein Secure-, HttpOnly- und SameSite=Lax-Cookie mit Präfix __Host-. Das Spiel setzt Secure unabhängig von der internen HTTP-Verbindung. Bei 502 Tunnelziel prüfen, bei 401 Testzugang und Origin. Cloudflare Access kann zusätzlich vorgeschaltet werden.

## Konten und Spielstände

SQLite liegt in /data/ashfall.sqlite im benannten Volume **ashfall_saves**. Den Compose-Projektnamen ashfall beibehalten. Gastfiguren bleiben im Browser. Nur eine Spielinstanz betreiben. Ein Neustart trennt Gruppen und beendet Sitzungen.

```sh
sh sicherung.sh ../stand.sqlite
sh restore.sh ../stand.sqlite
```

Das Backup verwendet die SQLite-Backup-API im laufenden Betrieb. Einen neuen Dateinamen wählen. Sicherungen enthalten private Daten und gehören verschlüsselt auf einen separaten Speicher. Restore erfordert ein laufendes Spiel, sichert den aktuellen Stand automatisch eine Ebene höher, stoppt das Spiel kurz, prüft die Sicherung und ersetzt die Datenbank. Danach startet der Dienst. Fortschritt nach dem Sicherungszeitpunkt geht beim Zurückspielen verloren. Keine Volumes löschen.

## Update

```sh
git rev-parse HEAD > ../ashfall-vorher.txt
sh sicherung.sh
git switch main
git pull --ff-only origin main
docker compose up -d --build --wait
docker compose exec -T spiel node < smoke.cjs
```

## Zurückrollen

```sh
git switch --detach "$(cat ../ashfall-vorher.txt)"
docker compose up -d --build --wait
docker compose exec -T spiel node < smoke.cjs
```

Nur auf eine Version mit demselben Tunnel-Setup zurückrollen. Daten bei Bedarf separat wiederherstellen. Der Git-Wechsel betrifft den Spielcode. Für ein unabhängiges Tunnel-Update vorab den bisherigen Image-Digest dokumentieren. Nach eigenen Änderungen am Quellcode mit Node 24 `npm ci` und `npm run build` ausführen und die aktualisierten Bundles mit einchecken.
