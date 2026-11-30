const puppeteer = require('puppeteer-core');

async function audit() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 950 });

  const start = Date.now();
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 20000 });
  const totalDuration = Date.now() - start;

  const performanceMetrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    const fcp = paint.find(p => p.name === 'first-contentful-paint');

    return {
      fcp: fcp ? Math.round(fcp.startTime) : 'N/A',
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
      loadEvent: Math.round(nav.loadEventEnd - nav.startTime),
      transferSize: nav.transferSize || 'N/A',
    };
  });

  console.log('--- PERFORMANCE AUDIT RESULTS ---');
  console.log(`First Contentful Paint (FCP): ${performanceMetrics.fcp}ms`);
  console.log(`DOM Content Loaded: ${performanceMetrics.domContentLoaded}ms`);
  console.log(`Total Load Completed: ${performanceMetrics.loadEvent}ms`);
  console.log(`Total Network Wait: ${totalDuration}ms`);
  console.log('---------------------------------');

  await browser.close();
}

audit().catch(console.error);
