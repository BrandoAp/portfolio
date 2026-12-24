// Revisa el HTML que se publica: ejecútalo después de `npm run build`.
import { access, readdir, readFile } from 'node:fs/promises'
import { JSDOM } from 'jsdom'

const dist = new URL('../dist/', import.meta.url)
const read = (file) => readFile(new URL(file, dist), 'utf8')
const exists = (file) =>
  access(new URL(file, dist)).then(
    () => true,
    () => false,
  )

const problems = []
const seen = new Map()

const sitemap = await read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => url)
const files = (await readdir(dist)).filter((file) => file.endsWith('.html') && file !== '404.html')

if (urls.length === 0) problems.push('sitemap.xml: no tiene páginas')
if (!(await read('robots.txt')).includes('Sitemap: ')) problems.push('robots.txt: falta el sitemap')

for (const file of files) {
  const { document } = new JSDOM(await read(file)).window
  const report = (message) => problems.push(`${file}: ${message}`)
  const content = (selector) => document.querySelector(selector)?.getAttribute('content')?.trim()

  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
  const required = {
    título: document.title.trim(),
    descripción: content('meta[name="description"]'),
    'URL canónica': canonical,
    'og:title': content('meta[property="og:title"]'),
    'og:description': content('meta[property="og:description"]'),
    'og:url': content('meta[property="og:url"]'),
    'og:image': content('meta[property="og:image"]'),
    'twitter:card': content('meta[name="twitter:card"]'),
    idioma: document.documentElement.lang,
  }
  for (const [name, value] of Object.entries(required)) if (!value) report(`falta ${name}`)

  for (const name of ['título', 'descripción', 'URL canónica']) {
    const key = `${name}: ${required[name]}`
    if (seen.has(key)) report(`repite ${name} de ${seen.get(key)}`)
    seen.set(key, file)
  }

  const expectedPath = file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`
  if (canonical && new URL(canonical).pathname !== expectedPath) {
    report(`la URL canónica no corresponde a la página: ${canonical}`)
  }
  if (canonical && !urls.includes(canonical)) report('no está en sitemap.xml')
  if (content('meta[name="robots"]')?.includes('noindex')) report('tiene noindex')

  const headings = document.querySelectorAll('h1').length
  if (headings !== 1) report(`debe tener un solo h1 y tiene ${headings}`)

  const image = required['og:image']
  if (image && !(await exists(new URL(image).pathname.slice(1)))) {
    report(`no existe la imagen ${image}`)
  }
}

if (files.length !== urls.length) {
  problems.push(`Hay ${files.length} páginas y ${urls.length} direcciones en sitemap.xml`)
}

if (problems.length > 0) {
  console.error(`SEO incompleto:\n${problems.map((problem) => `- ${problem}`).join('\n')}`)
  process.exit(1)
}
console.log(`SEO correcto en ${files.length} páginas: ${files.join(', ')}`)
