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
  await page.goto('http://localhost:3000/projects/ai-shopping-concierge', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));

  // Scroll to Interactive Demo section
  await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h2'));
    const demoH2 = headings.find(h => h.textContent.includes('Interactive Demo'));
    if (demoH2) demoH2.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));

  await page.screenshot({ path: path.join(artifactDir, 'case-study-video-rendered.png') });
  console.log('Saved case-study-video-rendered.png');

  await browser.close();
}

main().catch(console.error);
