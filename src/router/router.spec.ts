import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import { createAppRouter } from '.'

const LOAD_ERROR = 'Failed to fetch dynamically imported module'

const createWithMissingPage = () => {
  const loadPage = vi.fn<(url: string) => void>()
  const router = createAppRouter(createMemoryHistory(), loadPage)
  router.addRoute({
    path: '/sin-archivo',
    component: () => Promise.reject(new Error(LOAD_ERROR)),
  })
  return { router, loadPage }
}

describe('cuando no se puede cargar el archivo de una página', () => {
  beforeEach(() => {
    vi.stubGlobal('scrollTo', vi.fn<() => void>())
  })

  it('la pide entera al servidor, con su ancla', async () => {
    const { router, loadPage } = createWithMissingPage()
    await router.push('/')
    await expect(router.push('/sin-archivo#seccion')).rejects.toThrow(LOAD_ERROR)
    expect(loadPage).toHaveBeenCalledExactlyOnceWith('/sin-archivo#seccion')
  })

  it('no recarga si falla en la primera carga', async () => {
    const { router, loadPage } = createWithMissingPage()
    await expect(router.push('/sin-archivo')).rejects.toThrow(LOAD_ERROR)
    expect(loadPage).not.toHaveBeenCalled()
  })
})
