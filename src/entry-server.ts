import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import { SITE_URL } from './config/site'
import { es } from './i18n/es'
import { createAppRouter } from './router'
import { pages, type RouteName } from './router/routes'
import { getPageHead } from './seo/pageHead'
import { renderHead, renderPersonData } from './seo/renderHead'

/** Direcciones que se publican como HTML estático. */
export const paths = pages.map((page) => page.path)

export { SITE_URL }

/** Contenido y etiquetas de una página, en español. Lo usa scripts/prerender.mjs. */
export async function render(path: string) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)

  const name = router.currentRoute.value.name as RouteName
  const head = renderHead(getPageHead(name, path, es))
  return {
    head: name === 'home' ? `${head}\n    ${renderPersonData()}` : head,
    html: await renderToString(createSSRApp(App).use(router)),
  }
}
