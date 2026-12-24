/** Textos de la interfaz. El contenido (proyectos, experiencia…) está en src/content. */
export const es = {
  nav: {
    label: 'Navegación principal',
    mobileLabel: 'Navegación móvil',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    breadcrumb: 'Ruta de navegación',
    home: 'Inicio',
    about: 'Acerca y Experiencia',
    projects: 'Proyectos',
    services: 'Servicios',
    contact: 'Contacto',
  },
  language: { label: 'ES / EN', switch: 'Cambiar idioma a inglés' },
  hero: {
    email: 'Escribir por correo',
    projects: 'Ver proyectos',
    networkAlt:
      'Diagrama de red de nodos conectados que representa sistemas e integraciones con IA',
  },
  services: { title: 'Servicios', exploreProjects: 'Explorar proyectos en detalle' },
  skills: { title: 'Habilidades' },
  contact: {
    title: 'Contacto',
    cta: '¿Tienes un proceso repetitivo que automatizar o una idea de aplicación web? Escríbeme.',
  },
  about: { title: 'Acerca de mí', howIWork: 'Cómo trabajo', workAreas: 'En qué trabajo' },
  experience: {
    title: 'Experiencia profesional',
    subtitle:
      'Trayectoria presencial en Panamá desarrollando servicios backend, automatizaciones con IA y servidores MCP.',
    current: 'Actual',
    activeAt: (company: string) => `Activo en ${company}`,
  },
  education: { title: 'Formación' },
  certifications: { title: 'Certificaciones' },
  projects: {
    title: 'Proyectos',
    subtitle:
      'Servidores MCP, APIs REST y servicios backend de código abierto. Explora la arquitectura de cada proyecto o revisa su repositorio en GitHub.',
    filterLabel: 'Filtrar proyectos por categoría',
    filterAll: 'Todos',
    count: (total: number): string => (total === 1 ? 'proyecto visible' : 'proyectos visibles'),
    preview: 'Vista previa',
    previewMode: (project: string) => `Modo de vista previa para ${project}`,
    demo: 'Demo / GIF',
    architecture: 'Arquitectura',
    architectureAlt: (project: string, steps: string) =>
      `Flujo de arquitectura de ${project}: ${steps}`,
    showDetails: 'Ver detalles técnicos',
    hideDetails: 'Ocultar detalles técnicos',
    quickView: 'Vista rápida',
    closeQuickView: 'Cerrar vista rápida',
    viewOnGitHub: 'Ver en GitHub',
  },
}

export type Messages = typeof es
