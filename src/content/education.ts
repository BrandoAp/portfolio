import type { Education } from '@/types/content'

export const education: readonly Education[] = [
  {
    title: {
      es: 'Licenciatura en Desarrollo y Gestión de Software',
      en: 'B.S. in Software Development and Management',
    },
    institution: 'Universidad Tecnológica de Panamá (UTP)',
    period: {
      es: 'Marzo 2023 – diciembre 2027 (en curso)',
      en: 'March 2023 – December 2027 (in progress)',
    },
    current: true,
  },
  {
    title: {
      es: 'Bachillerato en Tecnología Informática',
      en: 'High School Diploma in Computer Technology',
    },
    institution: 'Instituto Comercial Panamá',
    period: { es: 'Marzo 2020 – diciembre 2022', en: 'March 2020 – December 2022' },
  },
]
