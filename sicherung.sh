#!/bin/sh
set -eu
umask 077
file="../ashfall-$(date -u +%Y%m%d-%H%M%S).sqlite"
test ! -e "$file"
docker compose -p ashfall stop spiel
trap 'docker compose -p ashfall start spiel' EXIT
docker compose -p ashfall cp spiel:/data/ashfall.sqlite "$file"
test -s "$file"
chmod 600 "$file"
echo "$file"
