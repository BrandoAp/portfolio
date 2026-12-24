import { createRouter, createWebHistory, type RouterHistory } from 'vue-router'
import { routes } from './routes'

/** Alto de la cabecera fija, para que no tape el inicio de la sección. */
const HEADER_OFFSET = 72

export function createAppRouter(
  history: RouterHistory = createWebHistory(import.meta.env.BASE_URL),
  loadPage: (url: string) => void = (url) => window.location.assign(url),
) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (!to.hash) return { top: 0 }

      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      // En la primera carga no hay página de origen: se va directo, sin animación.
      const samePage = from.matched.length > 0 && to.path === from.path
      return {
        el: to.hash,
        top: HEADER_OFFSET,
        behavior: samePage && !reducedMotion ? 'smooth' : 'auto',
      }
    },
  })

  // Tras publicar una versión nueva, los archivos de la anterior ya no existen y una pestaña abierta
  // no puede cargar otras páginas: se piden enteras al servidor. En la primera carga no se
  // reintenta, para no recargar en bucle; queda visible el HTML estático.
  router.onError((_error, to, from) => {
    if (from.matched.length > 0) loadPage(to.fullPath)
  })

  return router
}
