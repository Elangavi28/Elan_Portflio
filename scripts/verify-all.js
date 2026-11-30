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

  console.log("Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  // 1. Capture Navbar (Header brand without green dot, right side without resume button)
  await page.screenshot({
    path: path.join(artifactDir, 'navbar-cleaned.png'),
    clip: { x: 0, y: 0, width: 1440, height: 100 },
  });
  console.log("Saved navbar-cleaned.png");

  // 2. Scroll to Bottom and capture Quote area (verify no line above quotes)
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await new Promise(r => setTimeout(r, 800));

  await page.screenshot({
    path: path.join(artifactDir, 'quote-no-line-above.png'),
    clip: { x: 0, y: 400, width: 1440, height: 500 },
  });
  console.log("Saved quote-no-line-above.png");

  await browser.close();
  console.log("All verifications captured successfully!");
}

main().catch(console.error);
