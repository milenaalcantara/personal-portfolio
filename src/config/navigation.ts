interface NavigationItem {
  id: string
  label: string
  href: `#${string}`
}

export const navigationItems: readonly NavigationItem[] = [
  {
    id: 'home',
    label: 'Início',
    href: '#home',
  },
  {
    id: 'about',
    label: 'Sobre',
    href: '#about',
  },
  {
    id: 'experience',
    label: 'Experiência',
    href: '#experience',
  },
  {
    id: 'projects',
    label: 'Projetos',
    href: '#projects',
  },
  {
    id: 'skills',
    label: 'Competências',
    href: '#skills',
  },
  {
    id: 'contact',
    label: 'Contato',
    href: '#contact',
  },
]