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
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));

  // 1. Screenshot the corner
  await page.screenshot({
    path: path.join(artifactDir, 'mascot-right-popup.png'),
    clip: {
      x: 880,
      y: 720,
      width: 380,
      height: 160
    }
  });
  console.log('Saved mascot-right-popup.png');

  // 2. Full desktop capture
  await page.screenshot({ path: path.join(artifactDir, 'mascot-right-popup-full.png') });
  console.log('Saved mascot-right-popup-full.png');

  await browser.close();
}

main().catch(console.error);
