import chambers from "./kammern.json";
import {mechanism} from "./chor";
import {builder,bagControls} from "./bedienung";
import {
  items, armed, appearance, salePrice,
  grades,
  shades,
  slots,
  initGear,
  weapon,
  worn,
  wearing,
  addItem,
  amount,
  equip,
  stock,
  trade,
} from "./items";
import { begin, onKill, levelCap, missions, chapter, chapterNames } from "./kampagne";
import { journey } from "./reise";
import { flat, setWorkshop, reduceLoad, obstructed, blocks, quality, portrait, marketStand } from "./world";
import * as T from "three";
import {
  scene,
  cam,
  canvas,
  group,
  knight,
  wolf, ridgeRunner,
  draw,
  height,
  road,
  flare,
} from "./world";
import { changeWorld, relic } from "./world";
import roles from "./roles.json";
import art from "./icons.json";
const $ = (id) => document.getElementById(id),
  { sin, cos, min, max, hypot, PI } = Math;
let self = knight(),
  warden = knight(0x27463b,0,"000000",{npc:"elric",stage:4,armed:true}),
  enemies = Array.from({ length: 7 }, (_, i) => i===4?ridgeRunner():wolf(i === 6));
function place(o, x, z) {
  o.position.set(x, height(x, z) + 0.04, z);
}
place(self, 0, 5);
place(warden, -2.8, -1);
warden.rotation.y = 3.65;
enemies.forEach((e) => (e.visible = false));
document.body.classList.toggle("wander", localStorage.wander === "1");
const saved=JSON.parse(window.initialHero);
const fresh = !saved;
let state = {
  name: "Aldric",
  level: 1,
  xp: 0,
  coins: fresh ? 0 : 12,
  points: 0,
  power: 0,
  armor: 0,

  potions: fresh ? 0 : 4,
  kills: 0,
  spec: 0,
  pin: 0,
  taken: {},
  stage: 0,
  boss: false,
  ...(fresh ? {story:begin(),creating:true} : saved),
};
const role = () => roles[state.spec];
const story=state.story;
document.body.classList.toggle("campaign",!!story);
const roleTitle=()=>!armed(state)?"Durchreisender":story&&!story.done.H12&&state.chosen==null?role().order:role().name;
let reportData;
const journeyUI=journey(state,{
  distance:([x,z])=>hypot(x-self.position.x,z-self.position.z),
  away:()=>!!zone,
  setWorkshop, save:update, panel,
  hud:(target,chapterName)=>{
    document.body.classList.toggle("prologue",!armed(state));
    document.body.classList.toggle("covered",!story.cover);
    document.body.classList.toggle("carrying",!!story.carry);
    document.body.classList.toggle("trained",!!story.done.H12);
    $("region").textContent=chapterName;
  },
  npc:name=>panel({Bram:13,Lysa:14,Elric:6,Falk:17,Mara:18,Nero:19}[name]),
  act:a=>self.action?.(a),
  message:msg=>{log(msg);notify(msg)},
  miss:()=>sound("hurt"),
  complete:(xp,coins,level=0)=>{
    closeMenu();
    if(level>state.level){
      while(state.level<level) {
        state.level++;state.xp=0;
        notify("Stufe "+state.level+" · 2 Talentpunkte");
        sound("level");
      }
    }
    self.setLook?.({...appearance(state),spec:state.spec,gear:state.gear.join("")});
    loadout();
    if(xp||coins)reward(xp,coins);else update();
    if(level)hp=maxHP();
  },
  report:(title,line,item,earned)=>{
    reportData={title,line,item,earned};
    log(line.split("\n")[0],"#ffe7bb");
    panel(21);
  },
});
initGear(state);
state.lessons ??= [false, false, false];
const hero = (spec, gear = "000000", outfit=appearance(state)) => knight(roles[spec].color, spec, gear, outfit);
let zone = "",
  wave = 0,
  focus = null;
const surface = enemies;
let cryptEnemies;
const titles = [
  "Aschewachen",
  "Bruder Veyr",
  "Die Zwillingswächter",
  "Fürst Malrec",
  "Heiligtum befreit",
];
const jobs = [
  [
    "Bittere Medizin",
    "Sammle für das Lazarett drei Mondkräuter am Südweg.",
    "herb",
    [
      [2, 0],
      [-5, -5],
      [6, -8],
    ],
  ],
  [
    "Der verschwundene Sold",
    "Finde das gestohlene Silber des Zahlmeisters östlich von Elric.",
    "chest",
    [[9, 1]],
  ],
  [
    "Wachtfeuer",
    "Erwecke die beiden blauen Steine an den Flanken des Passes.",
    "stone",
    [
      [-6, -9],
      [11, -15],
    ],
  ],
  [
    "Auf den Spuren der Schmuggler",
    "Durchsuche die beiden Verstecke am Westhang.",
    "chest",
    [
      [-10, -15],
      [-10, -25],
    ],
  ],
  [
    "Ein Trunk für den Winter",
    "Pflücke Frostblüten bei den Wölfen im Norden.",
    "herb",
    [
      [7, -20],
      [-4, -28],
      [6, -34],
    ],
  ],
  [
    "Der letzte Bote",
    "Hol die versiegelten Befehle unterhalb der Festung.",
    "chest",
    [[4, -38]],
  ],
  [
    "Das gebrochene Siegel",
    "Berühre die Obelisken im Norden, um die vergessene Kapelle zu finden.",
    "stone",
    [
      [-7, -34],
      [8, -40],
    ],
  ],
  ["Kopfgeld der Wache", "Erlege sechs Wölfe am Pass.", null, 6],
  [
    "Der gefallene Chor",
    "Besiege beide Wachen im Versunkenen Chor. Öffne das Verlies mit J.",
    null,
    2,
  ],
  [
    "Ein Schwur in Asche",
    "Bezwinge Bruder Veyr im Kirchenschiff. Weiche den roten Kreisen aus.",
    null,
    1,
  ],
  [
    "Doppelter Verrat",
    "Besiege die Zwillinge, die den Altar bewachen.",
    null,
    2,
  ],
  [
    "Die hohle Krone",
    "Töte Fürst Malrec am Altar und hole die verschollene Krone zurück.",
    null,
    1,
  ],
];
const nodes = [];
jobs.forEach(([title, desc, kind, coords], job) => {
  if (kind)
    coords.forEach(([x, z], i) => {
      let o = relic(x, z, kind);
      o.job = job;
      o.key = job + "-" + i;
      nodes.push(o);
    });
});
jobs.push(
  [
    "Wölfe vor dem Tor",
    "Vertreibe drei Waldwölfe vom Nordweg. Das Rudel jagt gleich hinter den Laternen.",
    null,
    3,
  ],
  [
    "Der schwarze Fang",
    "Jage Schwarzfang unter der Festung am nördlichen Ende des Weges.",
    null,
    1,
  ],
);
jobs.push(
  [
    "Feuer und Eisen",
    "Hol zwei Kisten mit Erz aus dem Osten. Eine liegt am alten Fachwerkhaus, die zweite weiter oben am Hang.",
    "chest",
    [
      [7, -6],
      [13, -16],
    ],
  ],
  [
    "Die Spur am Wasser",
    "Suche Falks Jagdzeichen am Steg und am Nordufer des Sees.",
    "stone",
    [
      [-12, -19],
      [-13, -30],
    ],
  ],
  [
    "Der Atem des Sees",
    "Pflücke drei Wassersterne. Folge dem Schilf am östlichen Seeufer.",
    "herb",
    [
      [-10, -17],
      [-9, -22],
      [-10, -27],
    ],
  ],
  [
    "Ein Weg für zwei Herren",
    "Vermesse den Weg vom Südtor über den Seeweg bis zum alten Bogen. Entscheide danach bei Nero, wer deine Karte bekommt.",
    "stone",
    [
      [0, 16],
      [-6, -20],
      [4, -30],
    ],
  ],
);
for (let j = 14; j < 18; j++)
  jobs[j][3].forEach(([x, z], i) => {
    let o = relic(x, z, jobs[j][2]);
    o.job = j;
    o.key = j + "-" + i;
    nodes.push(o);
  });
