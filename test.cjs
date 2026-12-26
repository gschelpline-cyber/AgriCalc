const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1240, height: 890 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.context().setOffline(true);
    await page.goto(
      require("node:url").pathToFileURL(__dirname + "/index.html").href,
    );
    if (process.env.SNAP) await page.screenshot({ path: "../preview.png" });
    const input = page.locator("input"),
      select = page.locator("select"),
      tabs = page.locator("nav button");
    const check = async (s) =>
      assert.equal(await page.locator("#answer").textContent(), s);
    await check("260.87 kg");
    assert.equal(await page.locator(".stat b").last().textContent(), "6 bags");
    await input.nth(1).fill("23");
    assert.equal(await page.locator(".stat b").last().textContent(), "2 bags");
    await input.last().fill("101");
    assert.equal(await page.locator("#answer").count(), 0);
    await page.click("#reset");
    await check("260.87 kg");
    await tabs.nth(1).click();
    await check("116.96 kg");
    await input.first().fill("0");
    assert.ok(await page.isVisible("#warn"));
    await page.click("#reset");
    await tabs.nth(2).click();
    await check("2.4711 ac");
    await select.first().selectOption("1");
    await select.last().selectOption("2");
    await check("4,046.86 m²");
    await tabs.nth(3).click();
    await check("1,33,333 plants");
    await tabs.nth(4).click();
    await check("3 t/ha");
    await input.last().fill("6");
    await select.last().selectOption("1");
    await check("3 t/ha");
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (let i = 0; i < 5; i++) {
        await tabs.nth(i).click();
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "overflow " + width + " " + i,
        );
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      "All five calculators passed offline. No page errors or horizontal overflow.",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
