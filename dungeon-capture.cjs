const { chromium } = require("playwright");
(async () => {
  let b = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  let p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  p.on("pageerror", console.log);
  p.on("console", (m) => console.log(m.text().slice(0, 400)));
  await p.goto("http://localhost:3000");await p.click("#guest");await p.click("#roster button");
  await p.waitForSelector("#actions button");await p.keyboard.press("j");await p.getByText("Mit Gefährten betreten").click({timeout:60000});await p.waitForSelector("#party button",{timeout:60000});
  await p.screenshot({ path: "dungeon.jpg", timeout: 85000 });
  await b.close();
})();
