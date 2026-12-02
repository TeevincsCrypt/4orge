// Renders media/thread/review.html: out/review-post.png (1600x900) and out/review-header.png (1500x500), both at 2x.
const path = require("node:path");
const fs = require("node:fs");
const { chromium } = require("playwright");
(async () => {
  const out = path.join(__dirname, "out");
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1700, height: 1500 }, deviceScaleFactor: 2 });
  await p.goto("file://" + path.join(__dirname, "review.html"), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  for (const [id, name] of [["post", "review-post"], ["header", "review-header"]]) {
    await (await p.$("#" + id)).screenshot({ path: path.join(out, `${name}.png`) });
    console.log(path.join(out, `${name}.png`));
  }
  await b.close();
})();
