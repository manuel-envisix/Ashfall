export const grades = [
  "Gewöhnlich",
  "Ungewöhnlich",
  "Selten",
  "Episch",
  "Legendär",
];
export const shades = ["#d9d4c6", "#83d98b", "#6bbaff", "#ca8bff", "#ffad47"];
export const slots = [
  "Schwert",
  "Bogen",
  "Stab",
  "Rüstung",
  "Umhang",
  "Stiefel",
];
const names = [
  [
    "Eisenlangschwert",
    "Wächterklinge",
    "Frostbiss",
    "Veyrs Schwur",
    "Kronenspalter",
  ],
  ["Eibenbogen", "Wächterbogen", "Dornenweber", "Dämmersehne", "Sonnenspieß"],
  [
    "Eschenstab",
    "Wächterstab",
    "Gletscherspitze",
    "Abendstab",
    "Malrecs Stern",
  ],
  [
    "Wachpanzer",
    "Waldläuferwams",
    "Sturmpanzer",
    "Abendharnisch",
    "Goldene Ägis",
  ],
  ["Grenzmantel", "Moosumhang", "Tiefseemantel", "Dämmerhülle", "Glutkrone"],
  [
    "Lederstiefel",
    "Wanderstiefel",
    "Gletscherstiefel",
    "Nachtbeinschienen",
    "Morgenläufer",
  ],
];
const icons = [
  "Broadsword",
  "BowArrow",
  "WizardStaff",
  "ChestArmor",
  "Cloak",
  "LeatherBoot",
];
export const items = {};
// These protected pieces can be worn even though they have no vendor price.
for (const [id, name, look, bonus] of [
  ["leinen", "Zerrissenes Leinenhemd", 0, 0],
  ["jacke", "Lysas Arbeitsjacke", 1, 8],
  ["riemen", "Arbeitsjacke mit Riemen", 2, 14],
  ["wams", "Gestepptes Wams", 3, 32],
  ["panzer", "Schutz der Aschenwacht", 4, 65],
]) {
  items[id] = { id, name, type:3, rank:Math.max(0,look-1), look, bonus,
    icon:look<3?"FurShirt":"ChestArmor", stat:"health", value:0 };
}
for(const [id,name,icon,info] of [
  ["marke","Die achte Marke","TwoCoins","Messing, mit blauem Garn an ein Stück Holz gebunden."],
  ["decke","Geliehene Decke","Cloak","Lysa braucht sie zurück, sobald du die Jacke hast."],
  ["schlussel","Werkhofschlüssel","OldLantern","Bram hat dir die Schmiede anvertraut."],
  ["spange","Ilvas Spange","TwoCoins","Eine Kerbe quer durch die Acht. Ilva lebt."],
  ["kraut","Wasserstern","MagicSwirl","Für drei Heiltränke bei Mara."],
])items[id]={id,name,icon,type:8,rank:0,value:0,info};
for (let [type, row] of names.entries())
  for (let [rank, name] of row.entries()) {
    const id = "g" + type + rank;
    const stat =
      type < 3
        ? "damage"
        : type === 3
          ? "health"
          : type === 4
            ? "defense"
            : "speed";
    const bonus = {
      damage: [0, 7, 12, 17, 23],
      health: [0, 25, 45, 65, 90],
      defense: [0, 1, 2, 3, 4],
      speed: [0, 5, 9, 13, 18],
    }[stat][rank];
    const price =
      type < 3 ? [0, 18, 45, 110, 220][rank] : [0, 8, 26, 70, 145][rank];
    items[id] = {
      id,
      type,
      rank,
      name,
      icon: icons[type],
      stat,
      bonus,
      price,
      value: Math.floor(price * 0.4),
    };
  }
