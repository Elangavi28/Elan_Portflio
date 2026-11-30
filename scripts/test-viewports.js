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

  // Desktop
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 15000 });
  await page.screenshot({ path: path.join(artifactDir, 'phase6-responsive-desktop.png') });
  console.log('Saved phase6-responsive-desktop.png');

  // Tablet
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 15000 });
  await page.screenshot({ path: path.join(artifactDir, 'phase6-responsive-tablet.png') });
  console.log('Saved phase6-responsive-tablet.png');

  // Mobile
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 15000 });
  await page.screenshot({ path: path.join(artifactDir, 'phase6-responsive-mobile.png') });
  console.log('Saved phase6-responsive-mobile.png');

  await browser.close();
}

main().catch(console.error);
