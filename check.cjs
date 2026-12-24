const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("fs"),
  esbuild = require("esbuild");
(async () => {
  let browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const bundle = esbuild.buildSync({
      stdin: {
        contents:
          fs.readFileSync("game.js", "utf8").replace("draw(now)", "") +
          ";window.sim={state,get self(){return self},drops,place,enemies,others,select,cast,get ready(){return myId}}",
        resolveDir: process.cwd(),
      },
      bundle: true,
      write: false,
    }).outputFiles[0].text;
    let page = await browser.newPage(),
      errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.route("**/game.js", (r) =>
      r.fulfill({ body: bundle, contentType: "text/javascript" }),
    );
    // The pre-campaign journal remains playable in existing saves.
    await page.addInitScript(()=>{localStorage.ashfall??=JSON.stringify({name:"Aldric",stage:0})});
    await page.goto("http://127.0.0.1:3000");await page.click("#guest");await page.click("#roster button");
    await page.waitForFunction(
      () => window.sim?.ready && sim.enemies[0].visible,
    );
    const press = (k) => page.keyboard.press(k);
    for (let k of ["c", "b", "p", "l", "m", "F1", "Escape", "Escape"])
      await press(k);
    await press("Escape");
    await press("Tab");
    assert.match(await page.locator("#target").innerText(), /Waldwolf/);
    await press("4");
    assert.match(await page.locator("#notice").innerText(), /Lerne/);
    const visit = async () => {
      await page.evaluate(() => sim.place(sim.self, -2, -1));
      await press("f");
    };
    await visit();
    await page.getByText("Annehmen · Wölfe vor dem Tor").click();
    await press("Enter");
    await page.keyboard.type("Testing");
    await press("Enter");
    await page.waitForFunction(() =>
      document.querySelector("#lines").innerText.includes("Testing"),
    );
    for (let i of [0, 1, 2, 6]) {
      await page.evaluate((i) => {
        let e = sim.enemies[i];
        sim.place(sim.self, e.position.x, e.position.z + 1);
        sim.select(e);
      }, i);
      await page.waitForTimeout(1100);
      console.log(
        "attacking",
        i,
        await page.evaluate(
          (i) => [
            sim.enemies[i].hp,
            sim.self.position.toArray(),
            document.activeElement.tagName,
          ],
          i,
        ),
      );
      await press("1");
      await page.waitForTimeout(1500);
      console.log(
        await page.evaluate(
          (i) => [
            sim.enemies[i].hp,
            document.querySelector("#notice").textContent,
            document.querySelector("#target").innerText,
          ],
          i,
        ),
      );
      await page.waitForFunction((i) => !sim.enemies[i].visible, i, {
        timeout: 16000,
      });
      assert.equal(await page.evaluate(() => sim.drops.length), 1);
      await press("f");
      await page.getByText("Alles nehmen").click({ timeout: 4000 });
      assert.equal(await page.evaluate(() => sim.drops.length), 0);
      if (i === 2 || i === 6) {
        await visit();
        await page
          .getByText(
            i === 2
              ? "Abgeben · Wölfe vor dem Tor"
              : "Abgeben · Der schwarze Fang",
          )
          .click();
        if (i === 2) {
          await visit();
          await page.getByText("Annehmen · Der schwarze Fang").click();
        }
      }
    }
    assert.equal(await page.evaluate(() => sim.state.stage), 2);
    await press("m");
    await page.getByText("Schildprovokation", { exact: true }).click();
    await page.getByText("Stärke", { exact: true }).click();
    assert.equal(
      await page.evaluate(
        () => JSON.parse(localStorage.ashfall).builds[0].power,
      ),
      1,
    );
    assert.deepEqual(errors, []);
    console.log("Quest chain and skill progression passed");
  } finally {
    await browser.close();
  }
})();
