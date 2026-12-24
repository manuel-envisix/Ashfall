const { chromium } = require("playwright"),
  fs = require("fs"),
  esbuild = require("esbuild");
(async () => {
  let browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    let p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    p.on("pageerror", console.log);
    p.on("console",m=>{if(m.type()==="error")console.log(m.text().slice(-900))})
    let source =
      fs
        .readFileSync("game.js", "utf8")
        .replace(
          "draw(now)",
          "if(window.assetsReady&&!window.drawn){draw(now);window.drawn=true}",
        ) +
      ";window.sim={state,advance,place,self,dropLoot,status,merchants,warden}";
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
    await p.goto("http://127.0.0.1:3000");await p.click("#guest");await p.click("#roster button");
    await p.waitForFunction(() => window.drawn);
    for (let [k, path] of [
      ["", "pass.jpg"],
      ["c", "character.jpg"],
      ["m", "talents.jpg"],
    ]) {
      if (k) await p.keyboard.press(k);
      await p.screenshot({ path, timeout: 60000 });
    }
    await p.keyboard.press("Escape");
    await p.evaluate(() => {
      sim.advance(12);
      if (sim.state.kills) throw Error("Early credit");
      sim.place(sim.self, -2, -1);
    });
    await p.keyboard.press("f");
    await p.screenshot({ path: "dialog.jpg" });
    await p.getByText("Annehmen · Wölfe vor dem Tor").click();
    await p.evaluate(() => {
      if (sim.status(12) !== "active") throw Error("acceptance");
      for (let i = 0; i < 3; i++) sim.advance(12);
      if (sim.status(12) !== "ready" || sim.state.stage !== 0)
        throw Error("early reward");
    });
    await p.keyboard.press("f");
    await p.getByText("Abgeben · Wölfe vor dem Tor").click();
    for (let width of [1024, 800, 640]) {
      await p.setViewportSize({ width, height: 600 });
      for (let k of ["c", "m", "l", "Escape"]) {
        await p.keyboard.press(k);
        await p.evaluate(() => {
          let a = document.querySelector("#panel");
          if (!a.hidden && a.scrollWidth > a.clientWidth + 3)
            throw Error("overflow " + a.className);
        });
      }
    }
    await p.keyboard.press("Escape");
    await p.getByText(/Grafik ·/).click();
    console.log(
      "Quest gating, turn-in, panel widths and graphics switch passed",
    );
  } finally {
    await browser.close();
  }
})();
