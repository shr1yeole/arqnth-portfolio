const sharp = require('sharp');

async function createFeatheredImage() {
  const meta = await sharp('public/images/founder.jpg').metadata();
  const w = meta.width;
  const h = meta.height;
  const r = 90; // smooth corner radius
  const feather = 15; // feather reduced to half (from 30 down to 15)
  const inset = 30; // tighter inset matching the half-feather

  const maskSvg = Buffer.from(`
    <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="${feather}" />
        </filter>
      </defs>
      <rect width="${w}" height="${h}" fill="black" />
      <rect x="${inset}" y="${inset}" 
            width="${w - inset * 2}" height="${h - inset * 2}" 
            rx="${r}" ry="${r}" 
            fill="white" filter="url(#blur)" />
    </svg>
  `);

  const mask = await sharp(maskSvg).toColourspace('b-w').raw().toBuffer();

  const img = await sharp('public/images/founder.jpg').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const data = img.data;

  // Multiply alpha channel by the mask
  for (let i = 0; i < mask.length; i++) {
    const alphaIdx = i * 4 + 3;
    const maskVal = mask[i] / 255;
    data[alphaIdx] = Math.round(255 * maskVal);
  }

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile('public/images/founder-feathered.png');

  console.log('Half-feathered image successfully created at public/images/founder-feathered.png');
}

createFeatheredImage().catch(console.error);
