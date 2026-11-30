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

  // 1. Capture Hero + Navbar (verifying no "Ask My AI" button in navbar or hero)
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'final-hero-navbar.png') });
  console.log('Saved final-hero-navbar.png');

  // 2. Scroll to Projects section and capture
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'final-projects.png') });
  console.log('Saved final-projects.png');

  // 3. Open chat widget by clicking the bottom-right floating trigger button
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const floatingBtn = btns.find(b => b.getAttribute('aria-label') === 'Open Ask My AI chat');
    if (floatingBtn) floatingBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'final-chat-open.png') });
  console.log('Saved final-chat-open.png');

  // 4. Scroll to footer and capture
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(artifactDir, 'final-footer.png') });
  console.log('Saved final-footer.png');

  await browser.close();
  console.log('All screenshots captured successfully.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
