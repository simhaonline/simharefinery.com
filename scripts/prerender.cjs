const fs = require('fs');
const path = require('path');
const React = require('react');
const ReactDOMServer = require('react-dom/server');

async function prerender() {
  const win = {
    location: {
      origin: 'https://simharefinery.com',
      href: 'https://simharefinery.com/',
      protocol: 'https:',
      host: 'simharefinery.com',
      hostname: 'simharefinery.com',
      port: '',
      pathname: '/',
      search: '',
      hash: '',
      assign: () => {},
      replace: () => {},
      reload: () => {}
    },
    history: { state: null, pushState: () => {}, replaceState: () => {} },
    addEventListener: () => {},
    removeEventListener: () => {},
    scrollTo: () => {},
    matchMedia: () => ({ matches: false, addListener: () => {}, removeListener: () => {} }),
    navigator: { userAgent: 'Node' }
  };
  const doc = { querySelector: () => null, createElement: () => ({}), defaultView: win };
  win.document = doc;
  global.window = win;
  global.document = doc;
  global.navigator = win.navigator;

  const ssrAppPath = path.resolve(__dirname, '..', 'dist-ssr', 'App.js');
  if (!fs.existsSync(ssrAppPath)) {
    console.error('SSR bundle not found at', ssrAppPath);
    process.exit(1);
  }

  const AppMod = await import('file://' + ssrAppPath.replace(/\\/g, '/'));
  const App = AppMod.default;

  const appHtml = ReactDOMServer.renderToString(React.createElement(App));
  console.log('[Prerender] Generated static HTML shell of length:', appHtml.length);

  const indexHtmlPath = path.resolve(__dirname, '..', 'dist', 'index.html');
  let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  // Inject into <div id="root"></div>
  const target = '<div id="root"></div>';
  if (indexHtml.includes(target)) {
    indexHtml = indexHtml.replace(target, `<div id="root">${appHtml}</div>`);
    console.log('[Prerender] Successfully injected pre-rendered shell into dist/index.html');
  } else {
    console.warn('[Prerender] Target <div id="root"></div> not found in dist/index.html');
  }

  // Inline CSS to eliminate render-blocking stylesheet network roundtrip
  const cssMatch = indexHtml.match(/<link\s+rel="stylesheet"\s+crossorigin\s+href="\/assets\/(index-[^"]+\.css)">/i);
  if (cssMatch) {
    const cssFileName = cssMatch[1];
    const cssPath = path.resolve(__dirname, '..', 'dist', 'assets', cssFileName);
    if (fs.existsSync(cssPath)) {
      const cssContent = fs.readFileSync(cssPath, 'utf8');
      indexHtml = indexHtml.replace(cssMatch[0], '');
      const vpTarget = '<meta name="viewport" content="width=device-width, initial-scale=1.0" />';
      if (indexHtml.includes(vpTarget)) {
        indexHtml = indexHtml.replace(vpTarget, `${vpTarget}\n    <style id="simha-core-styles">${cssContent}</style>`);
      } else {
        indexHtml = indexHtml.replace('<head>', `<head>\n    <style id="simha-core-styles">${cssContent}</style>`);
      }
      console.log(`[Prerender] Successfully inlined ${cssFileName} (${cssContent.length} bytes) at top of <head>`);
    }
  }

  // Move script tags to bottom of <body> and strip modulepreload to eliminate network contention
  const scriptMatches = indexHtml.match(/(<script\s+type="module"[^>]*><\/script>|<link\s+rel="modulepreload"[^>]*>)/gi);
  if (scriptMatches) {
    for (const tag of scriptMatches) {
      indexHtml = indexHtml.replace(tag, '');
    }
    const executableScripts = scriptMatches.filter(tag => tag.startsWith('<script'));
    const scriptsBlock = executableScripts.join('\n    ');
    indexHtml = indexHtml.replace('</body>', `    ${scriptsBlock}\n  </body>`);
    console.log(`[Prerender] Moved ${executableScripts.length} hydration scripts to end of <body> (stripped ${scriptMatches.length - executableScripts.length} modulepreloads)`);
  }

  fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

  // Remove dist-ssr
  const distSsrDir = path.resolve(__dirname, '..', 'dist-ssr');
  if (fs.existsSync(distSsrDir)) {
    fs.rmSync(distSsrDir, { recursive: true, force: true });
    console.log('[Prerender] Cleaned up dist-ssr temporary build directory');
  }
}

prerender().catch(err => {
  console.error('[Prerender] Error:', err);
  process.exit(1);
});
