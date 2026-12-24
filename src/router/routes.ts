import type { RouteRecordRaw } from 'vue-router'

export type RouteName = 'home' | 'about' | 'projects' | 'notFound'

type AppRoute = RouteRecordRaw & { name: RouteName }

/** Páginas públicas: se generan como HTML estático y aparecen en el sitemap. */
export const pages: AppRoute[] = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/acerca', name: 'about', component: () => import('@/views/AboutView.vue') },
  { path: '/proyectos', name: 'projects', component: () => import('@/views/ProjectsView.vue') },
]

const notFound: AppRoute = {
  path: '/:pathMatch(.*)*',
  name: 'notFound',
  component: () => import('@/views/NotFoundView.vue'),
}

export const routes: AppRoute[] = [...pages, notFound]