const owners = [
  "Lysa",
  "Bram",
  "Elric",
  "Bram",
  "Lysa",
  "Elric",
  "Elric",
  "Bram",
  "Elric",
  "Elric",
  "Elric",
  "Elric",
  "Elric",
  "Elric",
];
owners.push("Bram", "Falk", "Mara", "Nero");
const order = [12, 13, 14, 15, 16, 17, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function progress(j) {
  return jobs[j][2]
    ? nodes.filter((o) => o.job === j && state.taken[o.key]).length
    : state.taken[j] || 0;
}
function need(j) {
  return jobs[j][2] ? jobs[j][3].length : jobs[j][3];
}
if (!state.journal) {
  state.journal = {};
  for (let j = 0; j < 12; j++)
    if (progress(j))
      state.journal[j] = progress(j) >= need(j) ? "closed" : "active";
  if (state.stage > 0) state.journal[12] = "closed";
  else if (state.kills) {
    state.taken[12] = state.kills;
    state.journal[12] = "active";
  }
  if (state.stage > 1) state.journal[13] = "closed";
  else if (state.boss) {
    state.taken[13] = 1;
    state.journal[13] = "active";
  }
}
function status(j) {
  // Legacy saves retain their old journal. The new story replaces duplicate commissions.
  if(story && (j<14||j===17||!story.done.H05))return "locked";
  if (j === 13 && state.journal[12] !== "closed") return "locked";
  if (!state.journal[j]) return "available";
  if (state.journal[j] === "closed") return "closed";
  return progress(j) >= need(j) ? "ready" : "active";
}
function track() {
  return [state.pin, ...order].find(
    (j) => status(j) === "active" && (!zone || (j >= 8 && j < 12)),
  );
}
function advance(j, key) {
  if (status(j) !== "active") return;
  if (key) state.taken[key] = true;
  else state.taken[j] = progress(j) + 1;
  if (j === 12) state.kills = progress(j);
  if (j === 13) state.boss = true;
  log(jobs[j][0] + " · " + objective(j), "#ffdf87");
  notify(objective(j));
  update();
}
function objective(j) {
  if (status(j) === "available") return "Sprich mit " + owners[j];
  if (status(j) === "ready") return "Zurück zu " + owners[j];
  if (status(j) === "closed") return "Erledigt";
  return (
    (jobs[j][2]
      ? { stone: "Obelisken", herb: "Kräuter", chest: "Verstecke" }[jobs[j][2]]
      : j === 12 || j === 7
        ? "Wölfe"
        : j === 13
          ? "Schwarzfang"
          : "Gegner") +
    " · " +
    progress(j) +
    " / " +
    need(j)
  );
}
function marker(name) {
  const symbol=journeyUI?.marker(name);
  if(symbol)return "<b>"+symbol+"</b>";
  const list = order.filter((j) => owners[j] === name);
  const active = list.some((j) => status(j) === "active");
  const more = list.some((j) => status(j) === "available");
  return list.some((j) => status(j) === "ready")
    ? "<b>?</b>"
    : active
      ? '<b class="pending">…</b>'
      : more
        ? "<b>!</b>"
        : "";
}
function objectives() {
  journeyUI?.sync();
  for (let n of nodes)
    n.visible = !zone && status(n.job) === "active" && !state.taken[n.key];
  let shown = [
    ...new Set([
      ...order.filter((j) => status(j) === "ready"),
      track(),
      ...order.filter((j) => status(j) === "active"),
    ]),
  ].filter((j) => j != null);
  if (!shown.length && !story) {
    let next = order.find((j) => status(j) === "available");
    if (next != null) shown.push(next);
  }
  $("quests").innerHTML =
    (zone
      ? "<button>◆ " +
        titles[wave] +
        "<small>" +
        (wave === 4 ? "Mit J verlassen" : "Kampf " + (wave + 1) + " von 4") +
        "</small></button>"
      : "") +
    (story&&!zone&&journeyUI.target?
      '<button class="mainTask"><span>'+journeyUI.target.q.title+'</span><small>'+journeyUI.target.label+'</small><small id="range"></small></button>':"")+
    shown
      .slice(0, zone || story ? 1 : 2)
      .map(
        (j) =>
          "<button>◆ " +
          jobs[j][0] +
          "<small>◇ " +
          objective(j) +
          "</small></button>",
      )
      .join("");
  tag.innerHTML = marker("Elric") + "Wächter Elric";
}
function questReward(j) {
  const id =
    j === 12
      ? "g" + weapon(state) + 1
      : j < 8
        ? "g" + [3, 5, 4, 3, 5, 4, 3, 5][j] + (j > 2 ? 2 : 1)
        : null;
  return {
    id,
    xp: j === 12 ? 50 : j === 13 ? 100 : j < 8 ? 45 : 80,
    coins: j === 12 ? 0 : j === 13 ? 30 : 10,
  };
}
function questMenu(i, p, add, btn) {
  let guide = guides[i - 17];
  let owner = guide?.name ?? { 6: "Elric", 13: "Bram", 14: "Lysa" }[i];
  const near = () =>
    !zone &&
    (i === 6
      ? dist(warden) < 4
      : guide
        ? dist(guide.actor) < 3.4
        : owner && dist(merchants[i - 13].actor) < 3.35);
  if(story){
    p.classList.add("storyPanel");
    journeyUI.journal(owner,add,btn);
    if(owner){
      if(i===13||i===14)btn("Handeln",()=>{if(near())panel(i-2)});
      if(story.done.H05)guild(owner,add,btn,near);
      if(!p.querySelector(".chronicle,h3"))add("<p>„"+({Bram:"Hörst du das? Das Rad steht und im Fels klopft es trotzdem.",Lysa:"Wenn du trockenen Stoff suchst, komm unter das Dach.",Mara:"Bleib mit den nassen Stiefeln vor der Schwelle.",Falk:"Die Wölfe laufen heute ganz ohne Scheu bis an den Steg.",Nero:"Für den Weg ins Tal bist du einen Tag zu spät.",Elric:"Die Straße ist für Wagen gesperrt."}[owner])+"“</p>");
    }
  } else if (owner) {
    let busy = order.some((j) => owners[j] === owner && status(j) === "active"),
      ready = order.some((j) => owners[j] === owner && status(j) === "ready");
    add(
      "<p>" +
        (ready
          ? "„Da bist du ja wieder. Hier ist dein Lohn.“"
          : busy
            ? "„Wie läuft’s? Das hier fehlt mir noch.“"
            : i === 6
              ? "„Wir brauchen Leute, die den Nordweg sichern. Traust du dir das zu?“"
              : guide
                ? "„Sei gegrüßt, Wanderer.“"
                : "„Suchst du Arbeit oder willst du handeln?“") +
        "</p>",
    );
    if (
      guide &&
      !busy &&
      !ready &&
      status(14 + teachers.indexOf(owner)) !== "closed"
    )
      add("<p>„" + guide.line + "“</p>");
    if (!guide && i !== 6)
      btn("Handeln", () => {
        if (near()) panel(i - 2);
      });
    guild(owner, add, btn, near);
  } else {
    add(
      "<h3>Lehrmeister und Wege</h3><small>Bram am Markt · Falk vor dem See im Westen · Mara und Nero im Süden. Mit Umschalt + M öffnest du die Karte.</small>",
    );
    if (status(17) === "closed" && !state.route)
      add("<p>Entscheide bei Nero, wer die Karte bekommt.</p>");
    add(
      "<small>Hol dir die Aufträge persönlich ab. Elric bewacht die Straße, Bram steht am Weststand und Lysa am Oststand.</small>",
    );
  }
  for (let [key, label] of [
    ["ready", "Zur Abgabe bereit"],
    ["active", "In Arbeit"],
    ["available", "Verfügbar"],
    ["closed", "Erledigt"],
  ]) {
    let list = order.filter(
      (j) => (!owner || owners[j] === owner) && status(j) === key,
    );
    if (!list.length || (owner && key === "closed")) continue;
    add("<h3>" + label + " · " + list.length + "</h3>");
    for (let j of list) {
      let { id, xp, coins } = questReward(j);
      const title = jobs[j][0];
      if (key === "closed") {
        add("<small>✓ " + title + "</small><br>");
        continue;
      }
      add(
        '<section class="questCard"><strong>' +
          title +
          "</strong> · " +
          owners[j] +
          "<p>" +
          jobs[j][1] +
          "</p><small>" +
          (owner && key === "available" ? "Lohn" : objective(j)) +
          "<br>" +
          xp +
          " EP" +
          (coins ? " · " + money(coins) : "") +
          (id ? " · " + items[id].name : "") +
          (j < 12 ? " · Heiltrank" : "") +
          "</small></section>",
      );
      if (owner && key === "available")
        btn("Annehmen · " + title, () => {
          if (!near() || status(j) !== key) return;
          state.journal[j] = "active";
          state.pin = j;
          log("Angenommen · " + title, "#ffe899");
          update();
          closeMenu();
          notify(title);
        });
      else if (owner && key === "ready")
        btn("Abgeben · " + title, () => {
          if (!near() || status(j) !== key) return;
          state.journal[j] = "closed";
          if (j === 12 || j === 13) state.stage = j - 11;
          if (j < 12) state.potions++;
          if (id) {
            loot(id);
            if (j === 12 && !state.gear[weapon(state)]) dress(id);
          }
          log("Abgeschlossen · " + title, "#ffce77");
          reward(xp, coins);
          closeMenu();
          if (j >= 14) panel(i);
        });
      else if (key === "active")
        btn(j >= 8 && j < 12 ? "Verlies öffnen" : "Auf Karte verfolgen", () => {
          state.pin = j;
          update();
          panel(j >= 8 && j < 12 ? 10 : 4);
        });
    }
  }
}
const drops = [];
let inspecting;
function dropLoot(id) {
  let o = enemies[id],
    boss = zone ? id === 5 || id === 2 : id === 6;
  const types = [weapon(state), (story&&!story.done.H15?5:3), 4, 5],
    t = types[Math.floor(Math.random() * 4)];
  let contents = [];
  if (!zone && id!==4 && !boss && state.lessons[1]) contents.push("pelt");
  if (!zone) contents.push(boss ? "fang" : id===4?"feder":"pelt");
  if (boss || Math.random() < (zone ? 0.48 : 0.12))
    contents.push(
      "g" +
        (zone && id === 5 ? weapon(state) : t) +
        (zone ? (id === 5 ? 4 : id === 2 ? 3 : 2) : boss ? 2 : 1),
    );
  const chest = relic(o.position.x, o.position.z, "chest");
  chest.scale.setScalar(0.68);
  Object.assign(chest, {
    contents,
    coins: zone ? (boss ? 15 : 5) : boss ? 12 : 3,
    source: mobName(id),
    area: zone,
    expires: Date.now() + 180000,
  });
  drops.push(chest);
  log(chest.source + " hinterlässt Beute. In der Nähe F drücken.", "#ffd28d");
}
function removeDrop(d) {
  const index = drops.indexOf(d);
  if (index < 0) return;
  drops.splice(index, 1);
  scene.remove(d);
  if (d === inspecting) {
    inspecting = null;
    if (active === 15) closeMenu();
  }
}
function nearbyDrop() {
  return drops
    .filter((d) => d.area === zone && dist(d) < 3.5)
    .sort((a, b) => dist(a) - dist(b))[0];
}
function gatherDrops(){
  let count=0,coins=0;
  for(const d of [...drops]){
    if(d.area!==zone||dist(d)>=3.5||Date.now()>=d.expires)continue;
    count++;coins+=d.coins;
    for(const id of d.contents){
      addItem(state,id);log("Erhalten "+items[id].name,shades[items[id].rank]);
    }
    removeDrop(d);
  }
  if(!count)return notify("Keine Beute in Reichweite");
  state.coins+=coins;update();sound("coin");
  const summary=count+" × Beute · "+money(coins);
  notify(summary);log(summary);
}
function plunder(d) {
  if (dist(d) >= 3.5) return notify("Geh näher an die Truhe heran");
  if(state.autoLoot)return gatherDrops();
  inspecting = d;
  panel(15);
}
function lootMenu(add, btn) {
  const d = inspecting;
  if (!d) return closeMenu();
  add(
    "<h3>" +
      d.source +
      "</h3><small>Persönliche Beute · Bleibt bis zu 3 Minuten liegen</small>",
  );
  function take(id) {
    if (!drops.includes(d) || d.area !== zone || dist(d) >= 3.5)
      return closeMenu();
    if (!id || id === "coins") {
      state.coins += d.coins;
      log("Erhalten " + money(d.coins));
      d.coins = 0;
    }
    for (let k = d.contents.length - 1; k >= 0; k--)
      if (!id || d.contents[k] === id) loot(d.contents.splice(k, 1)[0]);
    update();
    if (!d.coins && !d.contents.length) removeDrop(d);
    else {
      active = -1;
      panel(15);
    }
  }
  if (d.coins) btn(icon("TwoCoins") + money(d.coins), () => take("coins"));
  for (let id of d.contents) {
    let it = items[id];
    btn(
      icon(it.icon, shades[it.rank]) + it.name + " · " + grades[it.rank],
      () => take(id),
    );
  }
  btn("Alles nehmen", () => take());
}
const xpCap = () => 100 + (state.level - 1) * 25;
state.builds ??= {};
function talents() {
  return (state.builds[state.spec] ??= {});
}
function rank(id) {
  return talents()[id] || 0;
}
function available() {
  return (
    2 * (state.level - 1) - Object.values(talents()).reduce((a, b) => a + b, 0)
  );
}
function unlocked(i) {
  if(story&&i<7&&!armed(state))return false;
  if(story&&i>=2&&i<7&&!story.done.H12&&[2,6].includes(i))return false;
  return i < 2 || i >= 7 || rank(i) > 0;
}
function speed() {
  return +(
    1.05 -
    0.05 * worn(state, weapon(state)).rank -
    0.045 * rank("tempo")
  ).toFixed(2);
}
function hit(i, mult = 1, weaponItem = worn(state, weapon(state))) {
  return min(
    80,
    Math.round(
      role().power *
        ([17, 26, 21, 32][i] +
          state.power * 4 +
          (state.honed ? 2 : 0) +
          rank("power") * 3 +
          weaponItem.bonus +
          state.level) *
        mult,
    ),
  );
}
function dps(item = worn(state, weapon(state))) {
  return (
    hit(0, 1, item) /
    (1.05 - 0.05 * item.rank - 0.045 * rank("tempo"))
  ).toFixed(1);
}
function branches() {
  const ability = (id) => [
    id,
    actions[id][0],
    actions[id][1],
    actions[id][5],
    1,
  ];
  return [
    [
      role().name,
      ability(2),
      ["power", "RuneSword", "Stärke", "+3 Grundschaden je Rang", 3],
      ability(6),
    ],
    [
      "Überleben",
      ability(4),
      ["guard", "ChestArmor", "Zähigkeit", "+20 Lebenspunkte je Rang", 3],
      [
        "ward",
        "ShieldBash",
        "Gehärtete Platte",
        "−1 erlittener Schaden je Rang",
        3,
      ],
    ],
    [
      "Erkundung",
      ability(3),
      ability(5),
      [
        "tempo",
        "BootKick",
        "Flinke Hände",
        "Schnellere Grundangriffe je Rang",
        3,
      ],
    ],
  ];
}
function skillMenu(p, add, btn, refresh) {
  p.className = "talents";
  add(
    '<div class="points">Stufe ' +
      state.level +
      " · " +
      state.xp +
      " / " +
      xpCap() +
      " EP &nbsp; ◆ &nbsp; " +
      available() +
      ' Punkte übrig</div><div id="paths"></div>',
  );
  branches().forEach(([title, ...path]) => {
    const col = document.createElement("section");
    col.innerHTML = "<h3>" + title + "</h3>";
    $("paths").append(col);
    path.forEach(([id, k, name, desc, limit], step) => {
      const b = document.createElement("button");
      const locked = (story&&!story.done.H12&&[2,6].includes(id)) || (step > 0 && !rank(path[step - 1][0])),
        full = rank(id) >= limit;
      b.className = full ? "learned" : locked ? "blocked" : "";
      b.disabled = locked || full || available() < 1;
      b.innerHTML =
        icon(k) +
        "<strong>" +
        name +
        "</strong><small>" +
        desc +
        "</small><em>" +
        (locked
          ? (story&&!story.done.H12&&[2,6].includes(id) ? "Nach der Aussage" : "Benötigt " + path[step - 1][2])
          : limit === 1
            ? "Taste " + barKey(id) + (full ? " · Gelernt" : " · 1 Punkt")
            : rank(id) + " / " + limit + (full ? "" : " · 1 Punkt")) +
        "</em>";
      b.onclick = () => {
        if (!available() || locked || full) return;
        let old = maxHP();
        talents()[id] = rank(id) + 1;
        hp = Math.round((hp * maxHP()) / old);
        loadout();
        refresh();
      };
      col.append(b);
    });
  });
  add(
    "<small>Jede Stufe bringt zwei Punkte. Lerne einen Rang des vorigen Talents, um das nächste freizuschalten. Jede Spezialisierung hat eigene Talente.</small>",
  );
  if (!zone && Object.keys(talents()).length)
    btn("Punkte zurücksetzen", () => {
      let old = maxHP();
      guard = haste = rage = 0;
      state.builds[state.spec] = {};
      hp = max(1, Math.round((hp * maxHP()) / old));
      loadout();
      refresh();
    });
}
let portraitAngle = 2.74;
function characterMenu(p, add, btn, refresh) {
  p.className = "sheet";
  add(
    '<div class="sheetHead"><strong id="sheetName"></strong> · ' +
      roleTitle() +
      " · Stufe " +
      state.level +
      '</div><div class="sheetBody"><div class="doll"><canvas id="model" width="420" height="510"></canvas><small>↔ Zum Drehen ziehen</small></div><div id="wear"></div><div id="numbers"></div></div><div id="swap"></div><div class="sheetLinks"></div>',
  );
  $("sheetName").textContent = state.name;
  const model = $("model");
  const paint = () => portrait(self, model, portraitAngle);
  paint();
  model.onpointerdown = (e) => model.setPointerCapture(e.pointerId);
  model.onpointermove = (e) => {
    if (e.buttons) {
      portraitAngle += e.movementX * 0.02;
      paint();
    }
  };
  let stats = [
    ["Leben", Math.ceil(hp) + " / " + maxHP()],
    ["Schaden", armed(state)?hit(0):"–"],
    ["Angriffszeit", armed(state)?speed() + " s":"–"],
    ["Waffen-SPS", armed(state)?dps():"–"],
    ["Abwehr", state.armor * 2 + worn(state, 4).bonus + rank("ward")],
    ["Lauftempo", "+" + worn(state, 5).bonus + "%"],
    ["Erfahrung", state.xp + " / " + xpCap()],
    ["Talentpunkte", available()],
    ["Geldbeutel", money(state.coins)],
  ];
  $("numbers").innerHTML = stats
    .map(([a, b]) => "<div>" + a + "<strong>" + b + "</strong></div>")
    .join("");
  const show = (it) => {
    let list = Object.keys(state.bag)
      .map((id) => items[id])
      .filter((t) => t.type === it.type && t.id !== it.id);
    if (it.type===3&&story&&it.id!=="leinen")list.push(items.leinen);
    else if (it.rank) list.push(items["g" + it.type + "0"]);
    $("swap").innerHTML =
      "<small>" +
      slots[it.type] +
      " · " +
      (list.length ? "Ersatz wählen" : "Kein Ersatz im Rucksack") +
      "</small>";
    for (let t of list) {
      let b = document.createElement("button");
      b.style.color = shades[t.rank];
      b.textContent =
        t.name +
        " · " +
        (t.type < 3
          ? dps(t) + " SPS"
          : "+" + t.bonus + (t.type === 5 ? "% " : " ") + statName(t));
      b.onclick = () => {
        dress(t.id);
        refresh();
      };
      $("swap").append(b);
    }
  };
  for (let it of wearing(state)) {
    let b = document.createElement("button");
    b.innerHTML =
      icon(it.icon, shades[it.rank]) +
      "<span>" +
      it.name +
      "<small>" +
      slots[it.type] +
      " · " +
      grades[it.rank] +
      "</small></span>";
    b.style.color = shades[it.rank];
    b.dataset.key=it.id; b.onclick = () => show(it);
    $("wear").append(b);
  }
  add('<h3>Beutel</h3><small>Zum Ausrüsten auf den passenden Platz ziehen oder rechtsklicken. Zum Ablegen zurück in den Beutel ziehen.</small><div class="bagGrid pouch"></div>');
  const pouch=p.querySelector(".pouch");
  for(const id of Object.keys(state.bag).concat(state.potions?["potion"]:[])){
    const it=items[id];if(!it)continue;
    const b=document.createElement("button");b.dataset.key=id;b.title=it.name+" × "+amount(state,id);
    b.innerHTML=icon(it.icon,shades[it.rank]);b.onclick=()=>it.type<6?show(worn(state,it.type)):panel(1);pouch.append(b);
  }
  if(!pouch.children.length)pouch.textContent="Leerer Beutel";
  bagControls(p,state,dress,refresh,notify);
  show(wearing(state)[story?1:0]);
  const link = (name, fn) => {
    let b = document.createElement("button");
    b.textContent = name;
    b.onclick = fn;
    p.querySelector(".sheetLinks").append(b);
  };

  link("Klassen [H]", () => panel(9));
  link("Rucksack [B]", () => panel(1));
  link("Umbenennen", () => {
    $("swap").innerHTML =
      '<input id="rename" maxlength="14"><button>Namen speichern</button>';
    $("rename").value = state.name;
    $("rename").focus();
    $("swap").querySelector("button").onclick = () => {
      state.name =
        $("rename")
          .value.replace(/[^a-zA-Z0-9 ]/g, "")
          .trim() || "Aldric";
      refresh();
    };
  });
}

function nearest() {
  return nodes
    .filter(
      (o) =>
        o.visible &&
        dist(o) < 2.9 &&
        (!nearbyShop() || dist(o) < dist(nearbyShop().actor)),
    )
    .sort((a, b) => dist(a) - dist(b))[0];
}
const keyNames = "1234567890-=".split("");
const keyCodes = [
  "Digit1",
  "Digit2",
  "Digit3",
  "Digit4",
  "Digit5",
  "Digit6",
  "Digit7",
  "Digit8",
  "Digit9",
  "Digit0",
  "Minus",
  "Equal",
];
state.hotbar ??= keyNames.map((_, i) => i);
let movingSlot = -1,
  players = [],
  team = [],
  showPlates = false,
  casting = null,
  combatUntil = 0,
  inviteTimer,
  queue = null,
  swung = 0;
let volume = localStorage.sound !== "off",
  audio;
const lamp = new T.PointLight(0xff9f4c, 0, 9);
scene.add(lamp);
function audioStart() {
  if (!volume) return;
  if (!audio && window.AudioContext) audio = new AudioContext();
  if (audio?.state === "suspended") audio.resume();
}
window.addEventListener("keydown", audioStart);
window.addEventListener("pointerdown", audioStart);
function sound(type) {
  if (!audio || !volume) return;
  const seq = {
    strike: [142, 72],
    spell: [335, 547, 860],
    heal: [523, 659, 784],
    coin: [986, 1318],
    level: [392, 494, 587, 784],
    hurt: [100, 56],
    select: [300],
  }[type];
  seq.forEach((f, i) => {
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime + i * (type === "level" ? 0.135 : 0.056);
    osc.type = ["strike", "hurt"].includes(type) ? "sawtooth" : "sine";
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(
      f * (type === "strike" ? 0.3 : 1.04),
      t + 0.16,
    );
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.041, t + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.23);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}
function unitLevel(e) {
  let i = enemies.indexOf(e);
  return zone ? [3, 3, 4, 4, 4, 5][i] : i === 6 ? 3 : i < 3 ? 1 : 2;
}
function inBattle() {
  return (
    now < combatUntil || enemies.some((e) => e.visible && e.victim === myId)
  );
}
function toggleLamp() {
  lamp.intensity = lamp.intensity ? 0 : 24;
  notify(lamp.intensity ? "Laterne entzündet" : "Laterne gelöscht");
}
function togglePlates() {
  showPlates = !showPlates;
  notify(showPlates ? "Gegnernamen an" : "Gegnernamen aus");
}
function bindBar() {
  $("actions").replaceChildren();
  state.hotbar.forEach((i, j) => {
    keyButton("actions", actions[i], keyNames[j], () => cast(i), i);
    const b = $("actions").lastChild;
    if(story)b.hidden=!unlocked(i)||(!armed(state)&&i===7&&!state.potions);
    b.dataset.slot = j;
    b.draggable = true;
    b.ondragstart = (e) => {
      movingSlot = j;
      e.dataTransfer.setData("text/plain", j);
      $("tip").style.display = "none";
    };
    b.ondragover = (e) => e.preventDefault();
    b.ondrop = (e) => {
      e.preventDefault();
      if (movingSlot < 0) return;
      const map = state.hotbar;
      [map[movingSlot], map[j]] = [map[j], map[movingSlot]];
      movingSlot = -1;
      bindBar();
      update();
    };
    b.ondragend = () => (movingSlot = -1);
  });
}
function barKey(id) {
  return keyNames[state.hotbar.indexOf(id)];
}
function interrupt(reason) {
  if (!casting) return;
  casting = null;
  $("casting").hidden = true;
  if (reason) notify(reason);
}
function channelCast(i, duration) {
  casting = { i, duration, end: now + duration, enemy: target };
  $("casting").hidden = false;
  $("castName").textContent = actions[i][1];
}
function resolveCast(moving) {
  if (!casting) return;
  const { i, duration, end, enemy } = casting;
  if (moving || jump || (i === 3 && (!enemy?.visible || enemy !== target)))
    return interrupt("Unterbrochen");
  $("castFill").style.width = 100 * min(1, 1 - (end - now) / duration) + "%";
  $("secs").textContent = max(0, end - now).toFixed(1) + "s";
  if (now >= end) {
    interrupt();
    cast(i, false, true);
  }
}
function combatHud() {
  const fight = inBattle();
  $("player").classList.toggle("combat", fight);
  $("shade").classList.toggle("critical", hp < maxHP() * 0.28);
  if (target) {
    const v = players.find((p) => p.id === target.victim);
    $("victim").textContent = v
      ? "Angriff auf " + (v.id === myId ? "dich" : v.name)
      : "Wartet";
    $("distance").textContent = Math.round(dist(target)) + " m";
    $("enemyEffects").textContent =
      target.slow > now
        ? "Unterkühlt · " + Math.ceil(target.slow - now) + "s"
        : target.taunt > now
          ? "Gereizt · " + Math.ceil(target.taunt - now) + "s"
          : "";
  }
  let buffs = [
    [4, guard],
    [5, haste],
    [6, rage],
  ].filter(([i, t]) => t > now);
  let sig = buffs.map(([i, t]) => i + "-" + Math.ceil(t - now)).join();
  if (sig !== $("buffs").dataset.signature) {
    $("buffs").dataset.signature = sig;
    $("buffs").innerHTML = buffs
      .map(
        ([i, t]) =>
          '<div title="' +
          actions[i][1] +
          '">' +
          icon(actions[i][0]) +
          "<b>" +
          Math.ceil(t - now) +
          "</b></div>",
      )
      .join("");
  }
  $("swing").hidden = !auto || !target;
  $("swing").style.setProperty(
    "--ready",
    100 * min(1, (now - swung) / speed()) + "%",
  );
  for (let [j, i] of state.hotbar.entries()) {
    const b = $("actions").children[j],
      left = max(cd[i], i < 10 ? gcd : 0) - now;
    b.lastChild.textContent =
      left > 0.01 ? (left >= 1 ? Math.ceil(left) : left.toFixed(1)) : "";
    b.style.setProperty(
      "--cool",
      Math.round(min(1, max(0, left / max(0.5, actions[i][4]))) * 360) + "deg",
    );
    b.classList.toggle(
      "lit",
      (i === 0 && auto) ||
        (i === 10 && showPlates) ||
        (i === 11 && lamp.intensity > 0),
    );
    b.classList.toggle(
      "far",
      !!target &&
        i < 4 &&
        !(state.spec === 5 && [1, 2].includes(i)) &&
        dist(target) > (i === 3 ? 24 : role().range),
    );
    b.classList.toggle("spent", mp < actions[i][3]);
    if (i === 7) b.dataset.count = state.potions;
  }
}
function socialPanel(add, btn, refresh) {
  add(
    "<small>Lade Spieler am Rabenpass ein. Im Umkreis von 30 Metern zählen Siege für alle Gruppenmitglieder. Jeder erhält eigene Beute. Mit /p schreibst du der Gruppe.</small>",
  );
  if (team.length) {
    add("<h3>Gruppe · " + team.length + " / 5</h3>");
    team.forEach((p, i) => {
      btn(
        icon(roles[p.spec].icon) +
          p.name +
          " · " +
          roles[p.spec].name +
          (p.id === focus ? " ✓" : ""),
        () => {
          setFocus(i);
          refresh();
        },
      );
    });
    if (!zone)
      btn("Gruppe verlassen", () => {
        send({ invite: "leave" });
        closeMenu();
      });
    else btn("Zum Verlies", () => panel(10));
  }
  if (!zone) {
    const nearbyPlayers = players.filter((p) => p.id !== myId && !p.group);
    add("<h3>Spieler am Pass</h3>");
    if (!nearbyPlayers.length)
      add(
        "<p>Keine freien Abenteurer in der Nähe. Mit J findest du Gefährten für das Verlies.</p>",
      );
    for (let other of nearbyPlayers)
      btn(
        "Einladen " +
          other.name +
          " #" +
          other.id +
          " · " +
          roles[other.spec].name,
        () => {
          send({ invite: other.id });
          closeMenu();
        },
      );
  }
  btn("Liste aktualisieren", refresh);
}
function setFocus(index) {
  let p = team[index];
  if (!p) return;
  focus = focus === p.id ? null : p.id;
  notify(focus ? "Fokus · " + p.name : "Automatisch heilen");
  roster(team);
}
function assist() {
  let ally = team.find((p) => p.id === focus);
  if (!ally) return notify("Wähle zuerst ein Gruppenmitglied");
  let enemy = enemies[ally.aim];
  if (!enemy?.visible) return notify("Dein Gefährte hat kein Ziel");
  select(enemy);
}
function invitation(name) {
  const el = $("invitation");
  clearTimeout(inviteTimer);
  el.hidden = false;
  el.firstElementChild.textContent = name + " lädt dich in eine Gruppe ein.";
  for (let b of el.querySelectorAll("button"))
    b.onclick = () => {
      send({ invite: b.dataset.answer });
      el.hidden = true;
    };
  inviteTimer = setTimeout(() => (el.hidden = true), 30000);
}

function loadout() {
  const names = [
    ["Eisenhieb", "Spalten", "Schildprovokation"],
    ["Doppelschnitt", "Wirbelwind", "Konter"],
    ["Schnellschuss", "Pfeilhagel", "Durchbohren"],
    ["Eisschuss", "Hagelsturm", "Frostfalle"],
    ["Glut", "Feuersturm", "Sonneneruption"],
    ["Sonnenlanze", "Heilendes Licht", "Zuflucht"],
  ][state.spec];
  for (let j = 0; j < 3; j++) {
    actions[j][0] = [
      ["Broadsword", "SaberSlash", "ShieldBash"],
      ["CrossedSwords", "SaberSlash", "RuneSword"],
      ["BowArrow", "SplitArrows", "RuneSword"],
      ["BowArrow", "SplitArrows", "FrozenArrow"],
      ["WizardStaff", "MagicSwirl", "Fireball"],
      ["WizardStaff", "Healing", "WingedShield"],
    ][state.spec][j];
    actions[j][1] = names[j];
    actions[j][2] = [
      role().color,
      state.spec === 5 ? "#27ac77" : "#ce6830",
      role().color,
    ][j];
    actions[j][5] = [
      role().range + " m · Beginnt den automatischen Angriff.",
      state.spec === 5
        ? "Heilt dein Ziel oder den schwersten Verwundeten um 62 LP."
        : "Trifft Gegner im Umkreis von 6 m um dein Ziel.",
      role().blurb,
    ][j];
  }
  const finisher = [
    [
      "Letzte Bastion",
      "Blockt 10 s lang fast allen Schaden und heilt 40 LP.",
      "WingedShield",
    ],
    [
      "Klingenrausch",
      "8 s lang doppelter Schaden und schnellere Hiebe.",
      "CrossedSwords",
    ],
    [
      "Adlerauge",
      "8 s lang doppelter Schaden und kürzere Abklingzeiten.",
      "BowArrow",
    ],
    ["Wintersturm", "8 s lang doppelter Schaden und Sprint.", "FrozenArrow"],
    ["Inferno", "8 s lang doppelter Schaden und volles Mana.", "Fireball"],
    ["Strahlenkranz", "Heilt nahe Verbündete und füllt Mana auf.", "Healing"],
  ][state.spec];
  actions[6][0] = finisher[2];
  actions[6][1] = finisher[0];
  actions[6][5] = finisher[1];
  actions[0][4] = speed();
  actions[2][5] = [
    "Provoziert 6,5 s lang und schützt dich 3 s lang.",
    "Trifft und schützt dich 3 s lang.",
    "Durchbohrt ein Ziel in bis zu 27 m Entfernung.",
    "Verlangsamt einen Gegner für 6 s.",
    "Trifft einen Gegner in bis zu 21 m Entfernung.",
    "Heilt nahe Verbündete um 32 LP.",
  ][state.spec];
  actions[3][1] = [
    "Glutblitz",
    "Flammenmesser",
    "Feuerpfeil",
    "Frostfeuer",
    "Meteorsplitter",
    "Morgenfunke",
  ][state.spec];
  $("tip").style.display = "none";
  bindBar();
  document.querySelector(".caption small").textContent = roleTitle();
  $("portrait").innerHTML = icon(
    !armed(state) ? "FurShirt" : state.spec === 0 ? "VisoredHelm" : role().icon,
  );
}
function respec(i) {
  if(story&&!story.done.H12)return notify("Die Spezialisierung folgt nach der Aussage.");
  if (zone) return panel(10);
  let prev = maxHP();
  guard = haste = rage = 0;
  interrupt();
  queue = null;
  state.spec = i;
  hp = Math.round((hp / prev) * maxHP());
  let old = self;
  old.dispose?.();
  self = hero(i, state.gear.join(""));
  self.position.copy(old.position);
  scene.remove(old);
  select(null);
  loadout();
  update();
  closeMenu();
  notify(role().name + " · " + role().role);
}
const mechanism3D=mechanism(scene);
let leverUsed=false,effectMs=0;
function nearLever(){return !!zone&&!!chambers[wave]&&!leverUsed&&dist(mechanism3D.root)<2.95}
function operateLever(){
 if(nearLever())send({operate:wave});
 else notify("Geh näher an das Handrad.");
}
function enter(code, w) {
  leverUsed=false;effectMs=0;
  if(plant)plant.visible=false;
  interrupt();
  queue = null;
  $("invitation").hidden = true;
  team = [];
  players = [];
  $("party").dataset.hash = "";
  zone = code;
  wave = w;
  focus = null;
  select(null);
  closeMenu();
  changeWorld(!!code);
  for (let d of drops) d.visible = d.area === code;
  if (code && !cryptEnemies)
    cryptEnemies = [0, 0, 4, 1, 1, 0].map((s, i) => {
      let o = knight(0x331437,s,"000000",{npc:"gegner",stage:4,armed:true});
      o.scale.setScalar(i === 5 ? 2.16 : i === 2 ? 1.77 : 1.26);
      o.rotation.y = PI;
      o.title = document.createElement("div");
      o.title.className = "tag foe";
      $("labels").append(o.title);
      flare(o, 0, 1.82, -0.24, 0.68, 0xff1222);
      return o;
    });
  enemies.forEach((o) => {
    o.visible = false;
    if (o.title) o.title.style.display = "none";
  });
  enemies = code ? cryptEnemies : surface;
  enemies.forEach((o) => {
    o.visible = false;
    o.to = null;
  });
  for (let o of others.values()) {
    o.dispose?.();scene.remove(o);
    o.tag.remove();
  }
  others.clear();
  warden.visible = !code;
  warning.visible = false;
  document.querySelector(".orn").textContent = code
    ? "Der versunkene Chor"
    : "Rabenpass";
  $("region").textContent = code ? "Gruppe · " + code : "Die Aschenmark";
  $("party").replaceChildren();
  yaw = heading = 0;
  pitch = code ? 0.16 : 0.12;
  place(self, 0, 5);
  update();
  log(
    code ? "Im versunkenen Chor · " + code : "Zurück am Rabenpass.",
    "#ffcb78",
  );
}
function roster(list) {
  let el = $("party");
  let hash = list
    .map((p) => [p.id, p.hp, p.max, p.spec, p.name, focus].join())
    .join("|");
  if (el.dataset.hash === hash) return;
  el.dataset.hash = hash;
  el.replaceChildren();
  for (let p of list) {
    let b = document.createElement("button");
    b.className = focus === p.id ? "chosen" : "";
    b.innerHTML = icon(roles[p.spec].icon) + "<span></span><small></small>";
    b.querySelector("span").textContent =
      p.name + (p.id < 0 ? " · KI" : p.id === myId ? " · Du" : "");
    b.querySelector("small").textContent = p.hp + " / " + p.max;
    b.style.setProperty("--life", (p.hp / p.max) * 100 + "%");
    b.title = "Fokus " + p.name + " · F" + (list.indexOf(p) + 2);
    b.onclick = () => setFocus(team.findIndex((x) => x.id === p.id));
    b.oncontextmenu = (e) => {
      e.preventDefault();
      focus = p.id;
      assist();
    };
    el.append(b);
  }
}
const warning = new T.Mesh(
  new T.CircleGeometry(4, 48),
  new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.49,
    color: 0xff2211,
    side: T.DoubleSide,
  }),
);
warning.rotation.x = -PI / 2;
warning.visible = false;
scene.add(warning);

