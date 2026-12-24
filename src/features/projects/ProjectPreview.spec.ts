import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Project } from '@/types/content'
import { projects } from '@/content/projects'
import ProjectPreview from './ProjectPreview.vue'

const base = projects[0] as Project
const demo = { src: '/demo.gif', alt: { es: 'Demostración', en: 'Demo' } }

describe('ProjectPreview', () => {
  it('sin demo muestra el diagrama y ninguna pestaña', () => {
    const wrapper = mount(ProjectPreview, { props: { project: { ...base, demo: undefined } } })
    expect(wrapper.findAll('button')).toHaveLength(0)
    expect(wrapper.find('svg[role="img"]').exists()).toBe(true)
  })

  it('con demo muestra las pestañas y permite cambiar al diagrama', async () => {
    const wrapper = mount(ProjectPreview, { props: { project: { ...base, demo } } })
    expect(wrapper.find('img').attributes('alt')).toBe('Demostración')

    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('svg[role="img"]').exists()).toBe(true)
  })
})
