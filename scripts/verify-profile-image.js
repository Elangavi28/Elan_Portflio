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

  // Capture Hero with profile image
  await page.screenshot({
    path: path.join(artifactDir, 'profile-hero-verified.png'),
    clip: { x: 0, y: 0, width: 1440, height: 860 },
  });
  console.log("Saved profile-hero-verified.png");

  await browser.close();
}

main().catch(console.error);
