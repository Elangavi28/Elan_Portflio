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

  // Simulate visiting the site where previous sessionStorage might have dismissed it
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    sessionStorage.setItem("portfolio_mascot_bubble_dismissed", "true");
  });

  // Reload page to verify that even if dismissed earlier, it cleans up and shows immediately
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(artifactDir, 'mascot-popup-instant.png'),
    clip: { x: 1050, y: 720, width: 380, height: 170 },
  });
  console.log("Saved mascot-popup-instant.png");

  await browser.close();
}

main().catch(console.error);
