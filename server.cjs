const accounts=require("./konten.cjs");
const chambers=require("./kammern.json");
const http = require("http"),
  fs = require("fs"),
  { WebSocketServer } = require("ws");
const {timingSafeEqual}=require("node:crypto");
const {PUBLIC_ORIGIN,TEST_PASSWORD}=process.env;
if(PUBLIC_ORIGIN && (!TEST_PASSWORD||TEST_PASSWORD.length<16))throw Error("TEST_PASSWORD braucht mindestens 16 Zeichen");
const expected=Buffer.from("Basic "+Buffer.from("tester:"+TEST_PASSWORD).toString("base64"));
function allowed(req){
 if(!PUBLIC_ORIGIN)return true;
 const actual=Buffer.from(req.headers.authorization||"");
 return actual.length===expected.length&&timingSafeEqual(actual,expected);
}
const server = http.createServer((req, res) => {
  res.setHeader("Cache-Control","private, no-store");
  if(req.method==="GET"&&req.url==="/healthz")return res.writeHead(200).end("ok");
  if(!allowed(req))return res.writeHead(401,{"WWW-Authenticate":'Basic realm="Ashfall", charset="UTF-8"'}).end();
  if(req.method==="POST"&&PUBLIC_ORIGIN&&req.headers.origin!==PUBLIC_ORIGIN)return res.writeHead(403).end();
  if(req.method==="POST")return accounts(req,res);
  let path = req.url.split("?")[0].slice(1) || "index.html";
  if (
    !/^[a-z0-9]+\.(html|js|css|woff2|mp3|webp)$/.test(path) ||
    !fs.existsSync("public/" + path)
  )
    return res.writeHead(404).end();
  res.setHeader(
    "content-type",
    {
      html: "text/html",
      mp3:"audio/mpeg",
      js: "text/javascript",
      css: "text/css",
      webp: "image/webp",
      woff2: "font/woff2",
    }[path.split(".")[1]],
  );
  const file="public/"+path, size=fs.statSync(file).size;
  if(path.endsWith(".mp3")){
    res.setHeader("Accept-Ranges","bytes");
    const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||"");
    if(range&&(range[1]||range[2])){
      const start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2]));
      const end=range[1]&&range[2]?Math.min(size-1,Number(range[2])):size-1;
      if(start>end)return res.writeHead(416,{"Content-Range":"bytes */"+size}).end();
      res.writeHead(206,{"Content-Range":"bytes "+start+"-"+end+"/"+size,"Content-Length":end-start+1});
      return fs.createReadStream(file,{start,end}).pipe(res);
    }
  }
  res.setHeader("Content-Length",size);
  fs.createReadStream(file).pipe(res);
});
const roles = require("./roles.json"),
  rooms = new Map();