if (story || state.spec || state.gear.some(Boolean) || self.setLook) {
  self.dispose?.();scene.remove(self);
  self = hero(state.spec, state.gear.join(""));
  place(self, 0, story&&!story.cover?15:story&&story.carry?12:5);
}
const actions = [
  [
    "Broadsword",
    "Eisenhieb",
    "#658ead",
    0,
    0.8,
    "Trifft einen nahen Gegner und startet den automatischen Angriff.",
  ],
  [
    "SaberSlash",
    "Spalten",
    "#f1691c",
    12,
    3,
    "Trifft alle Gegner in 4 m Entfernung.",
  ],
  [
    "ShieldBash",
    "Schildstoß",
    "#3677cc",
    10,
    4,
    "Trifft einen Gegner und schützt dich für 3 s.",
  ],
  [
    "Fireball",
    "Glutblitz",
    "#ec3713",
    18,
    2,
    "Schleudert Feuer bis zu 24 m weit.",
  ],
  [
    "WingedShield",
    "Bollwerk",
    "#ba8220",
    15,
    12,
    "Verringert erlittenen Schaden 7 s lang.",
  ],
  [
    "BootKick",
    "Windschritt",
    "#26aa86",
    8,
    9,
    "Verdoppelt das Lauftempo für 5 s.",
  ],
  [
    "WolfHowl",
    "Schlachtruf",
    "#9453ba",
    15,
    15,
    "Verdoppelt den Angriffsschaden für 8 s.",
  ],
  ["HealthPotion", "Heiltrank", "#ac1326", 0, 6, "Heilt 70 Lebenspunkte."],
  [
    "HandBandage",
    "Verband",
    "#3d8b63",
    0,
    30,
    "Bleib außerhalb des Kampfes 2,5 s stehen, um 55 % Leben zu regenerieren.",
  ],
  [
    "ForestCamp",
    "Heimkehr",
    "#635dba",
    0,
    60,
    "Bleib außerhalb des Kampfes 4 s stehen, um zum Rabenpass zurückzukehren.",
  ],
  [
    "Compass",
    "Gegnernamen",
    "#7c573c",
    0,
    0,
    "Blendet Gegnernamen ein oder aus. Auch mit V.",
  ],
  ["OldLantern", "Reiselaterne", "#bf7224", 0, 0, "Erhellt die Umgebung."],
];
const menus = [
  ["VisoredHelm", "Charakter", "C"],
  ["ShoulderBag", "Rucksack", "B"],
  ["SpellBook", "Talente", "M"],
  ["ScrollUnfurled", "Tagebuch", "L"],
  ["TreasureMap", "Karte", "⇧M"],
  ["Cog", "Spielmenü", "Esc"],
];
let serial = 0;
function icon(k, c = "#e1be7e") {
  let id = "grad" + serial++;
  return (
    '<svg viewBox="0 0 512 512"><linearGradient id="' +
    id +
    '" x2=".42" y2="1"><stop stop-color="#fffce8"/><stop offset=".51" stop-color="' +
    c +
    '"/><stop offset="1" stop-color="#786047"/></linearGradient><path fill="url(#' +
    id +
    ')" d="' +
    art[k] +
    '"/></svg>'
  );
}
$("portrait").innerHTML = icon("VisoredHelm", "#c7cad0");
function keyButton(parent, data, key, fn, id) {
  let [k, label, c, cost, cd, desc] = data,
    b = document.createElement("button");
  b.ariaLabel = label;
  b.innerHTML =
    icon(k, parent === "actions" ? "#ffebc1" : undefined) +
    "<kbd>" +
    key +
    "</kbd><span></span>";
  if (parent === "actions") {
    b.className = "skill";
    b.style.setProperty("--tone", c);
  }
  if (parent === "actions" && !unlocked(id)) {
    label += " · Gesperrt [M]";
    b.classList.add("sealed");
    b.title = label + " · Unter Talente lernen [M]";
    fn = () => panel(2);
  }
  b.onclick = fn;
  b.onmouseenter = () => {
    let t = $("tip");
    t.innerHTML =
      "<strong>" +
      label +
      "</strong>" +
      (desc
        ? "<br>" +
          cost +
          " Mana · " +
          cd +
          "s Abklingzeit<br><small>" +
          desc +
          "</small>"
        : "");
    t.style.display = "block";
    let zoom = scale();
    t.style.left =
      min(
        (b.getBoundingClientRect().x + 10) / zoom,
        innerWidth / zoom - t.offsetWidth - 12,
      ) + "px";
  };
  b.onmouseleave = () => ($("tip").style.display = "none");
  $(parent).append(b);
}
function scale() {
  return $("hud").getBoundingClientRect().width / $("hud").offsetWidth;
}
loadout();
menus.forEach(([k, label, key], i) =>
  keyButton("menus", [k, label], key, () => panel(i)),
);
const maxHP = () =>
  (state.spec === 0 ? 200 : 120) +
  state.level * 20 +
  (state.elixir ? 20 : 0) +
  (state.route === "watch" ? 15 : 0) +
  state.armor * 25 +
  rank("guard") * 20 +
  worn(state, 3).bonus;
