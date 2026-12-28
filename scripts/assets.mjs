import { copyFile, mkdir } from 'node:fs/promises'
import sharp from 'sharp'

await mkdir('assets/site', { recursive: true })
await mkdir('assets/fonts', { recursive: true })
for (const family of ['dm-sans', 'fraunces']) {
  const base = `node_modules/@fontsource-variable/${family}`
  await copyFile(`${base}/files/${family}-latin-wght-normal.woff2`, `assets/fonts/${family}.woff2`)
  await copyFile(`${base}/LICENSE`, `assets/fonts/${family}-LICENSE.txt`)
}

const photos = [
  ['source/hero.png', 'plumbing', 2048],
  ['source/team.png', 'plumber', 960],
  ['source/services.png', 'services', 1536]
]
for (const [source, name, width] of photos) {
  await sharp(`assets/${source}`).rotate().resize({ width, withoutEnlargement: true })
    .webp({ quality: 84 }).toFile(`assets/site/${name}.webp`)
}

// Generate a small grid thumbnail and a full-size viewer image for each project.
for (let i = 1; i <= 6; i++) {
  const name = `work-${i}`
  const photo = sharp(`assets/restored/${name}.png`)
  await photo.clone().resize({ width: 512, withoutEnlargement: true })
    .webp({ quality: 90 }).toFile(`assets/site/${name}.webp`)
  await photo.webp({ quality: 92, effort: 5 }).toFile(`assets/site/${name}-large.webp`)
}
