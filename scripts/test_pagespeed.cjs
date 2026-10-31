const https = require('https');

async function testPageSpeed(strategy = 'desktop') {
  const url = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://simharefinery.com&category=PERFORMANCE&category=ACCESSIBILITY&category=BEST_PRACTICES&category=SEO&strategy=${strategy}`;
  console.log(`\n======================================================`);
  console.log(`Fetching PageSpeed Insights for [${strategy.toUpperCase()}]...`);
  console.log(`======================================================`);

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.error) {
            console.error('API Error:', json.error.message);
            return resolve(null);
          }
          const cats = json.lighthouseResult.categories;
          console.log(`\n📊 SCORES [${strategy.toUpperCase()}]:`);
          for (const key of Object.keys(cats)) {
            const cat = cats[key];
            console.log(`  ${cat.title.padEnd(20)}: ${Math.round(cat.score * 100)} / 100`);
          }

          const audits = json.lighthouseResult.audits;
          console.log(`\n⚡ CORE VITALS [${strategy.toUpperCase()}]:`);
          console.log(`  FCP (First Contentful Paint)   : ${audits['first-contentful-paint']?.displayValue} (score: ${audits['first-contentful-paint']?.score})`);
          console.log(`  LCP (Largest Contentful Paint) : ${audits['largest-contentful-paint']?.displayValue} (score: ${audits['largest-contentful-paint']?.score})`);
          console.log(`  TBT (Total Blocking Time)      : ${audits['total-blocking-time']?.displayValue} (score: ${audits['total-blocking-time']?.score})`);
          console.log(`  CLS (Cumulative Layout Shift)  : ${audits['cumulative-layout-shift']?.displayValue} (score: ${audits['cumulative-layout-shift']?.score})`);
          console.log(`  Speed Index                    : ${audits['speed-index']?.displayValue} (score: ${audits['speed-index']?.score})`);
          console.log(`  Server Response Time (TTFB)    : ${audits['server-response-time']?.displayValue} (score: ${audits['server-response-time']?.score})`);

          console.log(`\n🔍 AUDITS WITH WARNINGS / DEFICITS [${strategy.toUpperCase()}]:`);
          for (const id of Object.keys(audits)) {
            const a = audits[id];
            if (a.score !== null && a.score < 0.95) {
              const display = a.displayValue ? ` - ${a.displayValue}` : '';
              console.log(`  • [${Math.round((a.score || 0) * 100)}%] ${a.title}${display}`);
              if (a.details?.items && a.details.items.length > 0) {
                const sample = a.details.items.slice(0, 3).map(item => item.url || item.node?.snippet || item.node?.selector || item.label || JSON.stringify(item)).join(' | ');
                if (sample) console.log(`      Details: ${sample.substring(0, 150)}`);
              }
            }
          }
          resolve(json);
        } catch (err) {
          console.error('Error parsing response:', err.message);
          resolve(null);
        }
      });
    }).on('error', (err) => {
      console.error('Network request failed:', err.message);
      resolve(null);
    });
  });
}

async function run() {
  await testPageSpeed('desktop');
  await testPageSpeed('mobile');
}

run();