let hp = maxHP(),
  mp = 100;
function bar(id, x, total) {
  let b = $(id);
  b.style.setProperty("--p", (100 * x) / total + "%");
  b.textContent = Math.floor(x) + " / " + total;
}
function stats() {
  $("name").textContent = state.name;
  $("level").textContent = state.level;
  $("xp").textContent =
    state.xp +
    " / " +
    xpCap() +
    " EP" +
    (available() ? " · " + available() + " Punkte [M]" : "");
  bar("hp", hp, maxHP());
  bar("mana", mp, 100);
  $("xp").style.setProperty("--p", (100 * state.xp) / xpCap() + "%");
}
stats();
let ctx = $("map").getContext("2d");
let tag = document.createElement("div");
tag.className = "tag";
tag.innerHTML = "<b>!</b>Wächter Elric";
$("labels").append(tag);
function label(el, obj, offset) {
  let v = obj.position.clone();
  v.y += offset;
  v.project(cam);
  el.style.display = v.z > 1 || v.z < 0 ? "none" : "block";
  el.style.left = (v.x + 1) * 50 + "%";
  el.style.top = (1 - v.y) * 50 + "%";
}
let yaw = 0,
  pitch = story?0.095:0.12,
  zoom = story?6.35:7.65;
function camera() {
  let center = self.position.clone();
  center.y += 1.36 + min(1, zoom / 6) * 0.68;
  cam.position
    .copy(center)
    .add(
      new T.Vector3(
        sin(yaw) * cos(pitch),
        sin(pitch),
        cos(yaw) * cos(pitch),
      ).multiplyScalar(zoom),
    );
  if (!zone) {
    let step = cam.position.clone().sub(center).normalize();
    for (let d = 0.8; d < zoom; d += 0.22)
      if (obstructed(center.x + d * step.x, center.z + d * step.z)) {
        cam.position
          .copy(center)
          .addScaledVector(step, Math.max(0.5, d - 0.28));
        break;
      }
  }
  cam.position.y = max(
    cam.position.y,
    height(cam.position.x, cam.position.z) + 0.6,
  );
  if (zone) cam.position.x = max(-10.6, min(10.6, cam.position.x));
  cam.lookAt(center);
  cam.updateMatrixWorld();
  label(tag, warden, 2.24);
}
function statName(t) {
  return {
    damage: "Schaden",
    health: "Leben",
    defense: "Abwehr",
    speed: "Lauftempo",
  }[t.stat];
}
let logs = [[], []],
  channel = 0;
function log(msg, color = "#efe2c9", ch = 0) {
  let line = document.createElement("div");
  line.textContent = msg;
  line.style.color = color;
  logs[ch].push(line);
  if (logs[ch].length > 70) logs[ch].shift();
  showLogs();
}
function showLogs() {
  $("lines").replaceChildren(...logs[channel]);
  $("lines").scrollTop = 99999;
  Array.from($("tabs").children).forEach(
    (b, i) => (b.className = i === channel ? "active" : ""),
  );
}
Array.from($("tabs").children).forEach(
  (b, i) =>
    (b.onclick = () => {
      channel = i;
      showLogs();
    }),
);
let timeout;
function notify(s) {
  clearTimeout(timeout);
  $("notice").textContent = s;
  timeout = setTimeout(() => ($("notice").textContent = ""), 2300);
}
function update() {
  stats();
  objectives();
  window.storeHero(state);
}
update();
log("Willkommen in der Aschenmark.", "#ffd47d");
log("Umschalt + M öffnet die Karte mit den Lehrmeistern.", "#b6d6a0");
log(story?"Mit F interagieren · L öffnet dein Tagebuch.":"Freies Spiel · Die achte Marke über die Charakterauswahl beginnen.");
const dist = (o) =>
  hypot(self.position.x - o.position.x, self.position.z - o.position.z);
let target = null,
  auto = false,
  now = 0,
  swing = -1,
  guard = 0,
  haste = 0,
  rage = 0,
  gcd = 0,
  cd = actions.map(() => 0),
  sock,
  myId,
  others = new Map(),
  fx = [];
const mobName = (i) =>
  zone
    ? [
        "Chorwache",
        "Chorwache",
        "Bruder Veyr",
        "Aschewächter",
        "Aschewächter",
        "Fürst Malrec",
      ][i]
    : i === 6
      ? "Schwarzfang"
      : i===4?"Rostläufer":"Waldwolf";
