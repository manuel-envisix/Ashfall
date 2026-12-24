# Auftrag an den Deployment-Agenten

Stelle Ashfall als geschlossene Pre-Release unter https://ashfall.envisix.at auf dem Homeserver bereit. Lies zuerst PRE-RELEASE.md und prüfe das vorhandene Docker- und Cloudflare-Setup. Nutze das vorhandene Tunnel-Setup, wenn möglich. Nimm keine Änderungen an fremden Diensten vor. Nutze compose.yaml mit dem festen Projektnamen ashfall und dem persistenten Volume ashfall_saves.

Teste lokal mit smoke.cjs. Richte vor der Freischaltung Cloudflare Access für die vom Eigentümer benannten Tester ein. Falls Zugangsdaten oder Freigabeliste fehlen, schließe die lokale Bereitstellung ab und lass den externen Zugang geschlossen. Keine Secrets ausgeben. Prüfe danach HTTPS, WebSocket 101, zwei getrennte Konten, eine gemeinsame Gruppe und einen erhaltenen Spielstand nach Neustart. Berichte URL, Testresultate, Backup-Ort und offene Punkte. Keine Routerports öffnen.
