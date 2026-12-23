const WebSocket = require("ws");
const a = new WebSocket("ws://127.0.0.1:"+(process.env.PORT||3000)),
  b = new WebSocket("ws://127.0.0.1:"+(process.env.PORT||3000));
let shared = false,
  chat = false;
a.on("open", () =>
  a.send(
    JSON.stringify({
      name: "Merin",
      gear: "200143",
      x: 3,
      z: 8,
      jump: 0,
      a: 1,
    }),
  ),
);
b.on("open", () =>
  setTimeout(() => b.send(JSON.stringify({ chat: "Sync check" })), 200),
);
b.on("message", (raw) => {
  let { players } = JSON.parse(raw);
  if (
    players?.some(
      (p) =>
        p.name === "Merin" && p.gear === "200143" && p.x === 3 && p.z === 8,
    )
  )
    shared = true;
});
a.on("message", (raw) => {
  if (JSON.parse(raw).chat?.includes("Sync check")) chat = true;
});
setTimeout(() => {
  a.close();
  b.close();
  if (!shared || !chat) throw Error("Sync failed");
  console.log("Player position and chat synced across connections");
}, 1200);
