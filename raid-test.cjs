const WebSocket = require("ws"),
  assert = require("node:assert/strict");
const delay = (t) => new Promise((r) => setTimeout(r, t));
let sockets = [];
function player(spec) {
  let w = new WebSocket("ws://127.0.0.1:"+(process.env.PORT||3000));
  sockets.push(w);
  w.post = (data) => w.send(JSON.stringify(data));
  w.move = (x, z) =>
    w.post({ x, z, a: 0, jump: 0, name: "Tester", spec, hp: 150, max: 200 });
  w.on("message", (raw) => {
    let d = JSON.parse(raw);
    if (d.id) w.pid = d.id;
    if (d.players) w.last = d;
    if (d.zone !== undefined) w.zone = d.zone;
    if (d.error) w.error = d.error;
    if(d.operated!==undefined)(w.levers??=[]).push(d.operated);
    if (d.heal) w.healed = true;
    if (d.cleared) w.wave = d.cleared;
  });
  return new Promise((r) =>
    w.on("open", () => {
      w.move(0, 5);
      r(w);
    }),
  );
}
async function check() {
  let code = "QA" + Date.now().toString().slice(-6);
  for (let s of [0, 5, 4, 1, 2, 3]) {
    let w = await player(s);
    w.post({ join: code, companions: true });
    await delay(100);
  }
  await delay(350);
  let [a, h, , , , extra] = sockets;
  assert.equal(a.last.players.length, 5);
  assert(a.last.players.every((p) => p.id > 0));
  assert(extra.error);
  assert.equal(extra.last.mobs.length, 7);
  h.post({ mend: 1, focus: a.pid });
  await delay(150);
  assert(a.healed);
  console.log(
    "5 players, sixth rejected, healing and instance isolation passed",
  );
  a.post({operate:0});
  await delay(200);
  assert(!a.last.leverUsed);
  const levers=require('./kammern.json');
  for (let j = 0; j < 90 && a.wave !== 4; j++) {
    let t = a.last.mobs.find((m) => m.h && m.wave === a.last.wave);
    if(!a.last.leverUsed){
      const i=a.last.wave,lever=levers[i];
      for(const player of [a,h]){
        player.move(lever.x,lever.z);player.post({operate:i});
      }
      await delay(260);
      assert(a.last.leverUsed);
      assert.equal(a.levers.length,i+1);
      assert.deepEqual(h.levers,a.levers);
      assert(!extra.levers);
    }
    for (let w of sockets.slice(0, 5)) {
      w.move(t.x, t.z + 1);
      w.post({ id: t.id, dmg: 48, skill: 2 });
    }
    await delay(505);
  }
  assert.equal(a.wave, 4);assert.deepEqual(a.levers,[0,1,2,3]);
  console.log("All four encounters cleared");
  a.post({ join: "" });
  await delay(350);
  assert.equal(a.zone, "");
  assert.equal(h.last.players.length, 5);
  assert(h.last.players.some((p) => p.id < 0));
  console.log("Exit and companion substitution passed");
}
check().finally(() => sockets.forEach((w) => w.close()));
