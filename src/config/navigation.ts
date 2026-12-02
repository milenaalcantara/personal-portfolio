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
    id: 'skills',
    label: 'Skills',
    href: '#skills',
  },
  {
    id: 'about',
    label: 'Sobre',
    href: '#about',
  },
  {
    id: 'projects',
    label: 'Projetos',
    href: '#projects',
  },
]