import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  const text = await page.evaluate(() => {
    const el = document.querySelector('div#root:nth-of-type(1) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(1)');
    if (el) return { text: el.innerText, innerHTML: el.innerHTML, parent: el.parentElement.innerHTML };
    return null;
  });
  console.log("RESULT:", JSON.stringify(text, null, 2));
  await browser.close();
})();
