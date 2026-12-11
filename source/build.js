/* Yayın sürümü:  node build.js   (source/ klasöründen çalıştırılır)
   <div data-include="..."> bileşenlerini HTML'in içine gömer ve çıktıyı bir üst klasöre (repo köküne) yazar.
   GitHub Pages repo kökünü yayınladığı için çıktı doğrudan yayına hazırdır. */
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..');

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function resolveIncludes(html, root) {
  const re = /<div\s+data-include="([^"]+)"([^>]*)><\/div>/;
  let depth = 0;
  while (re.test(html) && depth++ < 200) {
    html = html.replace(re, (_, file, attrString) => {
      const values = { root };
      for (const [, key, val] of attrString.matchAll(/data-([\w-]+)="([^"]*)"/g)) values[camel(key)] = val;
      const part = fs.readFileSync(path.join(__dirname, file), 'utf8');
      return part.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (values[k] !== undefined ? values[k] : ''));
    });
  }
  return html;
}

// Yalnızca üretilen çıktıları temizle (source/ ve .git dokunulmaz)
['pages', 'assets', 'index.html'].forEach((p) => fs.rmSync(path.join(OUT, p), { recursive: true, force: true }));
fs.mkdirSync(path.join(OUT, 'pages'), { recursive: true });
['assets'].forEach((d) => fs.cpSync(path.join(__dirname, d), path.join(OUT, d), { recursive: true }));

const pages = ['index.html', ...fs.readdirSync(path.join(__dirname, 'pages')).map((f) => 'pages/' + f)];
for (const page of pages) {
  const html = fs.readFileSync(path.join(__dirname, page), 'utf8');
  const root = (html.match(/data-root="([^"]*)"/) || [, ''])[1];
  fs.writeFileSync(path.join(OUT, page), resolveIncludes(html, root));
}
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`Site repo köküne yazıldı (${pages.length} sayfa).`);
