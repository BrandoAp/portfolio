import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import { SITE_URL } from './config/site'
import { createAppRouter } from './router'

const mountAt = async (path: string) => {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return { router, wrapper }
}

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal('scrollTo', vi.fn())
    document.body.innerHTML = ''
  })

  it.each([
    ['/', 'Brando Avila'],
    ['/acerca', 'Acerca de mí'],
    ['/proyectos', 'Proyectos'],
  ])('muestra la página %s', async (path, heading) => {
    const { wrapper } = await mountAt(path)
    expect(wrapper.get('h1').text()).toBe(heading)
  })

  it('muestra la página de error en las rutas desconocidas', async () => {
    const { wrapper } = await mountAt('/no-existe')
    expect(wrapper.get('h1').text()).toBe('Página no encontrada')
    expect(document.querySelector('link[rel="canonical"]')).toBeNull()
  })

  it('actualiza la descripción y la URL canónica al navegar', async () => {
    const { router } = await mountAt('/')
    const description = () =>
      document.querySelector('meta[name="description"]')?.getAttribute('content')
    const initial = description()

    await router.push('/acerca')
    await flushPromises()
    expect(description()).not.toBe(initial)
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${SITE_URL}/acerca`,
    )
  })

  it('marca solo el enlace activo, también en los que llevan a una sección', async () => {
    const { wrapper } = await mountAt('/#contacto')
    const active = wrapper.findAll('header nav:not(#mobile-menu) [aria-current="page"]')
    expect(active.map((link) => link.text())).toEqual(['Contacto'])
  })

  it('abre el menú móvil y lo cierra al navegar', async () => {
    const { wrapper } = await mountAt('/')
    const toggle = wrapper.get('[aria-controls="mobile-menu"]')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')

    await wrapper.get('#mobile-menu a[href="/proyectos"]').trigger('click')
    await flushPromises()
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.get('h1').text()).toBe('Proyectos')
  })

  it('traduce la página, el título y el atributo lang', async () => {
    const { wrapper } = await mountAt('/proyectos')
    expect(document.documentElement.lang).toBe('es')
    expect(document.title).toBe('Proyectos | Brando Avila')

    await wrapper.get('[data-testid="language-toggle"]').trigger('click')
    expect(wrapper.get('h1').text()).toBe('Projects')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Projects | Brando Avila')
  })
})
