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
  await p.waitForTimeout(1700);
  await p.screenshot({ path: "test.jpg", timeout: 85000 });
  await b.close();
})();
