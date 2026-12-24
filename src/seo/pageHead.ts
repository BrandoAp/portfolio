import { SITE_URL } from '@/config/site'
import { profile } from '@/content/profile'
import type { Messages } from '@/i18n/es'
import type { RouteName } from '@/router/routes'

export interface PageHead {
  title: string
  description: string
  /** Sin valor en la página de error, que no debe indexarse. */
  canonical?: string
}

export function getPageHead(name: RouteName, path: string, t: Messages): PageHead {
  const { title, description } = t.pages[name]
  return {
    title: name === 'home' ? `${profile.name} | ${title}` : `${title} | ${profile.name}`,
    description,
    canonical: name === 'notFound' ? undefined : new URL(path, SITE_URL).href,
  }
}

/** Actualiza las etiquetas al navegar o cambiar de idioma. */
export function applyPageHead({ title, description, canonical }: PageHead) {
  document.title = title
  ensureTag('meta[name="description"]', 'meta', { name: 'description' }).content = description

  if (canonical) {
    ensureTag('link[rel="canonical"]', 'link', { rel: 'canonical' }).href = canonical
  } else {
    document.head.querySelector('link[rel="canonical"]')?.remove()
  }
}

function ensureTag<K extends 'meta' | 'link'>(
  selector: string,
  tag: K,
  attributes: Record<string, string>,
): HTMLElementTagNameMap[K] {
  const existing = document.head.querySelector<HTMLElementTagNameMap[K]>(selector)
  if (existing) return existing

  const element = document.createElement(tag)
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
  document.head.append(element)
  return element
}
