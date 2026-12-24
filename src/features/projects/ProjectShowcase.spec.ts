import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import ProjectShowcase from './ProjectShowcase.vue'

// Con datos propios, añadir proyectos reales no afecta a estas pruebas.
vi.mock('@/content/projects', () => import('./projects.fixture'))

const mountShowcase = () =>
  mount(ProjectShowcase, { global: { stubs: { RouterLink: RouterLinkStub } } })

const buttonWithText = (wrapper: ReturnType<typeof mountShowcase>, text: string) =>
  wrapper.findAll('button').find((button) => button.text() === text)!

describe('ProjectShowcase', () => {
  // jsdom no implementa la apertura modal de <dialog>.
  beforeAll(() => {
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true
    }
    HTMLDialogElement.prototype.close = function () {
      this.open = false
      this.dispatchEvent(new Event('close'))
    }
  })

  it('actualiza tarjetas, contador y singular al filtrar', async () => {
    const wrapper = mountShowcase()
    expect(wrapper.findAll('article')).toHaveLength(2)
    expect(wrapper.get('[role="status"]').text()).toMatch(/^2\s*proyectos visibles$/)

    await buttonWithText(wrapper, 'IA & MCP').trigger('click')
    expect(wrapper.findAll('article')).toHaveLength(1)
    expect(wrapper.get('[role="status"]').text()).toMatch(/^1\s*proyecto visible$/)
  })

  it('despliega y oculta los detalles técnicos', async () => {
    const wrapper = mountShowcase()
    const toggle = wrapper.findAll('article')[1]!.get('[aria-expanded]')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(toggle.text()).toBe('Ocultar detalles técnicos')
  })

  it('abre la vista rápida del proyecto y la cierra', async () => {
    const wrapper = mountShowcase()
    const dialog = wrapper.get('dialog')
    expect(dialog.element.open).toBe(false)

    await buttonWithText(wrapper, 'Vista rápida').trigger('click')
    await flushPromises()
    expect(dialog.element.open).toBe(true)
    expect(dialog.get('h2').text()).toBe('Proyecto MCP')

    await dialog.get('button').trigger('click')
    expect(dialog.element.open).toBe(false)
  })

  it('se cierra al pulsar el fondo, no el contenido', async () => {
    const wrapper = mountShowcase()
    const dialog = wrapper.get('dialog')
    await buttonWithText(wrapper, 'Vista rápida').trigger('click')
    await flushPromises()

    await dialog.get('h2').trigger('click')
    expect(dialog.element.open).toBe(true)
    await dialog.trigger('click')
    expect(dialog.element.open).toBe(false)
  })
})
