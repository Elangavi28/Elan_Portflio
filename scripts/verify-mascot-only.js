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
  await new Promise(r => setTimeout(r, 1600));

  // 1. Screenshot the corner
  await page.screenshot({
    path: path.join(artifactDir, 'mascot-only-corner.png'),
    clip: {
      x: 880,
      y: 660,
      width: 380,
      height: 220
    }
  });
  console.log('Saved mascot-only-corner.png');

  // 2. Click the robot mascot to verify it opens the chat window
  const mascot = await page.$('[aria-label="Ask Elangavi\'s AI Assistant"]');
  if (mascot) {
    await mascot.click();
    await new Promise(r => setTimeout(r, 700));
    await page.screenshot({ path: path.join(artifactDir, 'mascot-only-chat-opened.png') });
    console.log('Saved mascot-only-chat-opened.png');
  }

  await browser.close();
}

main().catch(console.error);