function reward(xp, gold) {
  state.coins += gold;
  state.xp += xp;
  log(
    "Erhalten " + xp + " EP" + (gold ? " und " + money(gold) : "") + ".",
    "#b7abff",
  );
  while (state.xp >= xpCap() && state.level < levelCap(story)) {
    state.xp -= xpCap();
    state.level++;
    sound("level");

    hp = maxHP();
    notify("Stufe " + state.level + " • 2 neue Talentpunkte");
    log("Mit M öffnest du die Talente.", "#ffce64");
  }
  if(story&&state.level>=levelCap(story))state.xp=min(state.xp,xpCap()-1);
  update();
}
function select(e) {
  target = e;
  auto = false;
  queue = null;
  if (casting?.i === 3) interrupt();
  $("target").innerHTML = "";
  if (!e) return;
  sound("select");
  const j = enemies.indexOf(e);
  $("target").innerHTML =
    '<div class="frame"><div class="caption"><strong>' +
    mobName(j) +
    '</strong><small id="distance"></small></div><div class="bar" id="enemyHP"></div><div id="victim"></div></div><div id="foeIcon">' +
    icon(zone ? "VisoredHelm" : j===4?"BowArrow":"WolfHead", "#e7b6a0") +
    '</div><b id="foeLevel">' +
    unitLevel(e) +
    '</b><small id="enemyEffects"></small>';
  bar("enemyHP", e.hp, e.max);
}
function nearby() {
  function score(e){
    const dx=e.position.x-self.position.x,dz=e.position.z-self.position.z;
    const facing=-(dx*sin(yaw)+dz*cos(yaw))/max(.01,dist(e));
    return dist(e)+(facing<.15?35:0)-(e.victim===myId?9:0);
  }
  return enemies.filter(e=>e.visible&&dist(e)<34).sort((a,b)=>score(a)-score(b));
}
function send(o) {
  if (sock?.readyState === 1) sock.send(JSON.stringify(o));
}
function float(obj, val) {
  let e = document.createElement("div");
  e.className = "tag hit";
  e.textContent = val;
  $("labels").append(e);
  label(e, obj, 1.5);
  setTimeout(() => e.remove(), 900);
}
function connect() {
  sock = new WebSocket(location.origin.replace(/^http/, "ws"));
  sock.onclose = () => {
    if (zone) enter("", 0);
    log("Verbindung zum Rabenpass wird aufgebaut …");
    setTimeout(connect, 1800);
  };
  sock.onmessage = ({ data }) => {
    let d = JSON.parse(data);
    if (d.id) myId = d.id;
    if (d.invite) invitation(d.invite);
    if (d.chat) log(d.chat, "#c7e9ef");
    if (d.error) {
      log(d.error);
      if (active === 10) {
        let msg =
          $("panel").querySelector(".error") || document.createElement("p");
        msg.className = "error";
        msg.textContent = d.error;
        $("panel").prepend(msg);
      } else notify(d.error);
    }
    if (d.zone !== undefined) enter(d.zone, d.wave);
    if (d.heal) {
      sound("heal");
      hp = min(maxHP(), hp + d.heal);
    }
    if (d.mend) {
      let ally = d.mend === myId ? self : others.get(d.mend);
      if (ally) {
        float(ally, "+" + d.amount);
        fx.push({
          start: now,
          dest: ally,
          origin: ally.position.clone(),
          sprite: flare(scene, 0, 0, 0, 3.8, 0x44ff88),
        });
      }
    }
    if(d.operated!==undefined&&zone){
      leverUsed=true;
      sound("spell");
      const lever=chambers[d.operated];
      log(d.operator+" · "+lever.name+" · "+lever.effect,"#98e2ca");
      notify(lever.effect);
    }
    if (d.cleared) {
      leverUsed=false;effectMs=0;
      wave = d.cleared;
      update();
      notify(titles[wave]);
      if (wave === 4) {
        onKill(story,"dungeon");
        reward(95, 40);
        log("Der Chor ist befreit! Mit J verlassen.");
      }
    }
    if (d.mobs) {
      wave = d.wave;
      leverUsed=!!d.leverUsed;
      effectMs=d.effectMs||0;
      players = d.players;
      const mine = players.find((p) => p.id === myId);
      team = zone
        ? players
        : mine?.group
          ? players.filter((p) => p.group === mine.group)
          : [];
      if (focus && !team.some((p) => p.id === focus)) focus = null;
      roster(team);
      warning.visible = !!d.blast;
      if (d.blast) {
        warning.position.set(d.blast.x, 0.096, d.blast.z);
        warning.userData.deadline=now+(d.blast.left??Math.max(0,d.blast.end-Date.now()))/1000;
      }
      d.mobs.forEach(
        ({ x, z, h, id, max, wave: phase, victim, tauntLeft, slowLeft }) => {
          let e = enemies[id];
          e.victim = victim;
          e.taunt = now + tauntLeft / 1000;
          e.slow = now + slowLeft / 1000;
          e.visible = h > 0 && wave === phase;
          e.max = max;
          e.hp = h;
          if (!e.visible && target === e) select(null);
          if (target === e) bar("enemyHP", h, max);
          if (!e.to || hypot(e.position.x - x, e.position.z - z) > 6)
            place(e, x, z);
          e.to = { x, z };
        },
      );
      for (let [id, o] of others)
        if (!d.players.some((v) => v.id === id)) {
          o.dispose?.();scene.remove(o);
          o.tag.remove();
          others.delete(id);
        }
      for (let v of d.players)
        if (v.id !== myId) {
          let o = others.get(v.id);
          if (!o || o.spec !== v.spec || o.gear !== v.gear) {
            if (o) {
              o.dispose?.();scene.remove(o);
              o.tag.remove();
            }
            o = hero(v.spec,v.gear,v.look??{stage:4,armed:true});
            o.gear = v.gear;
            o.spec = v.spec;
            o.tag = document.createElement("div");
            o.tag.className = "tag";
            o.tag.style.color = "#87d5ff";
            $("labels").append(o.tag);
            others.set(v.id, o);
            place(o, v.x, v.z);
          }
          if(v.look){
            const key=JSON.stringify(v.look);
            if(key!==o.lookKey){o.setLook?.(v.look);o.lookKey=key}
          }
          o.visible = v.hp > 0;
          o.tag.style.display = o.visible ? "block" : "none";
          o.tag.textContent =
            v.name + (v.id < 0 ? " · KI" : " · " + (v.look?.armed===false?"Durchreisender":roles[v.spec].name));
          o.to = v;
        }
    }
    if (d.damage) {
      let e = enemies[d.mob];
      float(e, d.damage);
      if (d.source === myId) {
        combatUntil = now + 4;
        sound(d.skill === 3 || state.spec >= 4 ? "spell" : "strike");
      }
      if (d.source === myId)
        log(
          actions[d.skill][1] +
            " trifft " +
            mobName(d.mob) +
            " für " +
            d.damage +
            ".",
          "#ffe4a8",
          1,
        );
      let from = d.source === myId ? self : others.get(d.source);
      if (from) {
        from.attack = now;
        fx.push({
          start: now,
          dest: e,
          origin: from.position.clone(),
          sprite: flare(
            scene,
            0,
            0,
            0,
            d.skill === 3 ? 2.3 : 1.25,
            [0xffdca2, 0xff8844, 0xc3ff88, 0x55ccff, 0xd358ff, 0xffeea2][
              from === self ? state.spec : from.spec
            ],
          ),
        });
      }
    }
    if (d.hurt) {
      combatUntil = now + 4;
      if (casting?.i >= 8) interrupt("Unterbrochen");
      sound("hurt");
      let n = Math.max(
        1,
        Math.round(
          (d.hurt - rank("ward") - state.armor * 2 - worn(state, 4).bonus) *
            (now < guard ? 0.22 : 1),
        ),
      );
      hp -= n;
      log("Erlittener Schaden " + n + " Schaden.", "#ff8877", 1);
      float(self, "−" + n);
      if (hp <= 0) {
        interrupt();
        queue = null;
        hp = maxHP();
        mp = 100;
        place(self, 0, 5);
        yaw = heading = 0;
        select(null);
        closeMenu();
        notify("Am Eingang wiederbelebt");
        keys.clear();
        run = false;
      }
    }
    if (d.kill !== undefined && (zone||armed(state))) {
      dropLoot(d.kill);
      if (zone) advance([8, 8, 9, 10, 10, 11][d.kill]);
      else if (d.kill === 6) advance(13);
      else if(d.kill!==4) {
        advance(7);
        advance(12);
      }
      if(!zone&&d.kill!==4)onKill(story,d.kill===6?"boss":"wolf");
      log(mobName(d.kill) + " besiegt.", "#f9ce79");
      reward(zone ? 12 : d.kill === 6 ? 55 : 22, 0);
    }
  };
}
connect();
function cast(i, quiet = false, finished = false) {
  if(story&&i<7&&!armed(state)){
    auto=false;
    if(!quiet)notify("Die erste Waffe erhältst du am Übungsplatz im zweiten Kapitel.");
    return;
  }
  if (i === 10) return togglePlates();
  if (i === 11) return toggleLamp();
  if (casting) return;
  if (i >= 8 && !finished) {
    if (inBattle()) return notify("Im Kampf nicht verfügbar");
    if (now < cd[i]) return notify("Noch nicht bereit");
    if (i === 8 && hp >= maxHP()) return notify("Du bist bereits gesund");
    if (i === 9 && zone) return notify("Verlasse das Verlies mit J");
    auto = false;
    run = false;
    return channelCast(i, i === 8 ? 2.5 : 4);
  }
  if (i === 8 && finished) {
    hp = min(maxHP(), hp + Math.ceil(maxHP() * 0.55));
    sound("heal");
  }
  if (i === 9 && finished) {
    place(self, 0, 5);
    yaw = heading = 0;
    select(null);
    sound("spell");
  }

  if (!unlocked(i)) return notify("Lerne diese Fähigkeit unter Talente [M]");
  if (i === 0 && !quiet) {
    if (!target) select(nearby()[0]);
    if (target) auto = true;
  }
  let [, label, , cost] = actions[i],
    fail = (s) => {
      if (!quiet) notify(s);
    };
  if (!finished && (now < cd[i] || now < gcd)) {
    if (!quiet && max(cd[i], gcd) - now <= 0.4) {
      queue = { i, until: now + 0.51 };
      return;
    }
    return fail("Noch nicht bereit");
  }
  if (mp < cost) return fail("Zu wenig Mana");
  if (state.spec === 5 && (i === 1 || i === 2)) {
    send({ mend: i, focus });
    swing = now;
  } else if (i < 4) {
    let list = nearby();
    if (!target || (i === 1 && role().range === 4)) select(list[0]);
    if (!target) return fail("Kein Gegner in der Nähe");
    if (dist(target) > (i === 3 ? 24 : role().range))
      return fail("Außer Reichweite");
    if (i === 3 && !finished) return channelCast(i, 1.3);
    let amount = hit(i, now < rage ? 2 : 1);
    if (i === 0) swung = now;
    if (!keys.size && !drag)
      heading = Math.atan2(
        self.position.x - target.position.x,
        self.position.z - target.position.z,
      );

    send({ id: enemies.indexOf(target), dmg: amount, skill: i });
    swing = now;
    auto = true;
  }
  if ((i === 2 && state.spec < 2) || i === 4) guard = now + (i === 2 ? 3 : 7);
  if (i === 5) haste = now + 5;
  if (i === 6) {
    if (!state.spec) {
      guard = now + 10;
      hp = min(maxHP(), hp + 40);
    } else if (state.spec === 5) {
      send({ mend: 2 });
      mp = 100 + cost;
    } else {
      rage = now + 8;
      if (state.spec === 3) haste = now + 8;
      if (state.spec === 4) mp = 100 + cost;
    }
  }
  if (i === 7) {
    if (!state.potions) return fail("Kaufe Heiltränke bei Bram oder Lysa");
    if (hp >= maxHP()) return fail("Du bist bereits gesund");
    state.potions--;
    hp = min(maxHP(), hp + 70);
    update();
  }
  if (i >= 4) notify(label);
  cd[i] =
    now +
    actions[i][4] *
      (now < rage && [1, 2].includes(state.spec) && i < 4 ? 0.72 : 1);
  gcd = now + 0.5;
  mp -= cost;
}
let chart, waypoint;
function getChart() {
  if (chart) return chart;
  chart = document.createElement("canvas");
  chart.width = 1400;
  chart.height = 1680;
  let c = chart.getContext("2d"),
    seed = 553;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  c.setTransform(14, 0, 0, 14, 700, 980);
  c.fillStyle = "#dab779";
  c.fillRect(-50, -70, 100, 120);
  function ink(list, color, width, fill) {
    c.beginPath();
    for (let [x, z] of list) c.lineTo(x, z);
    if (fill) {
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    }
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  const brown = "#56371d";
  for (let j = 0; j < 90; j++) {
    let a = rnd() * 63 - 31,
      b = rnd() * 86 - 55,
      r = rnd() * 10 + 3;
    let g = c.createRadialGradient(a, b, 0, a, b, r);
    g.addColorStop(0, j % 2 ? "#8b622147" : "#ffefab42");
    g.addColorStop(1, "#e3bf8300");
    c.fillStyle = g;
    c.fillRect(a - r, b - r, 2 * r, 2 * r);
  }
  for (let z = -60; z < 33; z += 2.9)
    for (let a of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        let x = a * (21 + 4 * i + 1.9 * sin(z * 0.29) + rnd() * 4),
          y = z + rnd() * 2,
          h = 3 + rnd() * 5;
        ink(
          [
            [x - 4, y],
            [x - 1.6, y - h * 0.57],
            [x, y - h],
            [x + 1, y - h * 0.58],
            [x + 1.5, y - h * 0.64],
            [x + 4, y],
          ],
          "#74512e",
          0.18,
          "#c49e60",
        );
        for (let j = 0.1; j < 0.97; j += 0.09)
          ink(
            [
              [x + j * 2, y - h + h * j],
              [x + j * 3 + 0.4, y - h + h * j + 0.8],
            ],
            brown,
            0.08,
          );
      }
    }
  for (let i = 0; i < 900; i++) {
    let x = rnd() * 45 - 22,
      z = rnd() * 85 - 55;
    if (
      Math.abs(x) < 6 + rnd() * 5 ||
      Math.hypot((x + 16) / 9, (z + 22) / 10) < 1 ||
      (Math.abs(x) < 15 && z > -14)
    )
      continue;
    let h = 0.65 + rnd() * 1.1;
    ink(
      [
        [x - 0.6, z],
        [x, z - h],
        [x + 0.6, z],
        [x, z - 0.16],
      ],
      "#594827",
      0.095,
      i % 3 ? "#868039" : "#a8964b",
    );
  }
  if (!blocks) {
    for (let i = 0; i < 4; i++) {
      let a = [];
      for (let j = 0; j < 83; j++) {
        let t = j / 13,
          r = 1.03 - i * 0.049 + 0.038 * cos(7 * t) + 0.014 * sin(22 * t);
        a.push([-16 + 7 * r * cos(t), -22 + 8 * r * sin(t)]);
      }
      ink(a, i ? "#f8eab46b" : "#564329", i ? 0.1 : 0.22, i ? null : "#568486");
    }
    ink(
      [
        [-13, -19],
        [-8, -19],
      ],
      brown,
      0.6,
    );
  }
  let routes = [
    [],
    [
      [-1, 4],
      [-5, 4],
      [-6, 0],
      [-5, -6],
      [-5, -14],
      [-8, -19],
      [-7, -25],
      [-11, -30],
      [-5, -35],
      [road(-38), -38],
    ],
    [
      [1, 4],
      [5, 4],
      [6, -4],
      [5, -12],
      [12, -16],
      [9, -19],
      [6, -27],
      [road(-30), -30],
    ],
    [
      [0, 5],
      [5, 10],
      [4, 14],
      [0, 17],
      [-4, 12],
      [-5, 9],
      [0, 5],
    ],
  ];
  for (let z = -49; z < 28; z += 0.4) routes[0].push([road(z), z]);
  for (let [i, line] of routes.entries()) {
    c.lineJoin = "round";
    ink(line, brown, i ? 0.91 : 1.75);
    ink(line, "#ecd295", i ? 0.62 : 1.33);
  }
  function house(x, z, w, h) {
    c.fillStyle = "#4a3019";
    c.fillRect(x - w / 2, z - h / 2, w, h);
    c.fillStyle = "#ab562c";
    c.fillRect(x - w / 2 + 0.24, z - h / 2 + 0.24, w - 0.48, h - 0.48);
    c.fillStyle = "#75391c";
    c.fillRect(x - w / 2 + 0.24, z, w - 0.48, h / 2 - 0.24);
  }
  for (let a of [-1, 1]) {
    for (let z of [-10, 10, 17, 23]) house(10 * a, z, 5, 4);
    house(5 * a, 3.55, 3, 2);
    house(6 * a, -29, 1.9, 2.4);
  }
  house(0, -49, 17, 5);
  for (let x of [-9, -3, 3, 9]) house(x, -47, 3, 3);
  for (let i = 0; i < 55000; i++) {
    c.fillStyle = i % 2 ? "#3e2d1533" : "#fff7c337";
    c.fillRect(rnd() * 84 - 42, rnd() * 90 - 60, 0.03 + rnd() * 0.23, 0.09);
  }
  return chart;
}
function atlasText(c, name, x, z, size = 2.2) {
  c.font = "bold " + size + "px Georgia";
  c.textAlign = "center";
  c.lineWidth = 0.52;
  c.strokeStyle = "#f1dba4";
  c.fillStyle = "#382514";
  c.strokeText(name, x, z);
  c.fillText(name, x, z);
}
function atlasPanel(p, add, btn) {
  p.className = "atlas";
  add(
    '<canvas id="big" width="1200" height="1200"></canvas><small>▲ Standort &nbsp; ◆ Lehrmeister &nbsp; ● Gegner &nbsp; ■ Auftragsziel<br>Klicke auf die Karte, um einen Wegpunkt zu setzen.</small>',
  );
  const big = $("big"),
    paint = () => map(big.getContext("2d"), true);
  big.onclick = (e) => {
    let b = big.getBoundingClientRect();
    waypoint = {
      x: max(
        -19,
        min(19, (((e.clientX - b.left) / b.width - 0.5) * 300) / 3.8),
      ),
      z: max(
        -44,
        min(17, (((e.clientY - b.top) / b.height - 0.5) * 300) / 3.8 - 15),
      ),
    };
    paint();
  };
  btn("Wegpunkt entfernen", () => {
    waypoint = null;
    paint();
  });
  paint();
}
const mapScale=()=>max(12,min(32,innerHeight/36,innerWidth/42));
function drawFlat(){
 const c=canvas.getContext("2d"),scale=mapScale();
 c.fillStyle="#594d31";c.fillRect(0,0,canvas.width,canvas.height);
 c.save();c.translate(innerWidth/2,innerHeight/2);c.scale(scale/5.7,scale/5.7);
 c.translate(-150,-150);map(c);c.restore();
 c.font="bold 15px Georgia";c.textAlign="center";c.lineWidth=4;c.strokeStyle="#16120d";
 const caption=(obj,label,color)=>{
   const x=innerWidth/2+(obj.position.x-self.position.x)*scale;
   const y=innerHeight/2+(obj.position.z-self.position.z-1.6)*scale;
   c.fillStyle=color;c.strokeText(label,x,y);c.fillText(label,x,y);
 };
 if(!zone){
   caption(warden,"Elric","#ffe29b");
   for(const g of [...guides,...merchants])caption(g.actor,g.name,"#ffe29b");
 }
 enemies.forEach((obj,i)=>{if(obj.visible)caption(obj,mobName(i)+" · "+obj.hp,obj===target?"white":"#ffb69e")});
 if(zone&&warning.visible){
  c.strokeStyle="#ff5d49";c.beginPath();
  c.arc(innerWidth/2+(warning.position.x-self.position.x)*scale,innerHeight/2+(warning.position.z-self.position.z)*scale,3*scale,0,2*PI);c.stroke();
 }
}
function map(c, full = false) {
  let size = full ? 3.8 : 5.7,
    x = full ? 0 : self.position.x,
    z = full ? -15 : self.position.z;
  c.save();
  if (full) c.scale(4, 4);
  c.fillStyle = "#594d31";
  c.fillRect(0, 0, 300, 300);
  c.translate(150 - x * size, 150 - z * size);
  c.scale(size, size);
  if (!zone) c.drawImage(getChart(), -50, -70, 100, 120);
  if (zone) {
    c.fillStyle = "#151426";
    c.fillRect(-60, -65, 120, 125);
    c.fillStyle = "#565066";
    c.fillRect(-9, -47, 18, 59);
    c.fillStyle = "#833849";
    c.fillRect(-2, -47, 4, 59);
    const lever=chambers[wave];
    if(lever&&!leverUsed){
      c.strokeStyle="#95ffe6";c.lineWidth=.55;c.beginPath();c.arc(lever.x,lever.z,1.2,0,Math.PI*2);c.stroke();
    }
  } else
    for (let o of nodes)
      if (o.visible) {
        let n = o.job === track() ? 1.65 : 0.79;
        c.fillStyle = o.job === track() ? "#9cffff" : "#eee0ae";
        c.fillRect(o.position.x - n, o.position.z - n, 2 * n, 2 * n);
      }
  for (let d of drops)
    if (d.area === zone) {
      c.fillStyle = "#ff9a28";
      c.fillRect(d.position.x - 0.72, d.position.z - 0.72, 1.44, 1.44);
    }
  for (let o of [...enemies, ...others.values(), warden]) {
    if (!o.visible) continue;
    c.fillStyle =
      o === warden ? "#ffcd31" : enemies.includes(o) ? "#d94022" : "#82c8ff";
    c.strokeStyle = "#301b11";
    c.lineWidth = 0.27;
    c.beginPath();
    c.arc(
      o.position.x,
      o.position.z,
      o === warden ? 1.31 : o === enemies[6] ? 1.45 : 0.84,
      0,
      7,
    );
    c.fill();
    c.stroke();
  }
  if (!zone)
    for (let { actor } of merchants) {
      c.fillStyle = "#ffd979";
      c.font = "bold 4px Georgia";
      c.textAlign = "center";
      c.fillText("¤", actor.position.x, actor.position.z + 1);
    }
  if (!zone) {
    if (full) {
      for (let [name, a, b, h] of [
        ["RABENFESTE", 0, -51, 2.7],
        ["Nordbogen", 1, -32],
        ["Wolfswald", 14, -23],
        ["Marktplatz", 0.5, 8],
        ["Südtor", 0, 20],
        ["Osthang", 17, -12],
        ["Bram", -9, 4],
        ["Lysa", 9, 4],
        ["Elric", -5, -3],
        ["N", 30, -45, 3.2],
      ])
        atlasText(c, name, a, b, h);
      atlasText(c, blocks ? "Westhang" : "Spiegelsee", -16, -23);
      for (let i = 0; i < 8; i++) {
        let a = (i * PI) / 4;
        c.save();
        c.translate(30, -39);
        c.rotate(a);
        c.beginPath();
        c.moveTo(-0.55, 0);
        c.lineTo(0, i % 2 ? 2 : 4);
        c.lineTo(0.55, 0);
        c.fillStyle = "#5c3921";
        c.fill();
        c.restore();
      }
    }
    for (let g of guides) {
      let { x, z } = g.actor.position;
      c.fillStyle = "#214937";
      c.strokeStyle = "#f9d697";
      c.lineWidth = 0.24;
      c.beginPath();
      c.moveTo(x, z - 1.25);
      c.lineTo(x + 0.9, z);
      c.lineTo(x, z + 1.25);
      c.lineTo(x - 0.9, z);
      c.closePath();
      c.fill();
      c.stroke();
      if (full) atlasText(c, g.name, x + (x < 0 ? -4 : 4), z + 0.5);
    }
    if(journeyUI?.point){
      const [a,b]=journeyUI.point;
      const t=full?1:Math.min(1,21/Math.max(.1,hypot(a-x,b-z)));
      c.save();c.translate(x+(a-x)*t,z+(b-z)*t);c.rotate(PI/4);
      c.fillStyle="#ffdf84";c.strokeStyle="#452808";c.lineWidth=.42;
      c.fillRect(-1.25,-1.25,2.5,2.5);c.strokeRect(-1.25,-1.25,2.5,2.5);
      c.restore();
    }
    if (waypoint) {
      let dx = waypoint.x - x,
        dz = waypoint.z - z,
        t = full ? 1 : min(1, 22 / max(0.1, hypot(dx, dz)));
      c.lineWidth = 0.55;
      c.strokeStyle = "#9f1612";
      c.beginPath();
      for (let s of [-1, 1]) {
        c.moveTo(x + dx * t - 1.4, z + dz * t - s * 1.4);
        c.lineTo(x + dx * t + 1.4, z + dz * t + s * 1.4);
      }
      c.stroke();
    }
  }
  c.strokeStyle = "#33200d";
  c.lineWidth = 0.32;
  c.translate(self.position.x, self.position.z);
  c.rotate(-yaw);
  c.fillStyle = "white";
  c.beginPath();
  c.moveTo(0, -3);
  c.lineTo(2, 2);
  c.lineTo(0, 1.3);
  c.lineTo(-2, 2);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}
