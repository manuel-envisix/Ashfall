const assert = require("node:assert/strict");
const source = require("esbuild").buildSync({
  entryPoints: ["items.js"],
  bundle: true,
  format: "cjs",
  write: false,
}).outputFiles[0].text;
const lib = {};
new Function("module", source)(lib);
const { items, initGear, equip, trade, amount, addItem } = lib.exports;
for (let spec = 0; spec < 6; spec++) {
  const s = { spec, coins: 0, potions: 0 };
  initGear(s);
  for (const it of Object.values(items)) {
    if (it.type >= 6 || !it.rank || it.look != null) continue;
    let t = it.type;
    if (!amount(s, it.id)) addItem(s, it.id);
    let valid = t >= 3 || t === Math.floor(spec / 2);
    assert.equal(equip(s, it.id), valid);
    if (valid) {
      assert.equal(s.gear[t], it.rank);
      assert(!trade(s, 0, it.id, false));
      assert(equip(s, "g" + t + 0));
    }
    assert.equal(amount(s, it.id), 1);
    assert(trade(s, 1, it.id, false));
    assert(!trade(s, 1, it.id, false));
    s.coins = it.price - 1;
    let vendor = t < 4 ? 0 : 1;
    assert(!trade(s, vendor, it.id, true));
    s.coins++;
    assert.equal(trade(s, vendor, it.id, true), it.rank < 4);
    if (it.rank < 4) assert.equal(s.coins, 0);
  }
}
console.log(
  "All gear tiers, class restrictions, equipped item protection, insufficient funds and merchant stock passed",
);
