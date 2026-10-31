const https = require('https');
const fs = require('fs');
const path = require('path');

const fontsToDownload = [
  {
    name: 'plus-jakarta-sans-latin.woff2',
    url: 'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2'
  },
  {
    name: 'cormorant-garamond-latin.woff2',
    url: 'https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2'
  },
  {
    name: 'ibm-plex-mono-latin.woff2',
    url: 'https://fonts.gstatic.com/s/ibmplexmono/v20/-F6qfjptAgt5VM-kVkqdyU8n3vAOwlBFgg.woff2'
  }
];

const destDir = path.resolve(__dirname, '..', 'public', 'assets', 'fonts');

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(dest));
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function run() {
  for (const f of fontsToDownload) {
    const target = path.join(destDir, f.name);
    console.log(`Downloading ${f.name}...`);
    await download(f.url, target);
    const sz = fs.statSync(target).size;
    console.log(`Saved ${f.name} (${sz} bytes)`);
  }
}

run().catch(console.error);