const absVal = Math.abs;
let active = -1,
  keys = new Set(),
  run = false,
  drag = 0,
  walk = false,
  jump = 0,
  vy = 0;
function closeMenu() {
  active = -1;
  $("panel").hidden = true;
}
function panel(i) {
  $("panel").scrollTop = 0;
  $("tip").style.display = "none";
  if (active === i) return closeMenu();
  active = i;
  keys.clear();
  run = false;
  drag = 0;
  let p = $("panel");
  p.hidden = false;
  p.className = i === 9 ? "specializations" : "";
  p.innerHTML =
    "<h2>" +
    (menus[i]?.[1] ||
      [
        "Wächter Elric",
        "Tastenbelegung",
        "Spielstände",
        "Klassen",
        "Verlies",
        ...merchants.map((m) => m.name),
        "Bram",
        "Lysa",
        "Beute",
        "Freunde und Gruppe",
        ...guides.map((g) => g.name + " · " + g.title),
        "Die achte Marke",reportData?.title,
      ][i - 6]) +
    '</h2><button class="close">×</button>';
  p.querySelector("button").onclick = closeMenu;
  function add(s) {
    p.insertAdjacentHTML("beforeend", s);
  }
  function btn(s, fn) {
    let b = document.createElement("button");
    b.innerHTML = s;
    b.onclick = fn;
    p.append(b);
  }
  function refresh() {
    update();
    active = -1;
    panel(i);
  }
  if(i===20||i===21){
    p.classList.add("storyPanel");
    if(i===20)return journeyUI.panel(add,btn);
    const lines=reportData.line.split("\n");
    lines.forEach((line,index)=>{
      if(index===2)add("<h3>Beim ersten Schnee</h3>");
      add("<p>"+line+"</p>");
    });
    if(lines.length>1)add("<strong>Die achte Marke · 17 von 17</strong><p>Im Tagebuch [L] findest du den Ausgang deiner Reise und offene Nebengeschichten.</p>");
    if(reportData.earned)add('<div class="wages">'+reportData.earned+'</div>');
    if(reportData.item)btn("Anziehen · "+items[reportData.item].name,()=>{
      dress(reportData.item);self.action?.("dress");closeMenu();
    });
    btn(reportData.item?"Im Rucksack lassen":"Weiter",closeMenu);
    return;
  }
  if (i === 16) return socialPanel(add, btn, refresh);
  if (i === 1 || i === 11 || i === 12) return openBag(p, i - 11);
  if (i===2&&story&&!armed(state)){
    add("<p>Spare deine Punkte für die Waffenprobe im zweiten Kapitel. Danach kannst du hier deine ersten Talente erlernen.</p>");
    btn("Tagebuch [L]",()=>panel(3));return;
  }
  if (i === 9) {
    if(story&&!story.done.H12){
      add("<p>Du wählst deine erste Waffe im zweiten Kapitel am Übungsplatz. Nach „Aussage gegen Aussage“ sind alle sechs Spezialisierungen der Aschenwacht verfügbar.</p>");
      for(let r of roles)add("<p><strong>"+r.name+" · "+r.role+"</strong><br>"+r.blurb+"</p>");
      return;
    }
    add(
      '<div class="faction">Die Aschenwacht</div><p>Wähle am Rabenpass eine Spezialisierung. Stufe, Ausrüstung und Talentpunkte bleiben erhalten.</p><div id="choices"></div>',
    );
    roles.forEach((r, j) => {
      let b = document.createElement("button");
      b.style.setProperty("--hue", r.color);
      b.className = state.spec === j ? "picked" : "";
      b.innerHTML =
        "<div>" +
        icon(j === 0 ? "VisoredHelm" : r.icon) +
        "</div><small>" +
        r.order +
        " · " +
        r.role +
        "</small><strong>" +
        r.name +
        (state.spec === j ? " ✓" : "") +
        "</strong><span>" +
        r.blurb +
        "</span>";
      b.onclick = () => respec(j);
      $("choices").append(b);
    });
    if (zone)
      add("<small>Kehre für den Klassenwechsel zum Rabenpass zurück.</small>");
  }
  if (i === 10) {
    if(story&&!zone&&!story.open.H16&&!story.done.H16){
      add("<h3>Der versunkene Chor</h3><p>Im sechsten Kapitel öffnet Lysa die Kammer für fünf Abenteurer. Nimm bei ihr den Auftrag zum Chor an.</p>");
      btn("Zum Tagebuch",()=>panel(3));return;
    }
    if ([8, 9, 10, 11].some((j) => status(j) === "available") && !zone)
      add(
        "<small>Elric vergibt Aufträge für das Verlies. Nimm sie vor dem Betreten an.</small>",
      );
    add(
      "<h3>Der versunkene Chor</h3>Fünf Abenteurer · Vier Kämpfe<p>Bezwinge die Wachen und Fürst Malrec. Verlasse die roten Kreise, bevor sie explodieren.</p>",
    );
    if (zone) {
      if(chambers[wave])add("<h3>"+chambers[wave].name+"</h3><p>"+chambers[wave].effect+"</p><small>Einmal pro Gruppe · Am Handrad F drücken</small>");
      add("Gruppencode <b>" + zone + "</b><p>" + titles[wave] + "</p>");
      btn("Zurück zum Rabenpass", () => send({ join: "" }));
    } else {
      add(
        'Gib deinen Freunden auf diesem Server den gleichen Code. Der vorgeschlagene Code startet eine neue Gruppe.<p><input aria-label="Gruppencode" id="code" maxlength="10" value="' +
          Math.random().toString(36).slice(2, 8).toUpperCase() +
          '"></p>',
      );
      btn("Mit Gefährten betreten", () =>
        send({ join: $("code").value || " ", companions: true }),
      );
      btn("Nur mit Spielern betreten", () =>
        send({ join: $("code").value || " " }),
      );
      add(
        "<small>Der erste Spieler wählt den Modus. Gefährten machen Platz für Freunde. Wenn der letzte Spieler geht, schließt sich das Verlies.</small>",
      );
    }
  }
  if ([3, 6, 13, 14, 17, 18, 19].includes(i)) return questMenu(i, p, add, btn);
  if (i === 15) return lootMenu(add, btn);
  if (i === 0) return characterMenu(p, add, btn, refresh);
  if (i === 2) return skillMenu(p, add, btn, refresh);
  if (i === 4 && !zone) return atlasPanel(p, add, btn);
  if (i === 4) {
    add(
      '<canvas id="big" width="300" height="300" style="width:100%"></canvas><small>▲ Du &nbsp; 🟡 Wächter Elric &nbsp; 🔴 Gegner<br>' +
        (zone
          ? "Im Norden liegt der Altar."
          : "Gold markiert Händler. Türkise Quadrate zeigen das verfolgte Ziel, helle Quadrate weitere Ziele.") +
        "</small>",
    );
    map($("big").getContext("2d"), true);
  }
  if (i === 5) {
    btn("Weiterspielen", closeMenu);
    btn(
      "Reisemodus [F8] · " +
        (document.body.classList.contains("wander") ? "An" : "Aus"),
      () => {
        document.body.classList.toggle("wander");
        localStorage.wander = document.body.classList.contains("wander")
          ? "1"
          : "0";
        refresh();
      },
    );
    btn(
      "Grafik · " +
        {
          Auto: "Automatisch",
          High: "Hoch",
          Performance: "Leistung",
          Balanced: "Ausgewogen",
        }[quality()] +
        " · " +
        fps +
        " Bilder/s",
      () => {
        quality(true);
        refresh();
      },
    );
    btn(
      "Landschaft · " +
        (blocks ? "Klötze" : "Bergland") +
        " · Wechseln und neu laden",
      () => {
        localStorage.landscape = blocks ? "highlands" : "blocks";
        window.leaveGame();
      },
    );
    btn($("song").textContent,()=>$("song").click());
    p.lastElementChild.id="gameMusic";
    btn("Effekte · " + (volume ? "An" : "Aus"), () => {
      volume = !volume;
      localStorage.sound = volume ? "on" : "off";
      refresh();
    });
    btn("Beute in Reichweite automatisch nehmen · "+(state.autoLoot?"An":"Aus"),()=>{
      state.autoLoot=!state.autoLoot;refresh();
    });
    btn("Aktionsleiste zurücksetzen", () => {
      state.hotbar = keyNames.map((_, i) => i);
      bindBar();
      refresh();
    });
    btn("Tastenbelegung", () => panel(7));
    btn("Charakter", () => panel(0));
    btn("Tagebuch", () => panel(3));
    btn("Klassen [H]", () => panel(9));
    btn("Verlies [J]", () => panel(10));
    btn(zone ? "Verlies verlassen" : "Heimkehr", () => {
      closeMenu();
      if (zone) send({ join: "" });
      else cast(9);
    });
    btn("Zur Charakterauswahl",window.leaveGame);
    add(
      "<small>Automatisches Speichern · Gast lokal, Konto auf dem Server. Die Welt läuft im Menü weiter.</small>",
    );
  }
  if (i === 7)
    add(
      "H &nbsp; Klassen • J &nbsp; Verlies<br>W / S &nbsp; Vorwärts / rückwärts<br>A / D &nbsp; Drehen • Q / E &nbsp; Seitwärts<br>Rechts ziehen &nbsp; Drehen und umsehen<br>Links ziehen &nbsp; Kamera schwenken<br>Beide Maustasten &nbsp; Vorwärts<br>Mausrad &nbsp; Abstand<br>Leertaste &nbsp; Springen • Num &nbsp; Dauerlauf • Num / &nbsp; Gehen<br>Tab / Umschalt Tab &nbsp; Ziel wechseln<br>Rechtsklick &nbsp; Angreifen oder ansprechen<br>F8 &nbsp; Reisemodus • Umschalt + M &nbsp; Karte<br>F &nbsp; Interagieren • Umschalt + F &nbsp; Beute im Umkreis • T &nbsp; Autoangriff<br>1 – = &nbsp; Aktionsleiste · Zum Sortieren ziehen<br>O &nbsp; Gruppe • /p &nbsp; Gruppenchat<br>F2 – F6 &nbsp; Heilziel • G &nbsp; Ziel übernehmen<br>V &nbsp; Gegnernamen • Umschalt + Rechtsklick &nbsp; Alles plündern<br>Eingabe &nbsp; Chat • Esc &nbsp; Abbruch / Menü<h3>Fenster</h3>" +
        menus.map((a) => a[2] + " &nbsp; " + a[1]).join("<br>"),
    );

}
$("player").onclick = () => panel(0);
$("mini").onclick = () => panel(4);
$("quests").onclick = e => panel(zone||e.target.closest(".mainTask")&&journeyUI?.target?.step?.kill==="dungeon"?10:3);
$("qhead").onclick = () => {
  $("quests").hidden = !$("quests").hidden;
  $("qhead").firstElementChild.textContent = $("quests").hidden ? "+" : "−";
};
$("social").onclick = () => panel(16);
$("classes").onclick = () => panel(9);
$("dungeon").onclick = () => panel(10);
const guides = [
  [
    "Falk",
    "Jäger",
    -6,
    -15,
    2,
    0x535323,
    "Die Wölfe kommen bis an den Steg. Lies ihre Fährte, dann zeige ich dir, wie du ein Fell ohne Löcher abziehst.",
  ],
  [
    "Mara",
    "Alchemistin",
    5,
    11,
    5,
    0x75578e,
    "Die Leute zahlen gutes Geld für meine Tränke. Sie wissen nur nicht, dass die wichtigste Zutat im Schilf wächst.",
  ],
  [
    "Nero",
    "Kartograf",
    -5.1,
    13.8,
    4,
    0x795b36,
    "Ich suche eine sichere Route für die Händler. Die Wache will den Weg sperren. Wem vertraust du die Karte an?",
  ],
].map(([name, title, x, z, spec, col, line], i) => {
  const actor = knight(col,spec,"000000",{npc:name.toLowerCase()}),
    el = document.createElement("button");
  place(actor, x, z);
  actor.rotation.y = x < 0 ? -1.5 : 1.5;
  el.className = "tag trader";
  el.onclick = () => speakGuide(i);
  $("labels").append(el);
  return { name, title, actor, el, line };
});
function speakGuide(i) {
  if (zone || dist(guides[i].actor) > 3.4)
    return notify("Geh näher zu " + guides[i].name);
  panel(17 + i);
}
function nearGuide() {
  return !zone && guides.find((g) => dist(g.actor) < 3.4);
}
const teachers = ["Bram", "Falk", "Mara", "Nero"];
const disciplines = ["Schmiedekunst", "Jagd", "Alchemie", "Wege der Mark"];
function guild(owner, add, btn, near) {
  let n = teachers.indexOf(owner),
    job = 14 + n;
  if (n < 0) return;
  if(n===1){
    add("<h3>Federn vom Osthang</h3><p>„Die Rostläufer jagen östlich des Sees. Drei Schwungfedern und ein Wolfsfell halten dir den Regen vom Rücken.“</p>");
    btn("Moosumhang nähen · "+amount(state,"feder")+"/3 Federn · "+amount(state,"pelt")+"/1 Fell",()=>{
      if(!near()||amount(state,"feder")<3||!amount(state,"pelt"))return notify("Noch nicht genug Material");
      addItem(state,"feder",-3);addItem(state,"pelt",-1);loot("g41");reopen();
    });
  }
  let done = status(job) === "closed";
  let reopen = () => {
    update();
    let old = active;
    active = -1;
    panel(old);
  };
  function pay(label, cost, fn, fur = 0) {
    btn(
      label + " · " + money(cost) + (fur ? " + " + fur + " Wolfsfelle" : ""),
      () => {
        if (!near()) return notify("Komm näher.");
        if (state.coins < cost || amount(state, "pelt") < fur)
          return notify("Dir fehlen Silber oder Felle.");
        if (fur) addItem(state, "pelt", -fur);
        state.coins -= cost;
        fn();
        sound("coin");
        reopen();
      },
    );
  }
  if (n === 3) {
    if (!done) return;
    if (!state.route) {
      add(
        "<p>Nur eine Abschrift ist übrig. Wer erhält die Karte? Diese Wahl bleibt bestehen.</p>",
      );
      for (let [key, label] of [
        ["watch", "Der Wache geben · dauerhaft +15 Leben"],
        ["guild", "An die Händler verkaufen · 35 Silber"],
      ])
        btn(label, () => {
          if (!near() || state.route) return;
          state.route = key;
          if (key === "watch") hp += 15;
          else state.coins += 35;
          reopen();
        });
    } else
      add(
        "<p>" +
          (state.route === "watch"
            ? "Die Wache patrouilliert dank dir wieder. Du trägst ihr Schutzzeichen (+15 Leben)."
            : "Deine Abschrift hat die Händler erreicht. Der Südweg ist wieder offen.") +
          "</p>",
      );
    return;
  }
  const learned = state.lessons[n];
  add(
    "<h3>" +
      disciplines[n] +
      " · " +
      (learned ? "Geselle" : done ? "Lehrprobe bestanden" : "Lehrprobe offen") +
      "</h3>",
  );
  if (!done) {
    add(
      "<small>Erledige zuerst „" +
        jobs[job][0] +
        "“. Danach kostet die Lehre 8 Silber.</small>",
    );
    return;
  }
  if (!learned) {
    pay(
      [
        "Schmieden lernen · Waffen herstellen",
        "Jagd lernen · doppelte Felle und Gerben",
        "Alchemie lernen · Tränke brauen",
      ][n],
      8,
      () => (state.lessons[n] = true),
    );
    return;
  }
  if(story&&!story.done.H06){
    add("<small>Weitere Rezepte nach der Waffenprobe.</small>");return;
  }
  if (n === 0) {
    const id = "g" + weapon(state) + 2;
    add(
      "<small>Rohstahl und Holzkohle sind im Preis enthalten. Deine Waffe erhältst du im Rucksack.</small>",
    );
    pay("Herstellen · " + items[id].name, 22, () => loot(id));
    if (!state.honed)
      pay(
        "Schleiftechnik lernen · dauerhaft +2 Schaden",
        15,
        () => (state.honed = true),
      );
  }
  if (n === 1) {
    add(
      "<small>Du bekommst beim Plündern jedes gewöhnlichen Wolfs zwei Felle. Im Rucksack liegen " +
        amount(state, "pelt") +
        ".</small>",
    );
    pay("Nähen · " + items.g42.name, 4, () => loot("g42"), 2);
    if (amount(state, "pelt"))
      btn("Ein Wolfsfell für 5 Silber abgeben", () => {
        if (near() && amount(state, "pelt")) {
          addItem(state, "pelt", -1);
          state.coins += 5;
          reopen();
        }
      });
  }
  if (n === 2) {
    add(
      "<small>Mara stellt dir ihren Kessel zur Verfügung. Du zahlst nur die Zutaten.</small>",
    );
    if(story&&!amount(state,"kraut"))add("<small>Ein Wasserstern fehlt. Suche am Ufer unterhalb von Falk.</small>");
    else pay(story?"Drei Heiltränke brauen · 1 Wasserstern":"Drei Heiltränke brauen", 4, () => {
      if(story)addItem(state,"kraut",-1);addItem(state,"potion",3)
    });
    if (!state.elixir)
      pay("Elixier der Kraft · dauerhaft +20 Leben", 19, () => {
        state.elixir = true;
        hp += 20;
      });
  }
}

