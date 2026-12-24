#!/bin/sh
set -eu
test -s "${1:?Pfad zur Sicherung fehlt}"
sh sicherung.sh
docker compose stop spiel
trap 'docker compose start spiel' EXIT
docker compose run --rm -T --no-deps spiel node -e '
 const fs=require("node:fs"),{DatabaseSync}=require("node:sqlite");
 const dest=process.env.ASHFALL_DB,tmp=dest+".restore-"+Date.now();
 try {
  fs.writeFileSync(tmp,fs.readFileSync(0),{mode:0o600,flag:"wx"});
  const db=new DatabaseSync(tmp,{readOnly:true});
  if(db.prepare("PRAGMA integrity_check").get().integrity_check!=="ok")throw Error("SQLite beschädigt");
  db.prepare("SELECT name,salt,secret FROM accounts LIMIT 1").get();
  db.prepare("SELECT owner,slot,rev,data FROM saves LIMIT 1").get();
  db.close();
  if(["-wal","-shm","-journal"].some(s=>fs.existsSync(dest+s)))throw Error("Offenes SQLite-Journal");
  fs.renameSync(tmp,dest);
 }finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
' < "$1"
