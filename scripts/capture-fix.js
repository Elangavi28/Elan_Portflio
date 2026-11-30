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
  await page.setViewport({ width: 1280, height: 950 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 20000 });

  // 1. Scroll to Projects section and capture
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'fixed-projects-desktop.png') });
  console.log('Saved fixed-projects-desktop.png');

  // 2. Open chat from Navbar "Ask My AI" button and capture
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 400));
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const askBtn = btns.find(b => b.textContent && b.textContent.includes('Ask My AI'));
    if (askBtn) askBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'fixed-chat-widget.png') });
  console.log('Saved fixed-chat-widget.png');

  await browser.close();
}

main().catch(console.error);
