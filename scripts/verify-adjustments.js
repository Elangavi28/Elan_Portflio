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

  // 1. Scroll to projects section and capture swapped order
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(artifactDir, 'swapped-projects.png') });
  console.log('Saved swapped-projects.png');

  // 2. Capture bottom-right mascot + transparent button
  await page.screenshot({
    path: path.join(artifactDir, 'transparent-btn-zoom.png'),
    clip: {
      x: 880,
      y: 650,
      width: 380,
      height: 240
    }
  });
  console.log('Saved transparent-btn-zoom.png');

  await browser.close();
  console.log('Verification completed successfully.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
