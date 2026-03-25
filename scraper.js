/**
 * AI News Bot — Scraper
 * Использует Playwright для парсинга топ 5 новостей с Hacker News
 */

const { chromium } = require('playwright');

async function scrapeHackerNews() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log('Opening https://news.ycombinator.com ...');
    await page.goto('https://news.ycombinator.com', { waitUntil: 'domcontentloaded' });

    const articles = await page.evaluate(() => {
      const rows = document.querySelectorAll('tr.athing');
      const results = [];

      for (let i = 0; i < Math.min(5, rows.length); i++) {
        const titleEl = rows[i].querySelector('.titleline > a');
        if (titleEl) {
          results.push({
            title: titleEl.innerText.trim(),
            url: titleEl.href,
          });
        }
      }

      return results;
    });

    console.log('Top 5 Hacker News articles:');
    articles.forEach((a, i) => {
      console.log(`${i + 1}. ${a.title}`);
      console.log(`   ${a.url}`);
    });

    return articles;
  } finally {
    await browser.close();
  }
}

scrapeHackerNews()
  .then((articles) => {
    console.log('\nDone. Parsed articles:', JSON.stringify(articles, null, 2));
  })
  .catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
