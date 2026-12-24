import { describe, expect, it } from 'vitest'
import { en } from './en'
import { es } from './es'

/**
 * TypeScript ya exige que exista cada traducción. Aquí se comprueba que no esté vacía, y que los
 * textos con parámetros devuelvan algo en los dos idiomas.
 */
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isBlank = (value: unknown) => typeof value !== 'string' || value.trim() === ''

/** Rutas de los textos de interfaz, como `nav.links.home`, con su valor. */
function entries(value: unknown, path = ''): [string, unknown][] {
  if (typeof value === 'function') return [[path, value('1', '2')]]
  if (!isRecord(value)) return [[path, value]]
  return Object.entries(value).flatMap(([key, child]) =>
    entries(child, path ? `${path}.${key}` : key),
  )
}

/** Datos con versión en español o inglés a los que les falta alguna de las dos. */
function untranslated(value: unknown, path: string): string[] {
  if (!isRecord(value)) return []
  if ('es' in value || 'en' in value) {
    return (['es', 'en'] as const)
      .filter((locale) => isBlank(value[locale]))
      .map((locale) => `${path}.${locale}`)
  }
  return Object.entries(value).flatMap(([key, child]) => untranslated(child, `${path}.${key}`))
}

describe('traducciones', () => {
  it('la interfaz tiene los mismos textos en español e inglés', () => {
    const keys = (messages: unknown) => entries(messages).map(([key]) => key)
    expect(keys(en).sort()).toEqual(keys(es).sort())
  })

  it.each([
    ['es', es],
    ['en', en],
  ])('la interfaz no tiene textos vacíos en %s', (_, messages) => {
    const blank = entries(messages).filter(([, text]) => isBlank(text))
    expect(blank.map(([key]) => key)).toEqual([])
  })

  it('el contenido está en los dos idiomas', () => {
    const files = import.meta.glob('../content/*.ts', { eager: true })
    expect(Object.keys(files).length).toBeGreaterThan(0)
    expect(Object.entries(files).flatMap(([file, data]) => untranslated(data, file))).toEqual([])
  })
})
