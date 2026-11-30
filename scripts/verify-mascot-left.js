const puppeteer = require('puppeteer-core');
const path = require('path');

async function main() {
  const artifactDir = 'C:\\Users\\kavi3\\.gemini\\antigravity\\brain\\0b786c80-9dea-42fe-9d10-3deb0520ab51';

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 800));

  // Capture bottom right corner with mascot and bubble on its left
  await page.screenshot({
    path: path.join(artifactDir, 'mascot-bubble-left-head.png'),
    clip: { x: 950, y: 720, width: 480, height: 170 },
  });
  console.log("Saved mascot-bubble-left-head.png");

  // Also capture full bottom viewport
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(artifactDir, 'mascot-bubble-left-full.png'),
  });
  console.log("Saved mascot-bubble-left-full.png");

  await browser.close();
}

main().catch(console.error);