let seq = 0;
function room(code = "", fill = false) {
  const coords = code
    ? [
        [-3, -7, 320],
        [3, -7, 320],
        [0, -21, 840],
        [-3, -31, 360],
        [3, -31, 360],
        [0, -41, 1900],
      ]
    : [
        [-3, -14, 60],
        [5, -20, 60],
        [-7, -24, 60],
        [2, -30, 60],
        [10, -26, 60],
        [-6, -33, 60],
        [0, -39, 160],
      ];
  const r = {
    code,
    fill,
    members: new Map(),
    bots: [],
    mobs: coords.map(([x, z, max], id) => ({
      x,
      z,
      x0: x,
      z0: z,
      h: max,
      max,
      id,
      hit: 0,
      attackers: new Set(),
      threat: new Map(),
      wave: code ? [0, 0, 1, 2, 2, 3][id] : 0,
    })),
    wave: 0,
  };
  rooms.set(code, r);
  return r;
}
const pass = room();
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function send(w, data) {
  if (w?.readyState === 1) w.send(JSON.stringify(data));
}
function broadcast(r, data) {
  for (let w of r.members.keys()) send(w, data);
}
function party(r) {
  return [...r.members.values(), ...r.bots];
}
function fill(r) {
  if (!r.fill) return;
  let need = [0, 5, 1, 2, 4];
  for (const p of r.members.values()) {
    let i = need.indexOf(p.spec);
    if (i < 0) i = need.findIndex((n) => n !== 0 && n !== 5);
    need.splice(i, 1);
  }
  r.bots = need.map(
    (spec, i) =>
      r.bots.find((b) => b.spec === spec) || {
        id: -1 - spec,
        name: ["Garran", "Tess", "Rowan", "", "Ira", "Mira"][spec],
        spec,
        x: i * 1.6 - 2,
        z: 5,
        jump: 0,
        a: 0,
        hp: spec === 0 ? 380 : 205,
        max: spec === 0 ? 380 : 205,
        swing: 0,
      },
  );
}
const invitations = new Map();
let groupId = 0;
function disbandMember(w, p) {
  if (!p.group) return;
  const old = p.group;
  p.group = 0;
  const rest = [...pass.members.values()].filter((v) => v.group === old);
  if (rest.length === 1) rest[0].group = 0;
  for (const [s, v] of pass.members)
    if (v.group === old || rest.includes(v) || s === w)
      send(s, { chat: "[Gruppe] " + p.name + " hat die Gruppe verlassen." });
}
function social(w, p, cmd) {
  if (cmd === "leave") return disbandMember(w, p);
  if (cmd === "accept" || cmd === "decline") {
    let inv = invitations.get(w);
    invitations.delete(w);
    let host = pass.members.get(inv?.from);
    if (!host || inv.expires < Date.now())
      return send(w, { error: "Einladung abgelaufen" });
    if (cmd === "decline")
      return send(inv.from, { chat: p.name + " hat die Einladung abgelehnt." });
    if (
      p.group ||
      (host.group &&
        [...pass.members.values()].filter((v) => v.group === host.group)
          .length >= 5)
    )
      return send(w, { error: "Gruppe nicht verfügbar" });
    if (!host.group) host.group = ++groupId;
    p.group = host.group;
    for (const [s, v] of pass.members)
      if (v.group === p.group)
        send(s, { chat: "[Gruppe] " + p.name + " ist beigetreten." });
    return;
  }
  const found = [...pass.members].find(([s, v]) => v.id === cmd && s !== w);
  if (!found || found[1].group)
    return send(w, { error: "Spieler nicht verfügbar" });
  if (
    p.group &&
    [...pass.members.values()].filter((v) => v.group === p.group).length >= 5
  )
    return send(w, { error: "Gruppe voll" });
  invitations.set(found[0], { from: w, expires: Date.now() + 30000 });
  send(found[0], { invite: p.name, from: p.id });
  send(w, { chat: "Eingeladen " + found[1].name + "." });
}
function leave(r, w) {
  if (r === pass) disbandMember(w, pass.members.get(w));
  invitations.delete(w);
  for (let [s, inv] of invitations) if (inv.from === w) invitations.delete(s);
  r.members.delete(w);
  for (let m of r.mobs) {
    m.attackers.delete(w);
    m.threat.delete(w.pid);
  }
  if (r.code && !r.members.size) rooms.delete(r.code);
  else fill(r);
}
function affect(r, p, n) {
  if (p.id < 0) {
    p.hp = Math.min(p.max, Math.max(0, p.hp + n));
    if (!p.hp) p.revive = Date.now() + 10000;
  } else
    for (let [w, v] of r.members)
      if (p === v) send(w, n > 0 ? { heal: n } : { hurt: -n });
}
function heal(r, p, all, id) {
  let allies = party(r)
    .filter(
      (o) =>
        o.hp > 0 &&
        dist(o, p) < 30 &&
        (r.code || o === p || (p.group && p.group === o.group) || o.id === id),
    )
    .sort((a, b) => a.hp / a.max - b.hp / b.max);
  for (let t of all ? allies : [allies.find((v) => v.id === id) || allies[0]]) {
    if (!t) continue;
    affect(r, t, all ? 32 : 62);
    broadcast(r, { mend: t.id, amount: all ? 32 : 62 });
  }
}
function strike(r, p, m, n, skill, w) {
  if (!m.h || m.wave !== r.wave) return;
  if (w) m.attackers.add(w);
  m.threat.set(p.id, (m.threat.get(p.id) || 0) + n * (p.spec === 0 ? 2 : 1));
  if (p.spec === 0 && skill === 2) {
    m.taunt = p.id;
    m.until = Date.now() + 6500;
  }
  if (p.spec === 3 && skill === 2) m.chilled = Date.now() + 6000;
  m.h = Math.max(0, m.h - n);
  broadcast(r, { damage: n, mob: m.id, source: p.id, skill });
  if (!m.h) {
    m.respawn = Date.now() + 18000;
    const groups = new Set(
      [...m.attackers].map((s) => r.members.get(s)?.group).filter(Boolean),
    );
    for (const [s, v] of r.members)
      if (
        r.code ||
        m.attackers.has(s) ||
        (groups.has(v.group) && dist(m, v) < 30)
      )
        send(s, { kill: m.id });
    m.threat.clear();
    m.until = 0;
    m.chilled = 0;
    m.attackers.clear();
    if (r.code && !r.mobs.some((v) => v.h && v.wave === r.wave)) {
      r.wave++;
      r.blast = null;
      broadcast(r, { cleared: r.wave });
    }
  }
}
new WebSocketServer({ server, maxPayload: 1024, verifyClient: ({origin,req})=>allowed(req)&&(!PUBLIC_ORIGIN||origin===PUBLIC_ORIGIN) }).on("connection", (w) => {
  let p = {
      id: ++seq,
      x: 0,
      z: 5,
      a: 0,
      jump: 0,
      name: "Aldric",
      spec: 0,
      swing: 0,
      hp: 220,
      max: 220,
    },
    r = pass;
  r.members.set(w, p);
  w.pid = p.id;
  send(w, { id: p.id });
  w.on("close", () => leave(r, w));
  w.on("message", (raw) => {
    try {
      let {
          x,
          z,
          a,
          jump,
          name,
          invite,
          level,
          aim,
          mp,
          spec,
          operate,
          gear,
          look,
          hp,
          max,
          chat,
          id,
          dmg,
          skill,
          join,
          companions,
          mend,
          focus,
        } = JSON.parse(raw),
        now = Date.now();

      if(operate!==undefined){
        const lever=chambers[r.wave];
        if(!r.code||!lever||operate!==r.wave||r.operated===operate||p.hp<=0||dist(p,lever)>3.1)return;
        r.operated=operate;
        r.effectUntil=now+[12000,12000,8000,0][operate];
        if(operate===0)for(const m of r.mobs)if(m.wave===0)m.chilled=r.effectUntil;
        if(operate===1){r.blast=null;r.next=r.effectUntil}
        if(operate===2)for(const m of r.mobs)if(m.wave===2)m.hit=r.effectUntil;
        if(operate===3)for(const ally of party(r))if(ally.hp>0)affect(r,ally,80);
        broadcast(r,{operated:operate,operator:p.name});
        return;
      }
      if (invite !== undefined && r === pass) return social(w, p, invite);
      if (typeof join === "string") {
        let code = join.trim().toUpperCase();
        if (code && !/^[A-Z0-9]{3,10}$/.test(code))
          return send(w, { error: "Verwende 3–10 Buchstaben oder Ziffern" });
        if (code === r.code) return;
        let next = rooms.get(code) || room(code, !!companions);
        if (code && next.members.size >= 5)
          return send(w, { error: "Diese Gruppe hat bereits fünf Spieler" });
        leave(r, w);
        r = next;
        r.members.set(w, p);
        p.x = 0;
        p.z = 5;
        fill(r);
        return send(w, { zone: code, wave: r.wave });
      }
      if ([x, z, a, jump].every(Number.isFinite)) {
        Object.assign(p, {
          x,
          z,
          a,
          jump,
          level: Number.isInteger(level) ? level : 1,
          aim: Number.isInteger(aim) ? aim : -1,
          mp: Number.isFinite(mp) ? mp : 0,
          name:
            String(name)
              .replace(/[^a-zA-Z0-9ÄÖÜäöüß -]/g, "")
              .slice(0, 14) || "Aldric",
        });
        if (look && Number.isInteger(look.stage) && look.stage>=0 && look.stage<=4 &&
            ["armed","insignia","carry"].every(k => typeof look[k]==="boolean"))
          p.look={seed:[0,1,2,3].includes(look.seed)?look.seed:0,stage:look.stage, armed:look.armed, insignia:look.insignia, carry:look.carry};
        if (typeof gear === "string" && /^[0-4]{6}$/.test(gear)) p.gear = gear;
        if (Number.isInteger(spec) && roles[spec] && spec !== p.spec) {
          p.spec = spec;
          fill(r);
        }
        if (Number.isFinite(hp) && Number.isFinite(max))
          Object.assign(p, { hp, max });
      }
      if (typeof chat === "string" && chat.startsWith("/p ")) {
        if (!p.group && !r.code)
          return send(w, { error: "Tritt zuerst einer Gruppe bei" });
        for (let [s, v] of r.members)
          if (r.code || v.group === p.group)
            send(s, { chat: "[Gruppe] " + p.name + ": " + chat.slice(3, 163) });
      } else if (chat)
        broadcast(r, { chat: p.name + ": " + String(chat).slice(0, 160) });
      if (mend && p.spec === 5 && now - p.swing >= 380) {
        p.swing = now;
        heal(r, p, mend === 2, focus);
        return;
      }
      let m = r.mobs[id],
        range = skill === 3 ? 24 : roles[p.spec].range;
      if (
        !m ||
        !m.h ||
        m.wave !== r.wave ||
        !Number.isFinite(dmg) ||
        dmg <= 0 ||
        dist(p, m) > range + 0.6 ||
        now - p.swing < 380
      )
        return;
      p.swing = now;
      for (let t of skill === 1
        ? r.mobs.filter((t) => dist(t, m) < 6 && dist(p, t) <= range + 0.6)
        : [m])
        strike(r, p, t, Math.min(dmg, 80), skill, w);
    } catch {}
  });
});
function step(p, t, speed) {
  let d = dist(p, t);
  if (d < 0.01) return;
  p.a = Math.atan2(p.x - t.x, p.z - t.z);
  p.x += (t.x - p.x) * Math.min(1, speed / d);
  p.z += (t.z - p.z) * Math.min(1, speed / d);
}
function tick(r, now) {
  if (!r.members.size) return;
  const people = party(r),
    live = r.mobs.filter((m) => m.wave === r.wave && m.h);
  let leader = [...r.members.values()].sort((a, b) => a.z - b.z)[0];
  for (let [i, b] of r.bots.entries()) {
    if (!b.hp) {
      if (now > b.revive)
        Object.assign(b, { hp: b.max, x: leader.x, z: leader.z });
      continue;
    }
    let t = live
      .filter((m) => m.attackers.size || dist(m, leader) < 7)
      .sort((a, b) => a.h - b.h)[0];
    if (!t) {
      let dest = {
        x: leader.x + (i % 2 ? 1 : -1) * (2 + i * 0.45),
        z: leader.z + 1 + i * 0.7,
      };
      if (dist(b, dest) > 0.3) step(b, dest, 0.65);
      continue;
    }
    if (dist(b, t) > (b.spec < 2 ? 2 : 10)) step(b, t, 0.59);
    if (now > b.swing) {
      if (b.spec === 5 && people.some((p) => p.hp && p.hp < p.max * 0.78))
        heal(r, b, false);
      else if (dist(b, t) <= roles[b.spec].range)
        strike(r, b, t, b.spec === 5 ? 9 : 16, b.spec === 0 ? 2 : 0);
      b.swing = now + 1200;
    }
  }
  for (let m of r.mobs) {
    if (!m.h) {
      if (!r.code && now > m.respawn)
        Object.assign(m, { x: m.x0, z: m.z0, h: m.max });
      continue;
    }
    if (m.wave !== r.wave) continue;
    let goal = {
        x: m.x0 + Math.sin(now / 2900 + m.id) * 1.6,
        z: m.z0 + Math.cos(now / 3400 + m.id) * 1.3,
      },
      target,
      best = Infinity;
    for (let p of people) {
      const d = dist(m, p),
        forced = m.taunt === p.id && now < m.until;
      const threat = m.threat.get(p.id) || 0;
      const score = forced ? -Infinity : threat ? -threat : d;
      if (
        p.hp > 0 && (r.code || p.look?.armed!==false) &&
        (d < 4.7 ||
          (r.code && m.attackers.size && d < 60) ||
          (threat && d < 29) ||
          forced) &&
        score < best
      ) {
        target = goal = p;
        best = score;
      }
    }
    m.victim = target?.id || 0;
    m.tauntLeft = Math.max(0, (m.until || 0) - now);
    m.slowLeft = Math.max(0, (m.chilled || 0) - now);
    if (dist(m, goal) > (target ? 1.52 : 0.15))
      step(m, goal, target ? (now < m.chilled ? 0.1 : 0.31) : 0.09);
    else if (target && now > m.hit) {
      affect(
        r,
        target,
        -(r.code ? [17, 17, 30, 20, 20, 42][m.id] : m.id === 6 ? 23 : 10),
      );
      m.hit = now + 1500;
    }
    if (!target && !r.code && dist(m, { x: m.x0, z: m.z0 }) < 2) {
      m.h = m.max;
      m.threat.clear();
      m.attackers.clear();
    }
    if (
      r.code &&
      target &&
      [2, 5].includes(m.id) &&
      !r.blast &&
      now > (r.next || 0)
    ) {
      r.blast = { x: target.x, z: target.z, end: now + 2600 };
      r.next = now + 6800;
    }
  }
  if (r.blast && now > r.blast.end) {
    for (let p of people) if (p.hp && dist(p, r.blast) < 4) affect(r, p, -56);
    r.blast = null;
  }
  broadcast(r, { mobs: r.mobs, players: people, wave: r.wave, leverUsed:r.operated===r.wave, effectMs:r.operated===r.wave?Math.max(0,r.effectUntil-now):0, blast: r.blast && {...r.blast,left:Math.max(0,r.blast.end-now)} });
}
setInterval(() => {
  for (let r of rooms.values()) tick(r, Date.now());
}, 100);
server.listen(Number(process.env.PORT) || 3000, "0.0.0.0");
