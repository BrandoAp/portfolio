// Convierte cada página en HTML estático dentro de dist/, después de `vite build`.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = (file) => `${root}/dist/${file}`

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.ts', outDir: 'dist-ssr', copyPublicDir: false },
})
const { paths, render, SITE_URL } = await import(
  pathToFileURL(`${root}/dist-ssr/entry-server.js`).href
)

const template = await readFile(dist('index.html'), 'utf8')

async function writePage(path, file) {
  const page = await render(path)
  let output = template
  for (const [mark, value] of [
    ['<!--app-head-->', page.head],
    ['<!--app-html-->', page.html],
  ]) {
    if (!output.includes(mark)) throw new Error(`Falta ${mark} en index.html`)
    output = output.replace(mark, () => value)
  }
  await writeFile(dist(file), output)
}

await Promise.all([
  ...paths.map((path) => writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)),
  // Vercel la sirve con código 404 cuando la dirección no existe.
  writePage('/404', '404.html'),
])

const urls = paths.map((path) => `  <url><loc>${new URL(path, SITE_URL).href}</loc></url>`)
await writeFile(
  dist('sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)
await writeFile(
  dist('robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', SITE_URL).href}\n`,
)

console.log(`Páginas estáticas: ${paths.join(', ')} y 404`)
