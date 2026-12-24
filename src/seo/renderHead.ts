import { SITE_URL, SOCIAL_IMAGE } from '@/config/site'
import { profile } from '@/content/profile'
import type { PageHead } from './pageHead'

const escapeAttribute = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const meta = (key: 'name' | 'property', id: string, content: string) =>
  `<meta ${key}="${id}" content="${escapeAttribute(content)}" />`

/** Etiquetas que leen los buscadores y las redes sociales, que no siempre ejecutan JavaScript. */
export function renderHead({ title, description, canonical }: PageHead): string {
  const tags = [
    `<title>${escapeAttribute(title)}</title>`,
    meta('name', 'description', description),
  ]
  if (!canonical) return [...tags, meta('name', 'robots', 'noindex')].join('\n    ')

  return [
    ...tags,
    `<link rel="canonical" href="${escapeAttribute(canonical)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', profile.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', canonical),
    meta('property', 'og:locale', 'es_PA'),
    meta('property', 'og:image', new URL(SOCIAL_IMAGE.path, SITE_URL).href),
    meta('property', 'og:image:width', String(SOCIAL_IMAGE.width)),
    meta('property', 'og:image:height', String(SOCIAL_IMAGE.height)),
    meta('property', 'og:image:alt', `${profile.name} · ${profile.role.es}`),
    meta('name', 'twitter:card', 'summary_large_image'),
  ].join('\n    ')
}

/** Datos estructurados de schema.org: quién es la persona y cuáles son sus perfiles. */
export function renderPersonData(): string {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: new URL('/', SITE_URL).href,
    jobTitle: profile.role.es.split(' | ')[0],
    description: profile.summary.es,
    address: { '@type': 'PostalAddress', addressCountry: 'PA' },
    knowsAbout: profile.coreStack,
    sameAs: [profile.links.linkedin, profile.links.github],
  }
  // Un «</script>» dentro del texto cerraría la etiqueta antes de tiempo.
  const json = JSON.stringify(person).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}
