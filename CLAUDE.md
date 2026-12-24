# CLAUDE.md

Portfolio bilingüe (es/en) de Brando Avila: SPA con Vue 3, Vite, TypeScript y Tailwind CSS 4.
La estructura y las guías para agregar contenido, secciones y páginas están en `README.md`;
mantenlo al día si cambias alguno de esos flujos.

## Comandos

```sh
npm run dev                                   # servidor en http://localhost:5173
npx vitest run                                # todas las pruebas, una vez (test:unit queda en modo watch)
npx vitest run src/i18n/useI18n.spec.ts       # un solo archivo
npm run type-check
npm run lint                                  # oxlint + eslint; modifica archivos (--fix)
npm run format                                # prettier sobre todo el proyecto
npm run check:i18n                            # traducciones completas
npm run check:seo                             # SEO del HTML publicado; requiere build
npm run build                                 # type-check + build + HTML estático
```

Antes de dar un cambio por terminado: pruebas, `lint` y `build` sin errores.

## Arquitectura

- **Dependencias en un solo sentido:** `views → features → components`. Una feature no importa de
  otra, `components/` no importa features ni vistas y `components/ui/` tampoco importa contenido. ESLint
  lo comprueba con la regla propia `app/layer-boundaries`, también en rutas relativas e `import()`.
- **`views/`** solo ordena secciones; la lógica y el marcado van en `features/`.
- **`content/` y `i18n/` son distintos:** los datos (proyectos, empleos, perfil) van en `content/`
  como `Localized` (`{ es, en }`) y se leen con `localize()`. Los textos de interfaz van en
  `i18n/es.ts` y `en.ts` y se leen con `t`. `es.ts` define el tipo que `en.ts` debe cumplir.
- **Nada de texto visible fijo en los componentes**, incluidos `aria-label` y `alt` (ESLint lo
  comprueba). Excepción: nombres propios (GitHub, Claude Code), en la lista de `eslint.config.ts`.
- **`useI18n()`** es un composable propio con estado compartido, no la librería `vue-i18n`.
- **HTML estático:** el build genera cada página con `scripts/prerender.mjs` y `entry-server.ts`. Los
  componentes se ejecutan también en Node: nada de `window` ni `document` durante el `setup`.
- **Rutas y menú:** una página nueva necesita su nombre en `RouteName` y su ruta en `pages`
  (`router/routes.ts`), y su título y descripción en `pages` de `i18n/`; el menú
  sale de `config/navigation.ts`. Las URL y anclas están en español (`/acerca`, `#servicios`).

## Estilos

- Los tokens están en `src/styles/theme.css` (`@theme`). No hay `tailwind.config.js` activo: el de
  `design/` es solo referencia.
- Usa los tokens (`text-ink-primary`, `p-gutter-md`, `text-title-lg`), no colores ni tamaños sueltos.
  En SVG, `fill-*` y `stroke-*`.
- Los nombres `navy-*` y `dark-*` vienen de Stitch y no describen el color: la paleta es beige y
  negro, y no hay modo oscuro.
- `ink-primary` es el negro de textos, trazos y bordes destacados; `dark-primary`, el fondo de los
  controles rellenos, siempre con `dark-on-primary` encima.
- Controles interactivos: utilidades `focus-ring` y `transition-state`.
- Iconos: se registran en `components/ui/icons.ts` y se usan con `AppIcon`.
- Tono visual sobrio: sin sombras marcadas, degradados ni animaciones en bucle.

## Convenciones

- `<script setup lang="ts">`, props y eventos tipados, alias `@/`. Sin punto y coma, comillas simples.
- Código en inglés; comentarios, pruebas y documentación en español. Comenta el porqué, no el qué.
- Pruebas junto al archivo que prueban (`*.spec.ts`), centradas en comportamiento. jsdom no abre
  `<dialog>`: ver el sustituto en `ProjectShowcase.spec.ts`.
- Reutiliza `BaseButton`, `BaseCard`, `PageSection`, `TechBadge` y `BulletList` antes de crear otros.

## Cuidado con

- `design/` es la referencia de Stitch: no se edita ni forma parte del build.
- El contenido describe la trayectoria real de Brando. No inventes datos, fechas, métricas ni
  enlaces; si falta algo, pregunta.
- En `ProjectPreview`, las pestañas aparecen solo si el proyecto tiene `demo` y `architecture`.
  No añadas marcadores de posición visibles.
