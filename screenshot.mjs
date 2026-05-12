import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import puppeteer from "puppeteer";

const url = process.argv[2];
const label = process.argv[3];

if (!url) {
  // eslint-disable-next-line no-console
  console.error("Usage: node screenshot.mjs <url> [label]");
  process.exit(1);
}

const outputDir = join(process.cwd(), "temporary screenshots");
await mkdir(outputDir, { recursive: true });

const files = await readdir(outputDir);
const nums = files
  .map((f) => {
    const match = /^screenshot-(\d+)/.exec(f);
    return match ? Number(match[1]) : 0;
  })
  .filter(Boolean);
const nextNum = nums.length ? Math.max(...nums) + 1 : 1;
const suffix = label ? `-${label}` : "";
const outputPath = join(outputDir, `screenshot-${nextNum}${suffix}.png`);

const browser = await puppeteer.launch({
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 2600 } });
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
await new Promise((resolve) => setTimeout(resolve, 1500));
await page.screenshot({ path: outputPath, fullPage: true });
await browser.close();

// eslint-disable-next-line no-console
console.log(outputPath);
