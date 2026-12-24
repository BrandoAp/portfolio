import type { RouteRecordRaw } from 'vue-router'
import type { Messages } from '@/i18n/es'

declare module 'vue-router' {
  interface RouteMeta {
    /** Texto de `t.nav` que se muestra en el título de la pestaña. */
    title?: keyof Messages['nav']
  }
}

export type RouteName = 'home' | 'about' | 'projects'

type AppRoute = RouteRecordRaw & { name: RouteName }

const pages: AppRoute[] = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  {
    path: '/acerca',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'about' },
  },
  {
    path: '/proyectos',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: { title: 'projects' },
  },
]

export const routes: RouteRecordRaw[] = [...pages, { path: '/:pathMatch(.*)*', redirect: '/' }]
