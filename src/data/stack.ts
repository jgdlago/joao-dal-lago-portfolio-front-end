import type { StackGroup } from '@/types/portfolio'

export const stackGroups: StackGroup[] = [
  {
    title: { 'pt-BR': 'Back-end', en: 'Back-end' },
    items: ['Laravel', 'PHP', 'Java', 'Oracle ATG', 'REST APIs'],
  },
  {
    title: { 'pt-BR': 'Banco de dados', en: 'Databases' },
    items: ['PostgreSQL', 'Oracle', 'SQL', 'Modelagem relacional'],
  },
  {
    title: { 'pt-BR': 'Front-end', en: 'Front-end' },
    items: ['Vue.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
  },
  {
    title: { 'pt-BR': 'Mobile / Game', en: 'Mobile / Game' },
    items: ['Flutter', 'Flame', 'Dart'],
  },
  {
    title: { 'pt-BR': 'DevOps & Ambiente', en: 'DevOps & Environment' },
    items: ['Docker', 'Linux', 'WSL', 'Git', 'GitHub', 'Vercel'],
  },
  {
    title: { 'pt-BR': 'Arquitetura & Qualidade', en: 'Architecture & Quality' },
    items: ['Clean Code', 'APIs', 'Integrações', 'Debugging', 'Observabilidade'],
  },
]
