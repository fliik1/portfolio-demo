import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const root = path.resolve('public');
const brands = [
  { id: 'marea', name: 'MAREA', type: 'ЦВЕТОЧНАЯ СТУДИЯ', email: 'hello@marea.example', vk: '@marea_demo', phone: '+7 (000) 000-00-01', ink: '#4b2027', accent: '#a44a56', logo: 'marea.png' },
  { id: 'bravo-cut', name: 'BRAVO CUT', type: 'БАРБЕРШОП', email: 'hello@bravocut.example', vk: '@bravocut_demo', phone: '+7 (000) 000-00-02', ink: '#111111', accent: '#ba914f', logo: 'bravo-cut.png' },
  { id: 'ember-bean', name: 'EMBER & BEAN', type: 'ОБЖАРКА КОФЕ', email: 'hello@emberbean.example', vk: '@emberbean_demo', phone: '+7 (000) 000-00-03', ink: '#2c180e', accent: '#b76c36', logo: 'ember-bean.png' },
  { id: 'solene', name: 'SOLENE', type: 'СТУДИЯ УХОДА', email: 'hello@solene.example', vk: '@solene_demo', phone: '+7 (000) 000-00-04', ink: '#738667', accent: '#edb89e', logo: 'solene.png' },
  { id: 'studio-arc', name: 'STUDIO ARC', type: 'АРХИТЕКТУРНАЯ СТУДИЯ', email: 'hello@studioarc.example', vk: '@studioarc_demo', phone: '+7 (000) 000-00-05', ink: '#f1e4d4', accent: '#1749ad', logo: 'studio-arc.png' },
];

await Promise.all([
  mkdir(path.join(root, 'business-cards'), { recursive: true }),
  mkdir(path.join(root, 'qr'), { recursive: true }),
]);

for (const brand of brands) {
  const qr = await QRCode.toString(`https://${brand.id.replace('-', '')}.example`, {
    type: 'svg', errorCorrectionLevel: 'Q', margin: 0,
    color: { dark: '#172438', light: '#ffffff' },
  });
  await writeFile(path.join(root, 'qr', `${brand.id}.svg`), qr);

  const front = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 600" role="img" aria-labelledby="title">
  <title id="title">${brand.name} — лицевая сторона визитки</title>
  <rect width="1050" height="600" rx="24" fill="${brand.ink}"/>
  <rect x="20" y="20" width="1010" height="560" rx="16" fill="none" stroke="${brand.accent}" stroke-opacity=".6" stroke-width="2"/>
  <image href="../avatars/${brand.logo}" x="265" y="0" width="520" height="600" preserveAspectRatio="xMidYMid meet"/>
  <text x="52" y="548" fill="${brand.accent}" font-family="Arial,sans-serif" font-size="14" letter-spacing="3">ДЕМО · ЛИЦЕВАЯ СТОРОНА</text>
</svg>`;

  const back = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 600" role="img" aria-labelledby="title">
  <title id="title">${brand.name} — оборотная сторона визитки, демонстрационные контакты</title>
  <rect width="1050" height="600" rx="24" fill="#faf7f1"/>
  <rect x="20" y="20" width="1010" height="560" rx="16" fill="none" stroke="#d9d2c8" stroke-width="2"/>
  <rect x="52" y="62" width="52" height="4" rx="2" fill="${brand.accent}"/>
  <text x="52" y="119" fill="#1e2d40" font-family="Arial,sans-serif" font-size="31" font-weight="700" letter-spacing="1">${brand.name}</text>
  <text x="52" y="151" fill="#657286" font-family="Arial,sans-serif" font-size="15" letter-spacing="3">${brand.type}</text>
  <text x="52" y="223" fill="#1e2d40" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">ТЕЛЕФОН</text>
  <text x="52" y="257" fill="#29394f" font-family="Arial,sans-serif" font-size="25">${brand.phone}</text>
  <text x="52" y="316" fill="#1e2d40" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">ПОЧТА</text>
  <text x="52" y="350" fill="#29394f" font-family="Arial,sans-serif" font-size="22">${brand.email}</text>
  <text x="52" y="409" fill="#1e2d40" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">ВКОНТАКТЕ</text>
  <text x="52" y="443" fill="#29394f" font-family="Arial,sans-serif" font-size="22">${brand.vk}</text>
  <text x="52" y="526" fill="#8a929d" font-family="Arial,sans-serif" font-size="13" letter-spacing="2">ДЕМО-КОНТАКТЫ · ДАННЫЕ ВЫМЫШЛЕНЫ</text>
  <image href="../qr/${brand.id}.svg" x="793" y="194" width="188" height="188"/>
  <text x="887" y="414" text-anchor="middle" fill="#34465d" font-family="Arial,sans-serif" font-size="13" letter-spacing="2">СКАНИРУЙТЕ QR</text>
  <text x="887" y="438" text-anchor="middle" fill="#87909a" font-family="Arial,sans-serif" font-size="12">ДЕМО-АДРЕС</text>
</svg>`;

  await Promise.all([
    writeFile(path.join(root, 'business-cards', `${brand.id}-front.svg`), front),
    writeFile(path.join(root, 'business-cards', `${brand.id}-back.svg`), back),
  ]);
}