items.pelt = {
  id: "pelt",
  name: "Wolfsfell",
  type: 6,
  rank: 0,
  icon: "FurShirt",
  value: 2,
};
items.fang = {
  id: "fang",
  name: "Schwarzfangs Zahn",
  type: 6,
  rank: 2,
  icon: "WolfHead",
  value: 15,
};
items.potion = {
  id: "potion",
  name: "Heiltrank",
  type: 7,
  rank: 0,
  icon: "HealthPotion",
  price: 5,
  value: 2,
};
export function initGear(s) {
  if (!s.gear) {
    s.gear = [s.sword ? 1 : 0, 0, 0, 0, 0, 0];
    s.bag = s.story ? {} : { g41: 1 };
    if (s.stage > 0 && !s.sword) s.bag.g01 = 1;
    delete s.sword;
  }
}
export const weapon = (s) => Math.floor(s.spec / 2);
const basics = ["Leere Hände","Leere Hände","Leere Hände",null,"Ohne Umhang","Stoffwickel"].map((name,t)=>({
  ...items["g"+t+"0"],name,icon:t<3?"HandBandage":t===4?"Cloak":"LeatherBoot",
}));
export function armed(s){return !s.story||!!s.story.choices.H06}
export function worn(s,t){
  if(s.story&&!s.gear[t]){
    if(t===3)return items[s.story.coat]||items.leinen;
    if(t>3||!armed(s))return basics[t];
  }
  return items["g"+t+s.gear[t]];
}
export function appearance(s) {
  const stage=s.story ? (worn(s,3).look??(s.story.done.H15?4:3)) : 4;
  return {seed:s.seed||0,stage,armed:armed(s),insignia:!!s.story?.pin,carry:!!s.story?.carry};
}
export const wearing = (s) => [weapon(s), 3, 4, 5].map((t) => worn(s, t));
export function amount(s, id) {
  return id === "potion" ? s.potions : s.bag[id] || 0;
}
export function addItem(s, id, n = 1) {
  if (id === "potion") s.potions += n;
  else if (amount(s, id) + n > 0) s.bag[id] = amount(s, id) + n;
  else delete s.bag[id];
}
export function equip(s, id) {
  const it = items[s.story && id==="g30" ? "leinen" : id];
  if (!it || it.type >= 6 || (it.type < 3 && it.type !== weapon(s)))
    return false;
  if(s.story){
    if(it.type<3&&!armed(s))return false;
    if(it.type===3) {
      const old=worn(s,3);
      if(old.id===it.id || (it.id!=="leinen"&&!amount(s,it.id)))return false;
      if(old.id!=="leinen")addItem(s,old.id);
      if(it.id!=="leinen")addItem(s,it.id,-1);
      s.gear[3]=it.look==null?it.rank:0;
      s.story.coat=it.look==null?"leinen":it.id;
      return true;
    }
  }else if(it.look!=null)return false;
  let old = worn(s, it.type);
  if (it === old || (it.rank && !amount(s, id))) return false;
  if (old.rank) addItem(s, old.id);
  if (it.rank) addItem(s, id, -1);
  s.gear[it.type] = it.rank;
  return true;
}
export function stock(shop,s) {
  return Object.values(items)
    .filter(it=>it.look==null&&(!s?.story||it.id==="potion"||
       (s.story.done.H06&&it.rank<=(s.story.done.H12?3:s.story.done.H09?2:1)
        &&(it.type!==3||s.story.done.H15))))
    .filter(
      (it) =>
        it.id === "potion" ||
        (it.rank > 0 &&
          it.rank < 4 &&
          (shop === 0 ? it.type < 4 : it.type === 4 || it.type === 5)),
    )
    .sort((a, b) => a.rank - b.rank);
}
export function trade(s, shop, id, buy) {
  const it = items[id];
  if (!it || ![0, 1].includes(shop)) return false;
  if (buy) {
    if (!stock(shop,s).includes(it) || s.coins < it.price) return false;
    s.coins -= it.price;
    addItem(s, id);
  } else {
    if (!it.value || !amount(s, id)) return false;
    addItem(s, id, -1);
    s.coins += salePrice(s,it);
  }
  return true;
}
export const salePrice=(s,it)=>s.story&&it.id==="potion"?1:it.value;
items.feder={id:"feder",name:"Rostrote Schwungfeder",type:6,rank:1,icon:"BowArrow",value:4,
  info:"Falk fertigt aus drei Federn und einem Wolfsfell einen Moosumhang."};
