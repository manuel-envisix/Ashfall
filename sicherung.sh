#!/bin/sh
set -eu
umask 077
file=${1:-../ashfall-$(date -u +%Y%m%d-%H%M%S).sqlite}
( set -C
  docker compose exec -T spiel node -e '
    const {DatabaseSync,backup}=require("node:sqlite");
    const db=new DatabaseSync(process.env.ASHFALL_DB,{readOnly:true});
    const file="/tmp/save-"+process.pid;
    backup(db,file).then(()=>{
      const fs=require("node:fs");
      fs.createReadStream(file).on("end",()=>fs.unlinkSync(file)).pipe(process.stdout);
    });
  ' > "$file"
)
test -s "$file"
echo "$file"
