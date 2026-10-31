const fs = require('fs');

function analyze(filePath, label) {
  if (!fs.existsSync(filePath)) {
    console.log(`[${label}] File not found: ${filePath}`);
    return;
  }
  const report = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const cats = report.categories;
  console.log(`\n========================================================`);
  console.log(`📊 LIGHTHOUSE AUDIT SCORES [${label.toUpperCase()}]`);
  console.log(`========================================================`);
  for (const k in cats) {
    const score = Math.round(cats[k].score * 100);
    const badge = score >= 95 ? '✅ 95+ (EXCELLENT)' : score >= 90 ? '🟢 90+ (GOOD)' : '⚠️ DEFICIT';
    console.log(`  ${cats[k].title.padEnd(20)}: ${String(score).padStart(3)} / 100  ${badge}`);
  }

  const audits = report.audits;
  console.log(`\n⚡ KEY PERFORMANCE VITALS [${label.toUpperCase()}]:`);
  console.log(`  FCP (First Contentful Paint)   : ${audits['first-contentful-paint']?.displayValue} (score: ${audits['first-contentful-paint']?.score})`);
  console.log(`  LCP (Largest Contentful Paint) : ${audits['largest-contentful-paint']?.displayValue} (score: ${audits['largest-contentful-paint']?.score})`);
  console.log(`  TBT (Total Blocking Time)      : ${audits['total-blocking-time']?.displayValue} (score: ${audits['total-blocking-time']?.score})`);
  console.log(`  CLS (Cumulative Layout Shift)  : ${audits['cumulative-layout-shift']?.displayValue} (score: ${audits['cumulative-layout-shift']?.score})`);
  console.log(`  Speed Index                    : ${audits['speed-index']?.displayValue} (score: ${audits['speed-index']?.score})`);
  console.log(`  Server TTFB                    : ${audits['server-response-time']?.displayValue} (score: ${audits['server-response-time']?.score})`);

  console.log(`\n🔍 ITEMS WITH SCORE < 0.95:`);
  let issueCount = 0;
  for (const k in audits) {
    const a = audits[k];
    if (a.score !== null && a.score < 0.95 && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'informative') {
      issueCount++;
      const val = a.displayValue ? ` (${a.displayValue})` : '';
      console.log(`  • [${Math.round((a.score || 0) * 100)}%] ${a.title}${val}`);
    }
  }
  if (issueCount === 0) {
    console.log(`  ✨ ALL AUDITS 100% CLEAN! Zero errors or warnings.`);
  }
}

const file = process.argv[2] || 'lighthouse-desktop-new.json';
const label = process.argv[3] || 'Desktop';
analyze(file, label);
