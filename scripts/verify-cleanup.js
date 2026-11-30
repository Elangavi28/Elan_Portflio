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
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Capture Hero
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(artifactDir, 'hero-cleaned.png') });
  console.log('Saved hero-cleaned.png');

  // 2. Capture About and Skills headers
  await page.evaluate(() => {
    document.getElementById('about')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'about-header-cleaned.png') });
  console.log('Saved about-header-cleaned.png');

  await browser.close();
}

main().catch(console.error);
