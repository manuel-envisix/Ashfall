const fs = require("fs"),
  icons = require("react-icons/gi");
const art = {};
for (let k of "VisoredHelm Broadsword SaberSlash ShieldBash Fireball WingedShield BootKick HealthPotion WolfHowl ShoulderBag ScrollUnfurled SpellBook TreasureMap Cog CrossedSwords WolfHead KnightBanner FrozenArrow BowArrow Healing DungeonGate MagicSwirl WizardStaff SplitArrows RuneSword ChestArmor Cloak LeatherBoot TwoCoins ForestCamp HandBandage Compass OldLantern MeepleGroup FurShirt Anvil SewingNeedle".split(
  " ",
)) {
  art[k] = icons["Gi" + k]({}).props.attr; // extract raw path
  let s = icons["Gi" + k].toString();
  art[k] = [...s.matchAll(/"d":"([^"]+)"/g)].map((m) => m[1]).join(" ");
  if (!art[k]) throw Error(k);
}
fs.writeFileSync("icons.json", JSON.stringify(art));
fs.copyFileSync(
  "node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff2",
  "public/cinzel.woff2",
);
require("esbuild").buildSync({
  entryPoints: ["game.js"],
  bundle: true,
  minify: true,
  outfile: "public/game.js",
});
