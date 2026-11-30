const puppeteer = require('puppeteer-core');
const path = require('path');

async function capture() {
  const artifactDir = 'C:\\Users\\kavi3\\.gemini\\antigravity\\brain\\0b786c80-9dea-42fe-9d10-3deb0520ab51';

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 950 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 20000 });

  // 1. General polished view
  await page.screenshot({ path: path.join(artifactDir, 'phase5-preview.png'), fullPage: false });
  console.log('Saved phase5-preview.png');

  // 2. Keyboard accessibility focus check
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(artifactDir, 'phase5-accessibility.png'), fullPage: false });
  console.log('Saved phase5-accessibility.png');

  await browser.close();
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});
