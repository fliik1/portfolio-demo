import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const root = path.resolve('review-assets');
const brands = [
  { id: 'marea', name: 'MAREA', type: 'ЦВЕТОЧНАЯ СТУДИЯ', email: 'hello@marea.example', vk: 'vk.com/marea_demo', phone: '+7 (000) 000-00-01', ink: '#4b2027', accent: '#e3b2a8', text: '#fff3ec', paper: '#faf7f1', mark: `<g fill="none" stroke="#e3b2a8" stroke-width="5" stroke-linecap="round"><path d="M525 185c-42-55-39-105 0-151 39 46 42 96 0 151Zm0 0c-61-31-106-21-146 22 48 36 96 34 146-22Zm0 0c43-61 91-75 151-58-15 58-62 83-151 58Zm0 0v103m0-60c-22 30-47 48-79 58m79-58c25 30 49 47 81 57"/></g>` },
  { id: 'bravo-cut', name: 'BRAVO CUT', type: 'БАРБЕРШОП', email: 'hello@bravocut.example', vk: 'vk.com/bravocut_demo', phone: '+7 (000) 000-00-02', ink: '#111111', accent: '#ba914f', text: '#fff9ed', paper: '#f8f6f1', mark: `<text x="525" y="245" text-anchor="middle" fill="#fff9ed" font-family="Georgia,serif" font-size="150" letter-spacing="-14">BC</text><path d="M360 270h330m-289-42 246 84" fill="none" stroke="#ba914f" stroke-width="5" stroke-linecap="round"/>` },
  { id: 'ember-bean', name: 'EMBER &amp; BEAN', type: 'ОБЖАРКА КОФЕ', email: 'hello@emberbean.example', vk: 'vk.com/emberbean_demo', phone: '+7 (000) 000-00-03', ink: '#2c180e', accent: '#c98249', text: '#fff1df', paper: '#faf6ef', mark: `<g fill="none" stroke="#e9c9a5" stroke-width="7" stroke-linecap="round"><path d="M525 215c-8-30 20-39 6-70m35 70c-11-34 20-44 10-76"/><path d="M525 205c-100 31-119 125-24 166 93-38 117-126 24-166Z"/><path d="M501 351c35-56 53-95 54-137"/></g>` },
  { id: 'solene', name: 'SOLENE', type: 'СТУДИЯ УХОДА', email: 'hello@solene.example', vk: 'vk.com/solene_demo', phone: '+7 (000) 000-00-04', ink: '#738667', accent: '#efc3a9', text: '#fff8ec', paper: '#f8f7f0', mark: `<g fill="none" stroke="#f3e9cf" stroke-width="5" stroke-linecap="round"><path d="M525 200c-65-43-82-94-66-145 50 18 77 63 66 145Zm0 0c10-77 53-121 113-135-1 67-39 113-113 135Zm0 0v93m-56-48c22 9 39 9 56 1"/><circle cx="525" cy="95" r="5" fill="#efc3a9" stroke="none"/></g>` },
  { id: 'studio-arc', name: 'STUDIO ARC', type: 'АРХИТЕКТУРНОЕ БЮРО', email: 'hello@studioarc.example', vk: 'vk.com/studioarc_demo', phone: '+7 (000) 000-00-05', ink: '#1749ad', accent: '#bf5a36', text: '#fff8ee', paper: '#faf7f1', mark: `<g fill="none" stroke="#bf5a36" stroke-width="7"><path d="M390 295V170a135 135 0 0 1 270 0v125M438 295V185a87 87 0 0 1 174 0v110"/><path d="M625 295h44v-55h-44"/></g>` },
];

await mkdir(path.join(root, 'business-cards'), { recursive: true });
await mkdir(path.join(root, 'qr'), { recursive: true });

for (const brand of brands) {
  const backMark = brand.mark
    .replaceAll('#fff9ed', '#3b342c')
    .replaceAll('#fff1df', '#513521')
    .replaceAll('#e9c9a5', '#684a37')
    .replaceAll('#f3e9cf', '#46533f')
    .replaceAll('#efc3a9', '#a76549');
  const qrSvg = await QRCode.toString(`https://${brand.id.replace('-', '')}.example`, {
    type: 'svg', errorCorrectionLevel: 'Q', margin: 0,
    color: { dark: '#111111', light: '#ffffff' },
  });
  await writeFile(path.join(root, 'qr', `${brand.id}.svg`), qrSvg);
  const qrPaths = qrSvg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

  const frontContents = `<rect width="1050" height="600" rx="24" fill="${brand.ink}"/>
  <rect x="20" y="20" width="1010" height="560" rx="16" fill="none" stroke="${brand.accent}" stroke-opacity=".62" stroke-width="2"/>
  <g>${brand.mark}</g>
  <text x="525" y="405" text-anchor="middle" fill="${brand.text}" font-family="Georgia,serif" font-size="58" letter-spacing="8">${brand.name}</text>
  <path d="M390 430h270" stroke="${brand.accent}" stroke-width="2"/>
  <text x="525" y="470" text-anchor="middle" fill="${brand.accent}" font-family="Arial,sans-serif" font-size="16" letter-spacing="5">${brand.type}</text>`;

  const backContents = `<rect width="1050" height="600" rx="24" fill="${brand.paper}"/>
  <rect x="20" y="20" width="1010" height="560" rx="16" fill="none" stroke="#d8d1c6" stroke-width="2"/>
  <g transform="translate(-30 14) scale(.34)">${backMark}</g>
  <text x="235" y="92" fill="#1e2d40" font-family="Georgia,serif" font-size="30" letter-spacing="2">${brand.name}</text>
  <text x="237" y="119" fill="#687588" font-family="Arial,sans-serif" font-size="11" letter-spacing="2">${brand.type}</text>
  <path d="M60 146h930" stroke="${brand.accent}" stroke-width="2"/>
  <text x="70" y="222" fill="#718095" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">ТЕЛЕФОН</text>
  <text x="70" y="257" fill="#25374f" font-family="Arial,sans-serif" font-size="24">${brand.phone}</text>
  <text x="70" y="321" fill="#718095" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">ПОЧТА</text>
  <text x="70" y="356" fill="#25374f" font-family="Arial,sans-serif" font-size="22">${brand.email}</text>
  <text x="70" y="420" fill="#718095" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">ВКОНТАКТЕ</text>
  <text x="70" y="455" fill="#25374f" font-family="Arial,sans-serif" font-size="22">${brand.vk}</text>
  <path d="M697 196v332" stroke="#d8d1c6" stroke-width="2"/>
  <g transform="translate(744 215) scale(8.7)" shape-rendering="crispEdges">${qrPaths}</g>
  <text x="865" y="490" text-anchor="middle" fill="#788291" font-family="Arial,sans-serif" font-size="11" letter-spacing="2">QR · ДЕМО</text>`;

  const wrapCard = (title, contents) => `<svg xmlns="http://www.w3.org/2000/svg" width="2100" height="1200" viewBox="0 0 1050 600" role="img" aria-labelledby="title"><title id="title">${brand.name} — ${title}</title>${contents}</svg>`;
  await Promise.all([
    writeFile(path.join(root, 'business-cards', `${brand.id}-front.svg`), wrapCard('лицевая сторона', frontContents)),
    writeFile(path.join(root, 'business-cards', `${brand.id}-back.svg`), wrapCard('оборотная сторона', backContents)),
  ]);
}
