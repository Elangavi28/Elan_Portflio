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
  await new Promise(r => setTimeout(r, 1200));

  // 1. Screenshot the corner showing the robot and notification badge
  await page.screenshot({
    path: path.join(artifactDir, 'mascot-notification-badge.png'),
    clip: {
      x: 950,
      y: 650,
      width: 310,
      height: 230
    }
  });
  console.log('Saved mascot-notification-badge.png');

  // 2. Full desktop capture
  await page.screenshot({ path: path.join(artifactDir, 'mascot-notification-full.png') });
  console.log('Saved mascot-notification-full.png');

  await browser.close();
}

main().catch(console.error);
