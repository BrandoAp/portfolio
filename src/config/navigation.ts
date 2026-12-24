import type { Messages } from '@/i18n/es'
import type { RouteName } from '@/router/routes'

export interface NavigationItem {
  label: Exclude<keyof Messages['nav'], 'label' | 'mobileLabel' | 'openMenu' | 'closeMenu'>
  to: { name: RouteName; hash?: `#${string}` }
}

/** Menú principal, compartido por escritorio y móvil. */
export const navigation: readonly NavigationItem[] = [
  { label: 'home', to: { name: 'home' } },
  { label: 'about', to: { name: 'about' } },
  { label: 'projects', to: { name: 'projects' } },
  { label: 'services', to: { name: 'home', hash: '#servicios' } },
  { label: 'contact', to: { name: 'home', hash: '#contacto' } },
]
