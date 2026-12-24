import { createRouter, createWebHistory, type RouterHistory } from 'vue-router'
import { routes } from './routes'

/** Alto de la cabecera fija, para que no tape el inicio de la sección. */
const HEADER_OFFSET = 72

export function createAppRouter(
  history: RouterHistory = createWebHistory(import.meta.env.BASE_URL),
) {
  return createRouter({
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
}
