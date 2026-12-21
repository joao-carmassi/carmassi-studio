// Builds public/og-default.png (1200x630) from the dark lockup. Run: node scripts/og-image.mjs
import sharp from 'sharp';
const logo = await sharp('public/logo/lockup-dark.svg', { density: 200 }).resize({ width: 760 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#0A0C09' } })
  .composite([{ input: logo, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile('public/og-default.png');
