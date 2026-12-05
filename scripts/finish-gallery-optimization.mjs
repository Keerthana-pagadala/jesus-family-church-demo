import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = 'src/assets/gallery';
const output = 'src/assets/gallery-optimized';
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (extensions.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
  return files;
}

const files = await walk(source);
let completed = 0;
let failed = [];

for (const file of files) {
  const relative = path.relative(source, file);
  const destination = path.join(output, relative.replace(/\.[^.]+$/, '.webp'));

  try {
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await sharp(file)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(destination);
    completed++;
  } catch (error) {
    failed.push(`${relative}: ${error.message}`);
  }
}

const galleryFile = 'src/pages/Gallery.jsx';
await fs.copyFile(galleryFile, `${galleryFile}.backup`);

let code = await fs.readFile(galleryFile, 'utf8');
code = code.replaceAll('../assets/gallery/', '../assets/gallery-optimized/');
code = code.replace(/\*\.\{(?:jpg|jpeg|png|webp|JPG|JPEG|PNG|WEBP)(?:,(?:jpg|jpeg|png|webp|JPG|JPEG|PNG|WEBP))*\}/g, '*.webp');
code = code.replace(/\.(?:jpg|jpeg|png)(?=['"`])/gi, '.webp');

await fs.writeFile(galleryFile, code, 'utf8');

console.log(`Optimized: ${completed} of ${files.length} images`);
console.log(`Failed: ${failed.length}`);
if (failed.length) console.log(failed.join('\n'));
console.log('Gallery.jsx updated. Backup: src/pages/Gallery.jsx.backup');
