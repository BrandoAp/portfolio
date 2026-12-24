import { beforeEach, describe, expect, it, vi } from 'vitest'

const load = async () => (await import('./useI18n')).useI18n()

describe('useI18n', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
  })

  it('usa español por defecto', async () => {
    const { locale, t, localize } = await load()
    expect(locale.value).toBe('es')
    expect(t.value.nav.links.home).toBe('Inicio')
    expect(localize({ es: 'hola', en: 'hello' })).toBe('hola')
  })

  it('alterna el idioma y lo recuerda en la siguiente visita', async () => {
    const first = await load()
    first.toggleLocale()
    expect(first.t.value.nav.links.home).toBe('Home')

    vi.resetModules()
    const second = await load()
    expect(second.locale.value).toBe('en')
  })

  it('ignora un idioma guardado que no existe', async () => {
    localStorage.setItem('portfolio-locale', 'fr')
    expect((await load()).locale.value).toBe('es')
  })
})
