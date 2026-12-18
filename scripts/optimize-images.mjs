import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const TARGETS = [
  'public/images/lpnu-main-building.jpg',
  'public/images/lpnu-assembly-hall.jpg',
  'public/images/lpnu-library.jpg',
  'public/images/lpnu-side-facade.jpg',
  'public/images/news-europarliament.jpg',
  'public/images/news-veterans-center.jpg',
  'public/images/news-global-science.jpg',
  'public/images/partners/lviv-it-cluster.png'
];

async function run() {
  let origTotal = 0;
  let webpTotal = 0;
  let avifTotal = 0;

  for (const rel of TARGETS) {
    const abs = path.join(process.cwd(), rel);
    const stem = abs.replace(/\.(jpg|jpeg|png)$/i, '');
    const origSize = fs.statSync(abs).size;
    origTotal += origSize;

    const webpPath = `${stem}.webp`;
    const avifPath = `${stem}.avif`;

    const meta = await sharp(abs).metadata();
    const pipeline = () =>
      meta.width && meta.width > 1600
        ? sharp(abs).resize({ width: 1600, withoutEnlargement: true })
        : sharp(abs);

    await pipeline().webp({ quality: 80 }).toFile(webpPath);
    await pipeline().avif({ quality: 60, effort: 4 }).toFile(avifPath);

    const webpSize = fs.statSync(webpPath).size;
    const avifSize = fs.statSync(avifPath).size;
    webpTotal += webpSize;
    avifTotal += avifSize;

    console.log(
      `${rel}: ${(origSize / 1024).toFixed(1)} KB -> WebP ${(webpSize / 1024).toFixed(1)} KB | AVIF ${(avifSize / 1024).toFixed(1)} KB`
    );
  }

  console.log(
    `TOTAL: ${(origTotal / 1024).toFixed(1)} KB -> WebP ${(webpTotal / 1024).toFixed(1)} KB (-${(((origTotal - webpTotal) / origTotal) * 100).toFixed(1)}%) | AVIF ${(avifTotal / 1024).toFixed(1)} KB (-${(((origTotal - avifTotal) / origTotal) * 100).toFixed(1)}%)`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
