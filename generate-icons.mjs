import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const INPUT = './public/app-icon.png';
const OUTPUT_DIR = './public/icons';

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sizes = [16, 32, 48, 72, 96, 128, 144, 152, 180, 192, 256, 384, 512];

async function generate() {
  for (const size of sizes) {
    await sharp(INPUT)
      .resize(size, size, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } })
      .png()
      .toFile(path.join(OUTPUT_DIR, `icon-${size}x${size}.png`));
    console.log(`Generated icon-${size}x${size}.png`);
  }

  // Generate maskable icon (with padding for safe zone)
  await sharp(INPUT)
    .resize(512, 512, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } })
    .extend({ top: 51, bottom: 51, left: 51, right: 51, background: { r: 5, g: 5, b: 5, alpha: 1 } })
    .resize(512, 512)
    .png()
    .toFile(path.join(OUTPUT_DIR, 'icon-maskable-512x512.png'));
  console.log('Generated icon-maskable-512x512.png');

  // Generate favicon (32x32)
  await sharp(INPUT)
    .resize(32, 32, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } })
    .png()
    .toFile('./public/favicon.png');
  console.log('Generated favicon.png');

  // Generate apple-touch-icon (180x180)
  await sharp(INPUT)
    .resize(180, 180, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } })
    .png()
    .toFile('./public/apple-touch-icon.png');
  console.log('Generated apple-touch-icon.png');

  console.log('\nAll icons generated successfully!');
}

generate().catch(console.error);
