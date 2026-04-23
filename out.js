// test-browser.js
var import_playwright = require("playwright");
(async () => {
  const browser = await import_playwright.chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (exception) => {
    errors.push("PageError: " + exception.message);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push("ConsoleError: " + msg.text());
    }
  });
  try {
    await page.goto("http://localhost:3000/dashboard");
    await page.waitForTimeout(2e3);
    await page.evaluate(() => {
      document.querySelectorAll("button").forEach((b) => {
        if (b.innerText === "VN" || b.innerText === "EN") b.click();
      });
    });
    await page.waitForTimeout(1e3);
    await page.goto("http://localhost:3000/editor");
    await page.waitForTimeout(2e3);
    await page.evaluate(() => {
      document.querySelectorAll("button").forEach((b) => {
        if (b.innerText === "VN" || b.innerText === "EN") b.click();
      });
    });
    await page.waitForTimeout(1e3);
    const nodes = await page.$$(".react-flow__node");
    if (nodes.length > 0) {
      await nodes[0].click();
    }
    await page.waitForTimeout(1e3);
  } catch (err) {
    console.log("Script error:", err);
  }
  console.log("Errors captured:");
  console.log(errors.join("\n"));
  await browser.close();
})();
