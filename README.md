# Portfolio de Brando Avila

Sitio personal en español e inglés, hecho con Vue 3, Vite, TypeScript y Tailwind CSS 4.

## Comandos

Requiere Node.js 26, la versión que usa Vercel. Se define en `engines.node` de `package.json` y
GitHub Actions la lee de ahí.

| Comando             | Qué hace                                      |
| ------------------- | --------------------------------------------- |
| `npm install`       | Instala las dependencias                      |
| `npm run dev`       | Servidor de desarrollo                        |
| `npm run build`     | Revisa los tipos y genera `dist/`             |
| `npm run preview`   | Sirve `dist/` para probarlo antes de publicar |
| `npm run test:unit` | Pruebas                                       |
| `npm run lint`      | Revisa y corrige el código                    |
| `npm run format`    | Da formato con Prettier                       |
| `npm run check`     | Las mismas comprobaciones que Vercel CI       |

## Estructura

```
design/        Diseño original de Stitch, solo como referencia
src/
  content/     La información del sitio: un archivo por tema, con sus dos idiomas
  i18n/        Textos de la interfaz: menús, botones y títulos
  types/       Forma que debe tener cada contenido
  config/      Menú de navegación
  router/      Páginas y sus direcciones
  seo/         Etiquetas para buscadores y redes sociales
  views/       Páginas: solo ordenan secciones
  features/    Secciones, agrupadas por página, con su lógica y sus pruebas
  components/  ui/ (piezas genéricas) y layout/ (cabecera, pie)
  styles/      theme.css contiene los colores, tamaños y tipografías
```

Las dependencias van en un solo sentido: `views → features → components`. Los
componentes de `ui/` no importan contenido ni funcionalidades; ESLint lo comprueba.

## Cómo agregar información

Edita el archivo de `src/content/` que corresponda. Cada texto lleva sus dos idiomas:
si falta uno, o falta un campo obligatorio, `npm run build` lo señala.

```ts
// src/content/certifications.ts
{
  title: 'Nombre del curso',
  issuer: 'Plataforma',
  date: { es: 'Enero 2027', en: 'January 2027' },
  url: 'https://…',
}
```

| Qué                    | Dónde                                                          |
| ---------------------- | -------------------------------------------------------------- |
| Proyecto               | `projects.ts`. `architecture`, `demo` y `badge` son opcionales |
| Empleo                 | `experience.ts`. `current: true` destaca el actual             |
| Estudios, certificados | `education.ts`, `certifications.ts`                            |
| Servicios, habilidades | `services.ts`, `workAreas.ts`, `skills.ts`                     |
| Datos personales       | `profile.ts`                                                   |
| Categoría de proyectos | `projectCategories.ts`. El botón de filtro aparece solo        |
| Icono nuevo            | `src/components/ui/icons.ts`                                   |

**Demo de un proyecto:** guarda la imagen o GIF en `public/demos/` y añade
`demo: { src: '/demos/archivo.gif', alt: { es: '…', en: '…' } }`. La pestaña aparece sola.

## Cómo agregar una sección

1. Añade su título en `src/i18n/es.ts` y `en.ts`.
2. Crea el componente en `src/features/<página>/`:

   ```vue
   <script setup lang="ts">
   import PageSection from '@/components/ui/PageSection.vue'
   import { useI18n } from '@/i18n/useI18n'

   const { t } = useI18n()
   </script>

   <template>
     <PageSection id="charlas" :title="t.talks.title" tone="raised">…</PageSection>
   </template>
   ```

3. Colócalo en la página, dentro de `src/views/`.
4. Si va en el menú, añade su texto a `nav.links` en `src/i18n/` y su entrada en
   `src/config/navigation.ts`.

## Cómo agregar una página

1. Crea la vista en `src/views/`.
2. Añade su nombre a `RouteName` y su ruta a `pages` en `src/router/routes.ts`.
3. Añade su título y descripción a `pages` en `src/i18n/es.ts` y `en.ts`.
4. Si va en el menú, añade su texto a `nav.links` en `src/i18n/` y su entrada en
   `src/config/navigation.ts`.

El HTML estático y el sitemap se generan solos a partir de `pages`.

## Buscadores y redes sociales

`npm run build` genera el HTML en español de cada página (`scripts/prerender.mjs`), con su título,
descripción, URL canónica e imagen para compartir, además de `sitemap.xml`, `robots.txt` y
`404.html`. El código de las páginas también se ejecuta en Node.js: usa `window` y `document` solo
en eventos, `onMounted` o efectos con `flush: 'post'`.

- **Cambio de dominio:** edita `SITE_URL` en `src/config/site.ts`.
- **Imagen para compartir:** edita `scripts/social-image.html`, captúrala a 1200 × 630 y guárdala
  en `public/og.png`.

## Comprobaciones en GitHub

`.github/workflows/ci.yml` revisa cada pull request y cada push a `main`:

| Comprobación     | Falla si                                                       | En local                             |
| ---------------- | -------------------------------------------------------------- | ------------------------------------ |
| Formato y ESLint | Hay código sin formato, errores o texto fijo en un componente  | `npm run check:format`, `check:lint` |
| Traducciones     | Falta un texto en español o inglés, o está vacío               | `npm run check:i18n`                 |
| SEO              | Una página no tiene título, descripción, URL canónica o imagen | `npm run build`, `check:seo`         |
| Pruebas          | Falla alguna prueba                                            | `npm test`                           |

## Publicación en Vercel

`vercel.json` ya define la compilación, la caché y las direcciones sin `.html`. Las que no existen
responden con `404.html`. No hacen falta variables de entorno.

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio de GitHub.
2. Deja los valores detectados y pulsa **Deploy**.

Desde entonces, cada push a `main` publica el sitio y cada pull request genera una vista previa.

**Vercel CI** ejecuta en cada push las tareas con la etiqueta `ci` de `turbo.json`: pruebas, tipos,
lint y formato. Solo revisan, no modifican archivos. El build no está incluido porque Vercel ya lo
hace al desplegar.
