import { describe, expect, it } from 'vitest'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import { pages, routes } from '@/router/routes'
import { getPageHead } from './pageHead'

describe('SEO de las páginas', () => {
  it('publica todas las rutas, salvo la de error', () => {
    const names = routes.map((route) => route.name).filter((name) => name !== 'notFound')
    expect(pages.map((page) => page.name)).toEqual(names)
  })

  describe.each([
    ['es', es],
    ['en', en],
  ])('en %s', (_, messages) => {
    const heads = pages.map(({ name, path }) => ({
      name,
      ...getPageHead(name, path, messages),
    }))

    // Los buscadores suelen recortar lo que pasa de estos tamaños.
    it.each(heads)('$name tiene título y descripción de un tamaño adecuado', (head) => {
      expect(head.title.length).toBeGreaterThanOrEqual(15)
      expect(head.title.length).toBeLessThanOrEqual(65)
      expect(head.description.length).toBeGreaterThanOrEqual(70)
      expect(head.description.length).toBeLessThanOrEqual(160)
    })

    it('no repite títulos ni descripciones', () => {
      expect(new Set(heads.map((head) => head.title)).size).toBe(pages.length)
      expect(new Set(heads.map((head) => head.description)).size).toBe(pages.length)
    })
  })
})
