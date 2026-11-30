const puppeteer = require('puppeteer-core');
const path = require('path');

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            margin: 0;
            padding: 80px;
            width: 1200px;
            height: 630px;
            box-sizing: border-box;
            background-color: #080c15;
            color: #f8fafc;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: center;
            position: relative;
            overflow: hidden;
          }
          .glow-1 {
            position: absolute;
            top: -100px;
            right: -100px;
            width: 500px;
            height: 500px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%);
          }
          .glow-2 {
            position: absolute;
            bottom: -100px;
            left: -100px;
            width: 400px;
            height: 400px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%);
          }
          .badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 8px 18px;
            border-radius: 9999px;
            background: rgba(139, 92, 246, 0.15);
            border: 1px solid rgba(139, 92, 246, 0.3);
            color: #a78bfa;
            font-family: monospace;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 28px;
            width: fit-content;
          }
          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #06b6d4;
          }
          h1 {
            font-size: 64px;
            font-weight: 900;
            margin: 0 0 16px 0;
            letter-spacing: -1.5px;
          }
          .role {
            font-family: monospace;
            font-size: 26px;
            color: #06b6d4;
            margin: 0 0 20px 0;
          }
          p {
            font-size: 24px;
            color: #94a3b8;
            max-width: 900px;
            line-height: 1.4;
            margin: 0 0 36px 0;
          }
          .tags {
            display: flex;
            gap: 12px;
            font-family: monospace;
            font-size: 16px;
            color: #cbd5e1;
          }
          .tag {
            padding: 6px 14px;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
        </style>
      </head>
      <body>
        <div class="glow-1"></div>
        <div class="glow-2"></div>
        <div class="badge">
          <div class="dot"></div>
          AI Developer · LLMs, RAG & Agents
        </div>
        <h1>Elangavi Sendurpandi</h1>
        <div class="role">AI Developer — LLMs, RAG & Multi-Agent Systems</div>
        <p>"I build AI systems that are grounded, auditable and production-ready."</p>
        <div class="tags">
          <div class="tag">LangGraph RAG</div>
          <div class="tag">CrewAI & FastMCP</div>
          <div class="tag">FastAPI & PostgreSQL</div>
          <div class="tag">Chennai · Remote</div>
        </div>
      </body>
    </html>
  `;

  await page.setContent(html, { waitUntil: 'networkidle0' });
  const outPath = path.join(__dirname, '..', 'public', 'images', 'og-image.png');
  await page.screenshot({ path: outPath });
  console.log('Saved og-image.png');

  await browser.close();
}

main().catch(console.error);
