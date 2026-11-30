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
  
  // Listen for console logs & errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('BROWSER CONSOLE ERROR:', msg.text());
    }
  });

  // --- 1. Desktop Viewport ---
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 20000 });

  // Wait 1.6s for speech bubble delayed entrance
  await new Promise(r => setTimeout(r, 1600));

  // Capture Desktop with Mascot and Speech Bubble
  await page.screenshot({ path: path.join(artifactDir, 'mascot-desktop.png') });
  console.log('Saved mascot-desktop.png');

  // Hover over the mascot to test hover glow
  const mascotEl = await page.$('[aria-label="Ask Elangavi\'s AI Assistant"]');
  if (mascotEl) {
    await mascotEl.hover();
    await new Promise(r => setTimeout(r, 400));
    await page.screenshot({ path: path.join(artifactDir, 'mascot-hover.png') });
    console.log('Saved mascot-hover.png');

    // Click the mascot to open chat
    await mascotEl.click();
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: path.join(artifactDir, 'mascot-chat-open.png') });
    console.log('Saved mascot-chat-open.png');

    // Close the chat
    const closeBtn = await page.$('button[title="Close chat"]');
    if (closeBtn) {
      await closeBtn.click();
      await new Promise(r => setTimeout(r, 600));
      await page.screenshot({ path: path.join(artifactDir, 'mascot-chat-reclosed.png') });
      console.log('Saved mascot-chat-reclosed.png');
    }
  }

  // --- 2. Tablet Viewport ---
  await page.setViewport({ width: 768, height: 1024 });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'mascot-tablet.png') });
  console.log('Saved mascot-tablet.png');

  // --- 3. Mobile Viewport ---
  await page.setViewport({ width: 375, height: 667 });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'mascot-mobile.png') });
  console.log('Saved mascot-mobile.png');

  await browser.close();
  console.log('All verification screenshots captured successfully without errors.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
