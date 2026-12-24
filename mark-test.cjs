const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  let browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(-240));
    });
    let src =
      require("fs")
        .readFileSync("game.js", "utf8")
        .replace(
          "draw(now)",
          "if(window.capture){draw(now);window.capture=false}",
        ) +
      ";window.sim={jobs,state,update,place,self,guides,merchants,status,nearGuide,view(x,z,a,h){place(self,x,z);yaw=heading=a;pitch=h;select(null)}}";
    let body = require("esbuild").buildSync({
      stdin: { contents: src, resolveDir: process.cwd() },
      bundle: true,
      write: false,
    }).outputFiles[0].text;
    await p.route("**/game.js", (r) =>
      r.fulfill({ body, contentType: "text/javascript" }),
    );
    // The pre-campaign journal remains playable in existing saves.
    await p.addInitScript(()=>{localStorage.ashfall??=JSON.stringify({name:"Aldric",stage:0})});
    await p.goto("http://127.0.0.1:3000");await p.click("#guest");await p.click("#roster button");
    await p.waitForFunction(() => window.assetsReady && window.sim);
    const press = (k) => p.keyboard.press(k),
      click = (t) =>
        p
          .locator("#panel button")
          .filter({ hasText: t })
          .first()
          .click({ timeout: 4000 });
    const snap = async (path) => {
      await p.evaluate(() => (window.capture = true));
      await p.waitForFunction(() => !window.capture);
      await p.screenshot({ path });
    };
    await press("F8");
    await p.evaluate(() => sim.view(-6.5, -21.2, 1.51, 0.115));
    await snap("see.jpg");
    await press("F8");
    await press("Shift+m");
    await p.locator("#big").click({ position: { x: 120, y: 226 } });
    await p.screenshot({ path: "karte.jpg" });
    await press("Escape");
    await p.evaluate(() => {
      sim.state.coins = 100;
      sim.update();
    });
    for (let n = 0; n < 4; n++) {
      const meet = async () => {
        await p.evaluate((n) => {
          let { x, z } = (n ? sim.guides[n - 1] : sim.merchants[0]).actor
            .position;
          sim.view(x, z, 0, 0.1);
        }, n);
        await press("f");
      };
      let title = await p.evaluate((n) => sim.jobs[n + 14][0], n);
      await meet();
      if (n === 1) await p.screenshot({ path: "jaeger.jpg" });
      await click("Annehmen · " + title);
      for (let [x, z] of await p.evaluate((n) => sim.jobs[n + 14][3], n)) {
        await p.evaluate(([x, z]) => sim.view(x, z, 0, 0.1), [x, z]);
        await press("f");
      }
      assert.equal(await p.evaluate((n) => sim.status(n + 14), n), "ready");
      await meet();
      await click("Abgeben · " + title);
      await click(
        [
          "Schmieden lernen",
          "Jagd lernen",
          "Alchemie lernen",
          "Der Wache geben",
        ][n],
      );
      if (n === 0) await click("Herstellen ·");
      if (n === 2) await click("Drei Heiltränke");
      await press("Escape");
    }
    let s = await p.evaluate(() => JSON.parse(localStorage.ashfall));
    assert.deepEqual(s.lessons, [true, true, true]);
    assert.equal(s.route, "watch");
    assert.equal(s.potions, 7);
    assert.equal(s.bag.g02, 1);
    assert.deepEqual(errors, []);
    console.log(
      "Alle vier Lehrproben, Karte, Herstellung, Wegentscheidung und Speicherung geprüft",
    );
  } finally {
    await browser.close();
  }
})();
