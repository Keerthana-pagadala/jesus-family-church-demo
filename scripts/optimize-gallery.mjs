import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const inputDir = 'src/assets/gallery'
const outputDir = 'src/assets/gallery-optimized'
const extensions = new Set(['.jpg', '.jpeg', '.png'])

async function processDirectory(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const inputPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      await processDirectory(inputPath)
      continue
    }

    if (!extensions.has(path.extname(entry.name).toLowerCase())) continue

    const relativePath = path.relative(inputDir, inputPath)
    const outputPath = path.join(
      outputDir,
      relativePath.replace(/\.[^.]+$/, '.webp')
    )

    try {
      await fs.mkdir(path.dirname(outputPath), { recursive: true })

      await sharp(inputPath)
        .rotate()
        .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(outputPath)

      console.log(`Optimized: ${relativePath}`)
    } catch (error) {
      console.error(`Skipped: ${relativePath}`)
      console.error(error.message)
    }
  }
}

await processDirectory(inputDir)

console.log('\nGallery image optimization completed.')
