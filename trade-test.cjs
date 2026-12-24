const { chromium } = require("playwright"),
  fs = require("fs"),
  esbuild = require("esbuild"),
  assert = require("node:assert/strict");
(async () => {
  let browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    let p = await browser.newPage({ viewport: { width: 1366, height: 768 } }),
      errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    const source =
      fs
        .readFileSync("game.js", "utf8")
        .replace(
          "draw(now)",
          "if(window.assetsReady&&window.capture){draw(now);window.capture=false}",
        ) +
      ";window.sim={state,move(i){place(self,i<0?0:merchants[i].actor.position.x*.66,i<0?5:4)},loot}";
    const bundle = esbuild.buildSync({
      stdin: { contents: source, resolveDir: process.cwd() },
      bundle: true,
      write: false,
    }).outputFiles[0].text;
    await p.route("**/game.js", (r) =>
      r.fulfill({ body: bundle, contentType: "text/javascript" }),
    );
    await p.addInitScript(() => {
      if (!localStorage.ashfall)
        localStorage.ashfall = JSON.stringify({
          name: "Aldric",
          coins: 138,
          sword: 1,
          stage: 1,
        });
    });
    await p.goto("http://127.0.0.1:3000");await p.click("#guest");await p.click("#roster button");
    const press = (k) => p.keyboard.press(k),
      get = () => p.evaluate(() => sim.state),
      act = (label) =>
        p
          .getByRole("button", { name: label, exact: true })
          .first()
          .click({ timeout: 4000 });
    async function capture(path) {
      await p.evaluate(() => (window.capture = true));
      await p.waitForFunction(() => !window.capture);
      await p.screenshot({ path, timeout: 85000 });
    }
    await p.waitForFunction(() => window.sim);
    assert.equal((await get()).gear[0], 1);
    await capture("market.jpg");
    await p.evaluate(() => {
      sim.move(0);
      sim.loot("pelt");
      sim.loot("g44");
      sim.loot("g32");
      sim.loot("g53");
    });
    await press("f");
    await act("Handeln");
    await act("Frostbiss");
    await capture("smith.jpg");
    await act("Kaufen · 45 Silber");
    await act("Aus Rucksack anlegen");
    assert.equal((await get()).gear[0], 2);
    assert.equal((await get()).coins, 93);
    await act("Verkaufen");
    await act("Wolfsfell");
    await act("Verkaufen · 2 Silber");
    assert.equal((await get()).coins, 95);
    await press("Escape");
    await p.evaluate(() => sim.move(1));
    await press("f");
    await act("Handeln");
    await act("Wanderstiefel");
    await act("Kaufen · 8 Silber");
    await press("Escape");
    await press("b");
    await act("Nachtbeinschienen");
    await act("Anlegen");
    await act("Glutkrone");
    await act("Anlegen");
    await act("Sturmpanzer");
    await p.evaluate(() => sim.move(-1));
    await capture("inventory.jpg");
    await act("Anlegen");
    await p.reload();await p.click("#guest");await p.click("#roster button");
    await p.waitForFunction(() => window.sim);
    assert.deepEqual((await get()).gear, [2, 0, 0, 2, 4, 3]);
    assert.equal((await get()).coins, 87);
    assert.equal((await get()).bag.g51, 1);
    await press("b");
    await act("Nachtbeinschienen");
    await act("Ablegen");
    assert.equal((await get()).gear[5], 0);
    assert.deepEqual(errors, []);
    console.log(
      "Save migration, both shops, sales, equipping, reloading and unequipping passed",
    );
  } finally {
    await browser.close();
  }
})();
