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
      ";window.sim={state,nodes,merchants,move(o){place(self,o.position.x,o.position.z)},get zone(){return zone},get others(){return others}}";
    const bundle = esbuild.buildSync({
      stdin: { contents: source, resolveDir: process.cwd() },
      bundle: true,
      write: false,
    }).outputFiles[0].text;
    await p.route("**/game.js", (r) =>
      r.fulfill({ body: bundle, contentType: "text/javascript" }),
    );
    // The pre-campaign journal remains playable in existing saves.
    await p.addInitScript(()=>{localStorage.ashfall??=JSON.stringify({name:"Aldric",stage:0})});
    await p.goto("http://127.0.0.1:3000");
    const press = (k) => p.keyboard.press(k);
    await p.waitForFunction(() => window.sim);
    const visit = async () => {
      await p.evaluate(() => sim.move(sim.merchants[1].actor));
      await press("f");
    };
    assert.equal(await p.evaluate(() => sim.nodes[0].visible), false);
    await visit();
    await p.getByText("Annehmen · Bittere Medizin").click();
    for (let i = 0; i < 3; i++) {
      await p.evaluate((i) => sim.move(sim.nodes[i]), i);
      await press("f");
    }
    assert.equal(await p.evaluate(() => sim.state.xp), 0);
    await visit();
    await p.getByText("Abgeben · Bittere Medizin").click();
    assert.equal(await p.evaluate(() => sim.state.xp), 45);
    console.log("Gathering quest passed");
    await press("c");
    await p.getByText("Spielstände", { exact: true }).click();
    await p.getByText("2 · Charakter erstellen").click();
    await p.waitForSelector("#choices button");
    assert.equal(await p.evaluate(() => sim.state.xp), 0);
    for (let i of [1, 2, 3, 4, 0, 5]) {
      await p.locator("#choices button").nth(i).click();
      assert.equal(await p.evaluate(() => sim.state.spec), i);
      if (i !== 5) await press("h");
    }
    console.log("All six specializations and character slots passed");
    await press("j");
    await p.getByText("Mit Gefährten betreten").click();
    await p.waitForFunction(() => sim.zone && sim.others.size === 4);
    await press("2");
    await p.waitForTimeout(600);
    assert.equal(await p.locator("#party button").count(), 5);
    await p.evaluate(() => (window.capture = true));
    await p.waitForFunction(() => !window.capture);
    await p.screenshot({ path: "choir.jpg", timeout: 85000 });
    await press("j");
    await p.getByText("Zurück zum Rabenpass").click();
    await p.waitForFunction(() => !sim.zone);
    await press("h");
    await p.evaluate(() => (window.capture = true));
    await p.waitForFunction(() => !window.capture);
    await p.screenshot({ path: "classes.jpg", timeout: 85000 });
    assert.deepEqual(errors, []);
    console.log("Dungeon entry, party, exit and rendering passed");
  } finally {
    await browser.close();
  }
})();
