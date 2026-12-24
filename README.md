# Portfolio de Brando Avila

Sitio personal en español e inglés, hecho con Vue 3, Vite, TypeScript y Tailwind CSS 4.

## Comandos

Requiere Node.js 22.18 o superior.

| Comando             | Qué hace                                      |
| ------------------- | --------------------------------------------- |
| `npm install`       | Instala las dependencias                      |
| `npm run dev`       | Servidor de desarrollo                        |
| `npm run build`     | Revisa los tipos y genera `dist/`             |
| `npm run preview`   | Sirve `dist/` para probarlo antes de publicar |
| `npm run test:unit` | Pruebas                                       |
| `npm run lint`      | Revisa y corrige el código                    |
| `npm run format`    | Da formato con Prettier                       |

## Estructura

```
design/        Diseño original de Stitch, solo como referencia
src/
  content/     La información del sitio: un archivo por tema, con sus dos idiomas
  i18n/        Textos de la interfaz: menús, botones y títulos
  types/       Forma que debe tener cada contenido
  config/      Menú de navegación
  router/      Páginas y sus direcciones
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
4. Si va en el menú, añade su entrada en `src/config/navigation.ts`.

## Cómo agregar una página

1. Crea la vista en `src/views/`.
2. Añade su nombre a `RouteName` y su ruta en `src/router/routes.ts`.
3. Si va en el menú, añádela a `src/config/navigation.ts`.

## Publicación en Vercel

`vercel.json` ya define la compilación, la caché y la redirección de rutas a `index.html`, para que
`/proyectos` funcione al abrirla directamente. No hacen falta variables de entorno.

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio de GitHub.
2. Deja los valores detectados y pulsa **Deploy**.

Desde entonces, cada push a `main` publica el sitio y cada pull request genera una vista previa.
