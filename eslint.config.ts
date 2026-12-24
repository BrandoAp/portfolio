import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Rule } from 'eslint'
import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginVitest from '@vitest/eslint-plugin'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

/** Extensiones con código que revisa ESLint. */
const codeFiles = '*.{vue,ts,mts,tsx}'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))

/** Por qué no se admite la importación, o nada si es correcta. Rutas relativas a src/, en partes. */
function boundaryError([layer, group]: string[], [target, targetGroup]: string[]) {
  if (layer === 'features' && target === 'features' && targetGroup !== group) {
    return 'Una feature no importa de otra: mueve lo común a components/ o a otra carpeta de src/.'
  }
  if (layer === 'components' && (target === 'features' || target === 'views')) {
    return `components/ no importa de ${target}/: recibe lo que necesite por props o slots.`
  }
  if (layer === 'components' && group === 'ui' && target === 'content') {
    return 'components/ui/ no importa contenido: recíbelo por props.'
  }
}

/**
 * Límites entre capas. Es una regla propia porque no-restricted-imports compara el texto de la
 * ruta: no sabe a qué carpeta lleva un `../..` ni revisa `import()`.
 */
const layerBoundaries: Rule.RuleModule = {
  meta: { type: 'problem', schema: [] },
  create(context) {
    const inSrc = (path: string) => relative(srcDir, path).split(sep)

    const check = (node: Rule.Node, source: unknown) => {
      if (typeof source !== 'string' || !/^(@|\.{1,2})(\/|$)/.test(source)) return
      const path = source.startsWith('@')
        ? resolve(srcDir, `.${source.slice(1)}`)
        : resolve(dirname(context.filename), source)
      const message = boundaryError(inSrc(context.filename), inSrc(path))
      if (message) context.report({ node, message })
    }

    return {
      ImportDeclaration: (node) => check(node, node.source.value),
      ExportNamedDeclaration: (node) => check(node, node.source?.value),
      ExportAllDeclaration: (node) => check(node, node.source.value),
      ImportExpression: (node) => {
        const { source } = node
        if (source.type === 'Literal') check(node, source.value)
        // Plantilla sin variables: import(`@/views/HomeView.vue`).
        if (source.type === 'TemplateLiteral' && source.quasis.length === 1) {
          check(node, source.quasis[0]?.value.cooked)
        }
      },
      // Tipos escritos como import('…').Tipo, propios de TypeScript.
      TSImportType: (node: Rule.Node) =>
        check(node, (node as unknown as { source: { value: unknown } }).source.value),
    }
  },
}

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: [`**/${codeFiles}`],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**', 'design/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/*.spec.ts'],
  },

  // Todo texto visible sale de i18n/ o content/. Solo se admiten nombres propios, siglas y signos.
  {
    name: 'app/translated-text',
    files: ['src/**/*.vue'],
    rules: {
      'vue/no-bare-strings-in-template': [
        'error',
        {
          allowlist: ['GitHub', 'LinkedIn', 'Claude Code', 'MCP', 'API', 'ERP', '·', '/', '|'],
        },
      ],
    },
  },

  // Las dependencias van en un solo sentido: views → features → components.
  {
    name: 'app/layer-boundaries',
    files: [`src/{components,features}/**/${codeFiles}`],
    plugins: { app: { rules: { 'layer-boundaries': layerBoundaries } } },
    rules: { 'app/layer-boundaries': 'error' },
  },

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  skipFormatting,
)
