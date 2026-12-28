import { cp, mkdir } from 'node:fs/promises'

await mkdir('dist', { recursive: true })
for (const item of ['index.html', 'script.js', 'style.css', 'assets/site', 'assets/fonts']) {
  await cp(item, `dist/${item}`, { recursive: true })
}
console.log('Static site ready in dist/')
