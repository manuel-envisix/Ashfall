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
    p.setDefaultTimeout(75000);
    // Avoid rendering intermediate frames on CPU-only CI runners.
    if (process.env.SINGLE_FRAME) {
      const source = require("fs")
        .readFileSync("game.js", "utf8")
        .replace(
          "draw(now)",
          "if(window.capture){draw(now);window.capture=false}",
        );
      const body = require("esbuild").buildSync({
        stdin: { contents: source, resolveDir: process.cwd() },
        bundle: true,
        write: false,
      }).outputFiles[0].text;
      await p.route("**/game.js", (route) =>
        route.fulfill({ body, contentType: "text/javascript" }),
      );
    }
    // The pre-campaign journal remains playable in existing saves.
    await p.addInitScript(()=>{localStorage.ashfall??=JSON.stringify({name:"Aldric",stage:0})});
    await p.goto("http://127.0.0.1:3000");await p.click("#guest");await p.click("#roster button");
    await p.waitForFunction(() => window.assetsReady);
    assert.equal(await p.locator("#actions button").count(), 12);
    await p.locator('[data-slot="0"]').dragTo(p.locator('[data-slot="1"]'));
    assert.equal(
      await p.evaluate(() => JSON.parse(localStorage.ashfall).hotbar[0]),
      1,
    );
    await p.keyboard.press("0");
    await p.locator("#casting").waitFor({ state: "visible" });
    await p.keyboard.down("w");
    await p.locator("#casting").waitFor({ state: "hidden" });
    await p.keyboard.up("w");
    await p.keyboard.press("Tab");
    await p.locator("#victim").waitFor({ state: "visible" });
    await p.keyboard.press("=");
    if (process.env.SINGLE_FRAME) {
      await p.evaluate(() => (window.capture = true));
      await p.waitForFunction(() => !window.capture);
    }
    await p.screenshot({ path: "target.jpg" });
    assert.deepEqual(errors, []);
    console.log(
      "Action bar reorder, movement interruption, lantern and target frame passed",
    );
  } finally {
    await browser.close();
  }
})();