const merchants = ["Bram · Schmied", "Lysa · Schneiderin"].map((name, i) => {
  const actor = knight(i ? 0x23756e : 0x9d4827, i ? 4 : 1,"000000",{npc:i?"lysa":"bram"});
  const side = i ? 1 : -1;
  place(actor, side * 4.85, 3.8);
  actor.rotation.y = side * 1.95;
  const stand = marketStand(side * 5.45, 3.55, i);
  const labelEl = document.createElement("button");
  labelEl.className = "tag trader";
  labelEl.innerHTML = icon(i ? "SewingNeedle" : "Anvil") + name;
  labelEl.onclick = () => shop(i);
  $("labels").append(labelEl);
  return { name, actor, stand, labelEl, i };
});
function nearbyShop() {
  return merchants.find((m) => !zone && dist(m.actor) < 3.35);
}
function shop(i) {
  if (zone || dist(merchants[i].actor) >= 3.35)
    return notify("Geh näher zu " + merchants[i].name);
  panel(13 + i);
}
function money(n) {
  return (
    (n >= 100 ? Math.floor(n / 100) + " Gold " : "") +
    (n % 100 || !n ? (n % 100) + " Silber" : "")
  );
}
function loot(id) {
  let it = items[id];
  addItem(state, id);
  sound("coin");
  log("Erhalten " + it.name + " · " + grades[it.rank], shades[it.rank]);
  update();
}
function dress(id) {
  let old = maxHP();
  if (!equip(state, id)) return;
  hp = Math.max(1, Math.round((hp * maxHP()) / old));
  if(self.setLook)self.setLook({...appearance(state),gear:state.gear.join(""),spec:state.spec});
  else {
  let before = self;
  self = hero(state.spec, state.gear.join(""));
  self.position.copy(before.position);
  self.rotation.copy(before.rotation);
  scene.remove(before);
  }
  loadout();
  update();
}
function openBag(p, shopId) {
  const merchant = merchants[shopId];
  let mode = merchant ? "Kaufen" : "Tasche",
    selection = "",
    message = "";
  p.className = "market";
  function render() {
    const old = p.querySelector(".marketBody");
    if (old) old.remove();
    let wrap = document.createElement("div");
    wrap.className = "marketBody";
    p.append(wrap);
    let purse =
      '<div class="money">' + icon("TwoCoins") + money(state.coins) + "</div>";
    const goods =
      mode === "Kaufen"
        ? stock(shopId,state)
        : Object.keys(state.bag)
            .concat(state.potions ? ["potion"] : [])
            .map((id) => items[id])
            .filter(it=>it&&(!merchant||it.value));
    if (mode === "Kaufen")
      goods.sort(
        (a, b) =>
          Number(b.type === weapon(state)) - Number(a.type === weapon(state)),
      );
    const equipped = wearing(state);
    let list = merchant ? goods : [...goods, ...equipped];
    if (!list.some((it) => it.id === selection)) selection = list[0]?.id;
    let it = items[selection];
    function tile(item, equipped = false) {
      const count = amount(state, item.id);
      return (
        '<button class="tile ' +
        (selection === item.id ? "selected" : "") +
        '" data-key="' +
        item.id +
        '" aria-label="' +
        item.name +
        '" title="' +
        item.name +
        '" style="--tone:' +
        shades[item.rank] +
        '">' +
        icon(item.icon, shades[item.rank]) +
        (equipped
          ? "<small>" + slots[item.type] + "</small>"
          : mode !== "Kaufen" && count > 1
            ? "<b>" + count + "</b>"
            : "") +
        "</button>"
      );
    }
    const heading = merchant
      ? '<div class="tradeTabs"><button data-mode="Kaufen">Kaufen</button><button data-mode="Verkaufen">Verkaufen</button></div>'
      : "<h3>Angelegt</h3>";
    const gearRow = merchant
      ? ""
      : '<div class="gearRow">' +
        equipped.map((t) => tile(t, true)).join("") +
        "</div><h3>Rucksack <small> · " +
        goods.length +
        " Stapel</small></h3>";
    const cells =
      goods.map((t) => tile(t)).join("") +
      "<i></i>".repeat(Math.max(0, (merchant ? 24 : 18) - goods.length));
    wrap.innerHTML =
      purse +
      '<div class="bagLayout"><div>' +
      heading +
      gearRow +
      '<div class="bagGrid">' +
      cells +
      '</div></div><div class="inspect"></div></div><footer></footer>';
    const footer = wrap.querySelector("footer");
    footer.textContent =
      message ||
      (merchant
        ? "Angelegte Ausrüstung behältst du. Verkaufe überschüssige Gegenstände aus dem Rucksack."
        : "Besuche Bram und Lysa am Markt, um Ausrüstung zu kaufen oder zu verkaufen.");
    for (let btn of wrap.querySelectorAll("[data-key]"))
      btn.onclick = () => {
        selection = btn.dataset.key;
        message = "";
        render();
      };
    for (let btn of wrap.querySelectorAll("[data-mode]")) {
      btn.classList.toggle("picked", mode === btn.dataset.mode);
      btn.onclick = () => {
        mode = btn.dataset.mode;
        selection = "";
        message = "";
        render();
      };
    }
    if(!merchant)bagControls(p,state,dress,render,notify);
    let detail = wrap.querySelector(".inspect");
    if (!it) {
      detail.textContent = "Dein Rucksack ist leer.";
      return;
    }
    detail.style.setProperty("--tone", shades[it.rank]);
    const gear = it.type < 6,
      oldItem = gear ? worn(state, it.type) : null,
      wearable = it.type >= 3 || it.type === weapon(state);
    const wornNow = !merchant && equipped.includes(it)&&!amount(state,it.id);
    const change = gear ? it.bonus - oldItem.bonus : 0;
    const info = gear
      ? "+" + it.bonus + (it.type === 5 ? "% Lauftempo" : " " + statName(it))
      : it.id === "potion"
        ? "Heilt 70 Lebenspunkte."
        : it.info||"Verkaufe diese Trophäe für Silber.";
    detail.innerHTML =
      icon(it.icon, shades[it.rank]) +
      "<strong>" +
      it.name +
      "</strong><small>" +
      grades[it.rank] +
      " · " +
      (slots[it.type] || (it.type === 8 ? "Geschichte" : it.type === 6 ? "Handelsware" : "Verbrauchsgut")) +
      "</small><p>" +
      info +
      "</p>";
    if (gear && it.type < 3 && wearable && armed(state))
      detail.insertAdjacentHTML(
        "beforeend",
        "<small>" +
          dps(it) +
          " SPS · " +
          (1.05 - 0.05 * it.rank - 0.045 * rank("tempo")).toFixed(2) +
          " s pro Schlag</small>",
      );
    if (gear && !wearable)
      detail.insertAdjacentHTML(
        "beforeend",
        "<small>Benötigt " +
          ["Vorhut", "Waldläufer", "Zirkel"][it.type] +
          "</small>",
      );
    if (change && wearable)
      detail.insertAdjacentHTML(
        "beforeend",
        '<small class="' +
          (change > 0 ? "up" : "down") +
          '">' +
          (change > 0 ? "+" : "") +
          change +
          (it.type === 5 ? "%" : "") +
          " vs. " +
          oldItem.name +
          "</small>",
      );
    if (!merchant && it.value)
      detail.insertAdjacentHTML(
        "beforeend",
        "<small>Verkaufswert · " + money(salePrice(state,it)) + "</small>",
      );
    function action(label, fn, disabled = false) {
      let b = document.createElement("button");
      b.textContent = label;
      b.disabled = disabled;
      b.onclick = fn;
      detail.append(b);
    }
    if (merchant) {
      detail.insertAdjacentHTML(
        "beforeend",
        "<small>Im Rucksack · " +
          amount(state, it.id) +
          (equipped.includes(it) ? " · Angelegt" : "") +
          "</small>",
      );
      const buy = mode === "Kaufen",
        price = buy ? it.price : salePrice(state,it);
      action(
        mode + " · " + money(price),
        () => {
          if (zone || dist(merchant.actor) >= 3.35) return closeMenu();
          if (!trade(state, shopId, it.id, buy)) return;
          message =
            (buy ? "Gekauft " : "Verkauft ") +
            it.name +
            " für " +
            money(price) +
            ".";
          log(message);
          update();
          render();
        },
        buy && state.coins < price,
      );
      if (buy && state.coins < price)
        detail.insertAdjacentHTML(
          "beforeend",
          '<small class="down">Benötigt ' +
            money(price - state.coins) +
            " zusätzlich</small>",
        );
      if (
        buy &&
        gear &&
        wearable &&
        amount(state, it.id) &&
        !equipped.includes(it)
      )
        action("Aus Rucksack anlegen", () => {
          dress(it.id);
          message = "Angelegt " + it.name;
          render();
        });
    } else if(it.id==="spange")action(story.pin?"Spange ablegen":"Spange anstecken",()=>{
      story.pin=!story.pin;self.setLook?.(appearance(state));update();render();
    });
    else if (it.id === "potion")
      action("Trank trinken", () => {
        let count = state.potions;
        cast(7);
        message =
          state.potions < count
            ? "Du hast einen Heiltrank getrunken."
            : hp >= maxHP()
              ? "Du bist bereits gesund."
              : "Noch nicht bereit.";
        render();
      });
    else if (gear && wearable) {
      if (wornNow && !it.rank && !it.look)
        detail.insertAdjacentHTML(
          "beforeend",
          "<small>Grundausrüstung</small>",
        );
      else
        action(wornNow ? "Ablegen" : "Anlegen", () => {
          dress(wornNow ? "g" + it.type + "0" : it.id);
          message = (wornNow ? "Abgelegt " : "Angelegt ") + it.name;
          render();
        });
    }
  }
  render();
}

// Ground targets stay in world coordinates. Use the same point on the atlas and tracker.
const plant = story?relic(-10,-17,"herb"):null;
if(plant)plant.visible=false;
function atHerb(){return plant?.visible && dist(plant)<2.1}
function gatherHerb(){
  if(!atHerb())return;
  story.harvest=Date.now()+60000;plant.visible=false;
  loot("kraut");notify("Wasserstern gepflückt");
}
const clue=document.createElement("button");
clue.id="clue";
clue.className="tag";
clue.innerHTML="◆";
clue.hidden=true;
clue.onclick=talk;
$("labels").append(clue);
function updateTrail(){
  if(!story)return;
  plant.visible=!zone&&story.done.H05&&!((story.harvest||0)>Date.now());
  const t=journeyUI.target;
  const range=$("range");
  if(!range||!t)return;
  if(t.step?.kill==="dungeon"){range.textContent="J · Verlies betreten";return}
  if(!t.pos)return;
  const [x,z]=t.pos;
  const dx=x-self.position.x,dz=z-self.position.z;
  const direction=Math.atan2(dx,-dz)+yaw;
  const d=hypot(dx,dz);
  range.textContent=t.step?.kill&&d<5?"Tab · Ziel wählen, 1 · Angriff":
    !t.step?.kill&&d<(typeof t.at==="string"?3.25:2.05)?"In Reichweite · F":(["↑","↗","→","↘","↓","↙","←","↖"][(Math.round(direction*4/PI)%8+8)%8]+"  "+Math.ceil(d)+" m");
}
function trailMarker(){
  const target=journeyUI?.target;
  if(!target?.pos||zone||!target.step||target.step.kill||typeof target.at==="string"||active>=0){
    clue.hidden=true;return;
  }
  const [x,z]=target.pos;
  const d=hypot(x-self.position.x,z-self.position.z);
  clue.hidden=d<1.6||d>26;
  if(clue.hidden)return;
  clue.title=target.label;
  const pos=new T.Vector3(x,height(x,z)+1.08+sin(now*2)*.07,z).project(cam);
  clue.hidden=pos.z>1||pos.z<0||Math.abs(pos.x)>.95||Math.abs(pos.y)>.9;
  clue.style.left=50*(1+pos.x)+"%";
  clue.style.top=50*(1-pos.y)+"%";
}

