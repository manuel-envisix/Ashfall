const WebSocket = require("ws"),
  assert = require("node:assert/strict");
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn) {
  for (let i = 0; i < 60; i++) {
    if (fn()) return;
    await delay(60);
  }
  throw Error("Timed out waiting for " + fn);
}
function client() {
  const socket = new WebSocket("ws://127.0.0.1:"+(process.env.PORT||3000));
  const c = { events: [], socket, send: (m) => socket.send(JSON.stringify(m)) };
  socket.on("message", (raw) => {
    let m = JSON.parse(raw);
    if (m.id) c.id = m.id;
    if (m.players) c.snapshot = m;
    else c.events.push(m);
  });
  return c;
}
(async () => {
  const clients = [client(), client(), client()],
    [a, b, c] = clients;
  try {
    await until(() => clients.every((p) => p.id && p.snapshot));
    const mob = a.snapshot.mobs[4];
    assert(mob.h > 0);
    for (let p of clients)
      p.send({
        x: mob.x,
        z: mob.z,
        name: "Test" + p.id,
        a: 0,
        jump: 0,
        aim: p === a ? 4 : -1,
      });
    a.send({ invite: b.id });
    await until(() => b.events.some((e) => e.from === a.id));
    b.send({ invite: "accept" });
    let player = (p) => b.snapshot.players.find((v) => v.id === p.id);
    await until(() => player(a)?.group && player(a).group === player(b)?.group);
    assert.equal(player(a).aim, 4);
    b.send({ chat: "/p shared-message" });
    await until(() => a.events.some((e) => e.chat?.includes("shared-message")));
    a.send({ id: 4, dmg: 65, skill: 0 });
    await until(() => b.events.some((e) => e.kill === 4));
    b.send({ invite: "leave" });
    await until(() => !player(a).group && !player(b).group);
    assert(a.events.some((e) => e.kill === 4));
    assert(
      !c.events.some((e) => e.kill === 4 || e.chat?.includes("shared-message")),
    );
    console.log(
      "Overland invitation, assist target, private chat, kill credit, outsider exclusion and leave passed",
    );
  } finally {
    for (let p of clients) p.socket.close();
  }
})();
