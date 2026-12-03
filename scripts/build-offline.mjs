import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'dist/index.html'), 'utf8');
const scriptPath = html.match(/<script type="module" crossorigin src="([^"]+)"/ )?.[1];
const stylePath = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)"/ )?.[1];
if (!scriptPath || !stylePath) throw new Error('Не найдены файлы сборки Vite');

const script = await readFile(resolve(root, 'dist', scriptPath.replace(/^\//, '')), 'utf8');
let style = await readFile(resolve(root, 'dist', stylePath.replace(/^\//, '')), 'utf8');
for (const match of style.matchAll(/url\((['"]?)(\/assets\/[^)'" ]+)\1\)/g)) {
  const asset = await readFile(resolve(root, 'dist', match[2].replace(/^\//, '')));
  const extension = match[2].split('.').pop();
  const mime = extension === 'woff2' ? 'font/woff2' : `image/${extension}`;
  style = style.replace(match[0], `url(data:${mime};base64,${asset.toString('base64')})`);
}
const standalone = html
  .replace(/<script type="module" crossorigin src="[^"]+"><\/script>/, () => `<script type="module">${script.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace(/<link rel="stylesheet" crossorigin href="[^"]+">/, () => `<style>${style}</style>`);

await writeFile(resolve(root, 'portfolio.html'), standalone, 'utf8');
console.log('Готово: portfolio.html открывается без сервера');