function talk() {
  if (nearbyDrop()) return plunder(nearbyDrop());
  if(nearLever())return operateLever();
  if (zone) return panel(10);
  if(journeyUI?.talk())return;
  if(atHerb())return gatherHerb();
  let n = nearest();
  if (n) return advance(n.job, n.key);
  if (nearGuide()) return speakGuide(guides.indexOf(nearGuide()));
  if (nearbyShop()) return shop(nearbyShop().i);
  if (dist(warden) < 4) panel(6);
  else notify("Geh näher zu Wächter Elric");
}
tag.onclick = $("prompt").onclick = talk;
document.addEventListener("contextmenu",e=>{
  const el=e.target.closest?.("#labels .tag,#prompt");
  if(el){e.preventDefault();if(active<0)el.click()}
});
let downX,
  downY,
  heading = 0;
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if(state.creating)return;
  if (active >= 0) {
    closeMenu();
    return;
  }
  drag = e.buttons;
  downX = e.clientX;
  downY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  drag = e.buttons;
  yaw -= e.movementX * 0.005;
  pitch = max(-0.35, min(1.19, pitch + e.movementY * 0.004));
  if (drag & 2) heading = yaw;
};
canvas.onpointerup = (e) => {
  if (drag === 1) yaw = heading;
  if (!drag) return;
  drag = e.buttons;
  if (hypot(e.clientX - downX, e.clientY - downY) > 5) return;
  if(flat){
    const x=self.position.x+(e.clientX-innerWidth/2)/mapScale();
    const z=self.position.z+(e.clientY-innerHeight/2)/mapScale();
    const distance=o=>hypot(o.position.x-x,o.position.z-z);
    const objects=[...enemies.filter(o=>o.visible),...drops.filter(d=>d.area===zone),
      ...(zone?[]:[warden,...guides.map(g=>g.actor),...merchants.map(m=>m.actor)])];
    const hit=objects.sort((a,b)=>distance(a)-distance(b))[0];
    if(hit&&distance(hit)<1.6)return interact(hit,e);
    if(e.button===2)return talk();
    return select(null);
  }
  let r = new T.Raycaster();
  r.setFromCamera(
    {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: 1 - (e.clientY / innerHeight) * 2,
    },
    cam,
  );
  if(e.button===2&&zone&&mechanism3D.root.visible&&!leverUsed&&r.intersectObject(mechanism3D.root,true).length)return operateLever();
  if(e.button===2){
    // Use body-sized hit areas even for animated meshes with narrow limbs.
    const candidates=[...drops.filter(d=>d.area===zone),...(zone?[]:[warden,...guides.map(g=>g.actor),...merchants.map(m=>m.actor)])];
    let best=null,depth=Infinity;
    for(const obj of candidates){
      const loot=drops.includes(obj);
      const bounds=new T.Box3().setFromCenterAndSize(obj.position.clone().add(new T.Vector3(0,loot?.35:.93,0)),new T.Vector3(1,loot?.95:1.98,1));
      const hit=r.ray.intersectBox(bounds,new T.Vector3());
      if(hit&&hit.distanceTo(cam.position)<depth){best=obj;depth=hit.distanceTo(cam.position)}
    }
    if(best){
      if(drops.includes(best)){plunder(best);if(e.shiftKey&&active===15)$("panel").lastElementChild.click();return}
      if(best===warden)return dist(warden)<4?panel(6):notify("Geh näher zu Elric");
      const g=guides.findIndex(x=>x.actor===best);
      return g>=0?speakGuide(g):shop(merchants.findIndex(x=>x.actor===best));
    }
  }
  let hits = r.intersectObjects(
    [
      ...(zone
        ? []
        : [
            warden,
            ...guides.map((g) => g.actor),
            ...merchants.map((m) => m.actor),
          ]),
      ...drops.filter((d) => d.area === zone),
      ...enemies.filter((a) => a.visible),
    ],
    true,
  );
  if (!hits.length) return select(null);
  let o = hits[0].object;
  while (o.parent !== scene) o = o.parent;
  interact(o,e);
};
function interact(o,e){
  if (drops.includes(o)) {
    plunder(o);
    if (e.shiftKey && e.button === 2 && active === 15)
      $("panel").lastElementChild.click();
    return;
  }
  if (o === warden)
    return dist(warden) < 4 ? panel(6) : notify("Geh näher zu Elric");
  let guideIndex = guides.findIndex((g) => g.actor === o);
  if (guideIndex >= 0) return speakGuide(guideIndex);
  let trader = merchants.find((m) => m.actor === o);
  if (trader) return shop(trader.i);
  select(o);
  if (e.button === 2) {
    auto = armed(state);
    cast(0);
  }
};
canvas.onwheel = (e) => {
  zoom = min(14, max(2.4, zoom + e.deltaY * 0.006));
};
window.onblur = () => {
  keys.clear();
  drag = 0;
  run = false;
};
window.onkeyup = (e) => keys.delete(e.code);
window.onkeydown = (e) => {
  let k = e.code;
  if (document.activeElement.tagName === "INPUT") {
    if (k === "Enter" || k === "Escape") {
      if (
        k === "Enter" &&
        document.activeElement === $("say") &&
        $("say").value.trim()
      ) {
        send({ chat: $("say").value });
        $("say").value = "";
        channel = 0;
      }
      document.activeElement.blur();
    }
    return;
  }
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  e.preventDefault();
  if (e.repeat) return;
  if (k === "Escape") {
    if (casting) interrupt("Abgebrochen");
    else if (active >= 0) closeMenu();
    else if (target) select(null);
    else panel(5);
    return;
  }
  if (k === "F8") {
    document.body.classList.toggle("wander");
    localStorage.wander = document.body.classList.contains("wander")
      ? "1"
      : "0";
    return;
  }
  if (k === "KeyM" && e.shiftKey) return panel(4);
  let idx = menus.findIndex((a) => "Key" + a[2] === k);
  if (idx >= 0) return panel(idx);
  if (k === "KeyP") return panel(2);
  if (k === "KeyN" || k === "KeyK") return panel(2);
  if (k === "KeyI") return panel(1);
  if (k === "KeyO") return panel(16);
  if (k === "KeyH") return panel(9);
  if (k === "KeyJ") return panel(10);
  if (k === "F1") return panel(7);
  if (active >= 0) return;
  keys.add(k);
  if (k === "Enter") {
    keys.clear();
    run = false;
    $("say").focus();
  }
  if (k === "Tab") {
    let list = nearby(),
      index = list.indexOf(target);
    select(
      list[
        (index < 0 ? 0 : index + (e.shiftKey ? -1 : 1) + list.length) %
          list.length
      ],
    );
    if (!target) notify("Kein Gegner in der Nähe");
  }
  if (k === "Space" && !jump) vy = 6;
  if (k === "KeyF") e.shiftKey?gatherDrops():talk();
  if (k === "KeyX") journeyUI?.drop();
  if (k === "KeyT" && armed(state)) {
    if (!target) select(nearby()[0]);
    auto = !auto;
  }
  if (k === "NumpadDivide") walk = !walk;
  if (k === "NumLock" || k === "Backquote") run = !run;
  if (k === "KeyW" || k === "KeyS") run = false;
  if (k === "KeyV") togglePlates();
  if (k === "KeyG") assist();
  if (/^F[2-6]$/.test(k)) setFocus(Number(k[1]) - 2);
  if (keyCodes.includes(k)) cast(state.hotbar[keyCodes.indexOf(k)]);
};
let ring = new T.Mesh(
  new T.RingGeometry(0.78, 0.85, 42),
  new T.MeshBasicMaterial({ color: 0xff4821, side: T.DoubleSide }),
);
scene.add(ring);
ring.rotation.x = -PI / 2;
let last = 0,
  lastMap = -1,
  lastSend = -1;
let fps = 0,
  frames = 0,
  sample = 0;
function frame(ms) {
  if(document.hidden||state.creating){last=ms*.001;requestAnimationFrame(frame);return}
  frames++;
  if (ms - sample >= 1000) {
    fps = Math.round((frames * 1000) / (ms - sample));
    if(sample&&quality()==="Auto"&&fps<28&&fps>0)reduceLoad();
    sample = ms;
    frames = 0;
  }
  now = ms * 0.001;
  let dt = min(0.14, now - last);
  last = now;
  let key = (k) => Number(keys.has("Key" + k)),
    turn = key("D") - key("A"),
    f = (key("W") || run || drag === 3 ? 1 : 0) - key("S"),
    s = key("E") - key("Q");
  if (drag & 2) s += turn;
  else yaw -= turn * dt * 2.6;
  if (drag !== 1 && (f || s || turn || drag || !target)) heading = yaw;
  if(story&&!story.cover&&(f||s)){story.cover=true;update()}
  let v =
    ((story?.carry?2.45:walk ? 2.3 : 5.7) *
      (1 + worn(state, 5).bonus / 100) *
      (haste > now ? 1.95 : 1) *
      dt) /
    max(1, hypot(f, s));
  let x = max(
    -19,
    min(19, self.position.x + v * (cos(heading) * s - sin(heading) * f)),
  );
  let z = max(
    -44,
    min(17, self.position.z - v * (cos(heading) * f + sin(heading) * s)),
  );
  if (zone) {
    x = max(-6.7, min(6.7, x));
    z = min(8, max([-14, -26, -35, -44, -44][wave], z));
  }
  if (!zone && !obstructed(self.position.x, self.position.z)) {
    if (obstructed(x, self.position.z)) x = self.position.x;
    if (obstructed(x, z)) z = self.position.z;
  }
  vy -= 16 * dt;
  jump = max(0, jump + vy * dt);
  place(self, x, z);
  self.position.y += jump;
  lamp.position.copy(self.position);
  lamp.position.y += 1.55;
  resolveCast(f || s);
  if (queue && now >= gcd && now >= cd[queue.i]) {
    let q = queue;
    queue = null;
    if (now <= q.until) cast(q.i);
  }

  self.rotation.y = heading;
  self.animate(now, f || s, max(0, sin(min(1, (now - swing) * 1.98) * PI)),{air:jump,carry:!!story?.carry});
  if (!state.creating && now - lastSend > 0.075) {
    send({
      x,
      z,
      jump,
      a: heading,
      name: state.name,
      spec: state.spec,
      level: state.level,
      aim: enemies.indexOf(target),
      mp: Math.ceil(mp),
      gear: state.gear.join(""),
      look:appearance(state),
      hp: Math.ceil(hp),
      max: maxHP(),
    });
    lastSend = now;
  }
  camera();
  trailMarker();
  for (let e of [...enemies, ...others.values()]) {
    if (!e.visible || !e.to) continue;
    let a = e.to.x - e.position.x,
      b = e.to.z - e.position.z;
    let ease = min(1, dt * 10);
    place(e, e.position.x + a * ease, e.position.z + b * ease);
    if (e.tag) {
      e.rotation.y = e.to.a;
      e.position.y += e.to.jump || 0;
      e.animate(now, hypot(a, b) > 0.1, now - (e.attack || -1) < 0.27 ? 1 : 0,{carry:!!e.to.look?.carry});
      label(e.tag, e, 2.2);
    } else if(e===surface[4]&&hypot(a,b)<=.014)e.animate(now,false);
    else if (hypot(a, b) > 0.014) {
      e.rotation.y = Math.atan2(-a, -b);
      e.animate(now, true, 0);
    }
  }
  enemies.forEach((o, i) => {
    if (!o.title) {
      o.title = document.createElement("div");
      o.title.className = "tag foe";
      $("labels").append(o.title);
    }
    if (!zone && !showPlates && o !== target && o.victim !== myId) {
      o.title.style.display = "none";
      return;
    }
    if (!o.visible || dist(o) > 28) {
      o.title.style.display = "none";
      return;
    }
    label(o.title, o, o.scale.y * (zone ? 2.35 : 1.55));
    o.title.textContent = unitLevel(o) + " · " + mobName(i);
    o.title.classList.toggle("marked", target === o);
    o.title.style.setProperty("--life", (o.hp / o.max) * 100 + "%");
  });
  $("danger").hidden = !warning.visible;
  if(warning.visible){
    const left=max(0,warning.userData.deadline-now);
    const danger=dist(warning)<4;
    $("danger").textContent=(danger?"Ausweichen!":"Außer Reichweite")+" · Ritual "+left.toFixed(1).replace(".",",")+" s";
    $("danger").style.color=danger?"#ff9479":"#b9efb2";
    $("danger").style.background="linear-gradient(90deg,#71251ecd "+(100*min(1,left/2.6))+"%,#160f13db 0)";
  }
  ring.visible = !!target;
  if (target) {
    ring.position.copy(target.position);
    ring.position.y += 0.21;
    if (auto && dist(target) < role().range) cast(0, true);
    if (dist(target) > 38) select(null);
  }
  for (let d of [...drops]) {
    d.visible = d.area === zone;
    if (Date.now() > d.expires) removeDrop(d);
  }
  for (let m of merchants) {
    let symbol = marker(m.i ? "Lysa" : "Bram");
    if (m.symbol !== symbol) {
      m.symbol = symbol;
      m.labelEl.innerHTML =
        (symbol || icon(m.i ? "SewingNeedle" : "Anvil")) + m.name;
    }
    m.stand.visible = m.actor.visible = !zone;
    m.actor.animate(now, false, 0,{talk:active===13+m.i});
    if (zone || dist(m.actor) > (story?8:14)) m.labelEl.style.display = "none";
    else label(m.labelEl, m.actor, 2.25);
  }
  for (let g of guides) {
    g.actor.visible = !zone;
    if (zone || dist(g.actor) > (story?5:12)) g.el.style.display = "none";
    else {
      g.actor.animate(now, false, 0);
      let m = marker(g.name);
      if (g.mark !== m) {
        g.mark = m;
        g.el.innerHTML = m + g.name + " · " + g.title;
      }
      label(g.el, g.actor, 2.4);
    }
  }
  warden.animate(now, false, 0);
  if (zone || dist(warden) > (story?10:18)) tag.style.display = "none";
  mechanism3D.update(zone?wave:-1,leverUsed,now);
  const lever=chambers[wave], indicator=$("lever");
  indicator.hidden=!zone||!lever||active>=0;
  if(!indicator.hidden){
    const status=leverUsed?(effectMs>0?"Aktiv · "+Math.ceil(effectMs/1000)+" s":"Benutzt"):(lever.x<0?"Westen":"Osten")+" · "+Math.ceil(dist(mechanism3D.root))+" m";
    const line=lever.name+" · "+status;
    if(indicator.textContent!==line){indicator.textContent=line;indicator.title=lever.effect}
  }
  const travel=journeyUI?.prompt();
  $("prompt").textContent =
    active < 0 && nearbyDrop()
      ? "[F]  Beute · " + nearbyDrop().source
      : active<0&&nearLever()?"[F]  "+lever.action
      : zone || active >= 0
        ? ""
        : travel ? "[F]  "+travel
        : atHerb()?"[F]  Wasserstern pflücken"
        : nearest()
          ? "[F]  " + jobs[nearest().job][0]
          : nearGuide()
            ? "[F]  Sprich mit " + nearGuide().name
            : nearbyShop()
              ? "[F]  Sprich mit " + nearbyShop().name
              : dist(warden) < 4
                ? "[F]  Sprich mit Wächter Elric"
                : "";
  for (let i = fx.length - 1; i >= 0; i--) {
    let a = fx[i],
      t = (now - a.start) * 3;
    if (t >= 1) {
      scene.remove(a.sprite);
      a.sprite.material.dispose();
      fx.splice(i, 1);
    } else {
      a.sprite.position.lerpVectors(a.origin, a.dest.position, t);
      a.sprite.position.y += 1 + 0.5 * sin(t * PI);
    }
  }
  combatHud();
  if (now - lastMap > 0.2) {
    map(ctx);
    if (!zone) {
      const { x, z } = self.position;
      let area =
        z > 8
          ? "Südviertel"
          : z < -35
            ? "Rabenfeste"
            : x < -7 && z < -13 && !blocks
              ? "Spiegelsee"
              : z < -26
                ? "Nordbogen"
                : z < -12
                  ? "Wolfswald"
                  : "Rabenpass";
      document.querySelector(".orn").textContent = area;
      if (waypoint && hypot(waypoint.x - x, waypoint.z - z) < 1.9) {
        waypoint = null;
        notify("Wegpunkt erreicht");
      }
      $("region").textContent = waypoint
        ? "Wegpunkt · " +
          Math.round(hypot(waypoint.x - x, waypoint.z - z)) +
          " m"
        : story?chapterNames[chapter(story)]:"Die Aschenmark";
      updateTrail();
    }
    lastMap = now;
    $("clock").textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }
  mp = min(100, mp + dt * 5);
  if (!inBattle() && !enemies.some((e) => e.visible && dist(e) < 6))
    hp = min(maxHP(), hp + dt * 4);
  bar("hp", hp, maxHP());
  bar("mana", mp, 100);
  if(flat)drawFlat();else if(!state.creating)draw(now);
  if(!$("gate").hidden)window.readyFrame();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.loadStage?.(state.creating?"Charakterauswahl":"Erstes Bild");
if(state.creating)builder(state,roles,self,portrait,()=>{
  hp=maxHP();loadout();update();notify("Willkommen am Rabenpass, "+state.name);
},icon);
if(state.creating)window.readyFrame();
if(flat)log("Kartenmodus · W vorwärts, A/D drehen, F interagieren.");
if (sessionStorage.create) {
  sessionStorage.removeItem("create");
  if(!story)panel(9);
}
$("lever").onclick=()=>nearLever()?operateLever():panel(10);
