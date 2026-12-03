import type { Project } from '@/models/project'

import auralizeImage from '@/assets/images/auralize.svg'
import homeroImage from '@/assets/images/homero.svg'
import fiveSensesImage from '@/assets/images/five-senses.svg'
import multilaserImage from '@/assets/images/multi.svg'
import quietImage from '@/assets/images/quiet.svg'

export const projects: readonly Project[] = [
  {
    id: 'auralize',
    title: 'Auralize',
    description:
      'Solução de acústica virtual que permite simular ambientes sonoros em projetos arquitetônicos.',
    contribution:
      'Desenvolvimento de interfaces web e aplicações iOS, integração com APIs e implementação de funcionalidades relacionadas à experiência sonora.',
    category: 'multiplatform',
    context: 'professional',
    technologies: [
      'Swift',
      'UIKit',
      'SwiftUI',
      'AVFoundation',
      'Core Data',
      'React.js',
      'MVVM',
    ],
    image: {
      src: auralizeImage,
      alt: 'Interfaces do projeto Auralize',
    },
    links: [
      {
        type: 'website',
        url: 'https://www.auralize.com.br/',
      },
    ],
    featured: true,
  },
  {
    id: 'homero',
    title: 'Homero',
    description:
      'Plataforma educacional com experiências de aprendizagem personalizadas para cada estudante.',
    contribution:
      'Desenvolvimento de funcionalidades educacionais, interfaces de aulas, acompanhamento de progresso, questionários e componentes reutilizáveis.',
    category: 'frontend',
    context: 'professional',
    technologies: [
      'Vue.js',
      'TypeScript',
      'Pinia',
      'PrimeVue',
      'Axios',
      'Azure DevOps',
    ],
    image: {
      src: homeroImage,
      alt: 'Interfaces da plataforma educacional Homero',
    },
    links: [
      {
        type: 'website',
        url: 'https://homero.app.br/',
      },
    ],
    featured: true,
  },
  {
    id: 'five-senses',
    title: 'Five Senses',
    description:
      'Aplicativo de bem-estar inspirado na técnica de concentração plena 5-4-3-2-1.',
    contribution:
      'Participação na pesquisa, validação com usuários, desenvolvimento e publicação de uma experiência integrada ao ecossistema Apple.',
    category: 'ios',
    context: 'academic',
    technologies: [
      'Swift',
      'iOS',
      'iPadOS',
      'watchOS',
      'CBL',
    ],
    image: {
      src: fiveSensesImage,
      alt: 'Interfaces do aplicativo Five Senses',
    },
    links: [
      {
        type: 'github',
        url: 'https://github.com/milenaalcantara/FiveSenses',
      },
    ],
    featured: true,
  },
  {
    id: 'multilaser',
    title: 'Multilaser',
    description:
      'Portal de suporte ao consumidor com acesso a manuais, drivers, soluções e serviços de assistência técnica.',
    contribution:
      'Desenvolvimento front-end de funcionalidades e interfaces voltadas ao atendimento e suporte ao consumidor.',
    category: 'frontend',
    context: 'professional',
    technologies: [
      'Front-end',
      'GitLab',
      'Scrum',
    ],
    image: {
      src: multilaserImage,
      alt: 'Interface do portal de suporte do Grupo Multi',
    },
    links: [
      {
        type: 'website',
        url: 'https://suporte.grupomulti.com.br/',
      },
    ],
    featured: false,
  },
  {
    id: 'quiet',
    title: 'Quiet',
    description:
      'Experiência sensorial interativa que utiliza sons naturais para proporcionar momentos de relaxamento.',
    contribution:
      'Desenvolvimento de interações sonoras, animações e recursos de acessibilidade para uma experiência imersiva.',
    category: 'ios',
    context: 'academic',
    technologies: [
      'Swift',
      'VoiceOver',
      'Haptics',
      'Accessibility',
    ],
    image: {
      src: quietImage,
      alt: 'Interface da experiência sensorial Quiet',
    },
    links: [
      {
        type: 'github',
        url: 'https://github.com/milenaalcantara/Quiet',
      },
    ],
    featured: false,
  },
]
