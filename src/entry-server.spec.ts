// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { SITE_URL, paths, render } from './entry-server'

describe('HTML estático', () => {
  it.each([
    ['/', 'Servicios', `${SITE_URL}/`],
    ['/acerca', 'Experiencia profesional', `${SITE_URL}/acerca`],
    ['/proyectos', 'Filtrar proyectos por categoría', `${SITE_URL}/proyectos`],
  ])('incluye el contenido y las etiquetas de %s', async (path, text, canonical) => {
    const { head, html } = await render(path)
    expect(html).toContain(text)
    expect(head).toContain(`<link rel="canonical" href="${canonical}" />`)
    expect(head).toContain(`content="${SITE_URL}/og.png"`)
  })

  it('da a cada página un título y una descripción distintos', async () => {
    const heads = await Promise.all(paths.map(async (path) => (await render(path)).head))
    const unique = (pattern: RegExp) => new Set(heads.map((head) => head.match(pattern)?.[1])).size
    expect(unique(/<title>(.+?)<\/title>/)).toBe(paths.length)
    expect(unique(/name="description" content="(.+?)"/)).toBe(paths.length)
  })

  it('describe a la persona solo en el inicio, con JSON válido', async () => {
    const json = (await render('/')).head.match(/ld\+json">(.+?)<\/script>/)?.[1]
    expect(JSON.parse(json ?? '')).toMatchObject({
      '@type': 'Person',
      name: 'Brando Avila',
      jobTitle: 'Desarrollador Full-Stack',
    })
    expect((await render('/acerca')).head).not.toContain('ld+json')
  })

  it('no indexa la página de error', async () => {
    const { head, html } = await render('/404')
    expect(html).toContain('Página no encontrada')
    expect(head).toContain('noindex')
    expect(head).not.toContain('canonical')
  })
})
