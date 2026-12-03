import type { Experience } from '@/models/experience'

export const experiences: readonly Experience[] = [
  {
    id: 'fractal',
    company: 'Fractal',
    role: 'iOS Developer',
    period: {
      start: '2026-01',
      end: '2026-07',
    },
    description:
      'Desenvolvimento e manutenção de aplicações iOS white label, implementação de novas funcionalidades, correção de bugs, refatorações, testes unitários, revisão de código e publicação de aplicativos.',
    technologies: [
      'Swift',
      'UIKit',
      'SwiftUI',
      'Combine',
      'Async/Await',
      'MVVM',
      'MVVM-C',
      'VIPER',
      'Clean Architecture',
      'XCTest',
      'Fastlane',
      'CI/CD',
    ],
  },
  {
    id: 'academy-mentor',
    company: 'Apple Developer Academy',
    role: 'Mentora Jr. de Programação',
    period: {
      start: '2025-03',
      end: '2025-12',
    },
    description:
      'Mentoria técnica em desenvolvimento iOS, acompanhamento de projetos, orientação em boas práticas de programação e apoio na construção e validação de produtos digitais.',
    technologies: [
      'Swift',
      'SwiftUI',
      'UIKit',
      'CBL',
      'Mentoria',
    ],
  },
  {
    id: 'irede-mentor',
    company: 'iRede — Residência Tecnológica',
    role: 'Mentora de Desenvolvimento Web',
    period: {
      start: '2024-07',
      end: '2024-12',
    },
    description:
      'Acompanhamento técnico de seis alunos, orientação em fundamentos de desenvolvimento web, versionamento de código e construção colaborativa de projetos.',
    technologies: [
      'JavaScript',
      'HTML',
      'CSS',
      'Vue.js',
      'Git',
      'Mentoria',
    ],
  },
  {
    id: 'irede-frontend',
    company: 'iRede',
    role: 'Front-end Developer',
    period: {
      start: '2024-04',
      end: '2025-02',
    },
    description:
      'Desenvolvimento de plataformas educacionais e de suporte, implementação de funcionalidades, criação de componentes reutilizáveis, integração com APIs e colaboração em equipes ágeis.',
    technologies: [
      'Vue.js',
      'TypeScript',
      'Pinia',
      'PrimeVue',
      'REST APIs',
      'Azure DevOps',
      'Scrum',
    ],
  },
  {
    id: 'programming-monitor',
    company: 'Monitoria de Programação',
    role: 'Monitora de Programação',
    period: {
      start: '2024-02',
      end: '2024-04',
    },
    description:
      'Acompanhamento de estudantes iniciantes, apoio na resolução de problemas de programação e orientação no desenvolvimento do raciocínio lógico.',
    technologies: [
      'Lógica de programação',
      'Mentoria',
    ],
  },
  {
    id: 'lds',
    company: 'LDS — Pesquisa, Desenvolvimento e Inovação',
    role: 'Full Stack Developer',
    period: {
      start: '2021-09',
      end: '2023-04',
    },
    description:
      'Desenvolvimento de interfaces web, dashboards e integração com APIs em projetos de pesquisa, desenvolvimento e inovação.',
    technologies: [
      'React.js',
      'JavaScript',
      'REST APIs',
      'Dashboards',
    ],
  },
  {
    id: 'ifce',
    company: 'IFCE — Campus Maracanaú',
    role: 'Front-end Developer',
    period: {
      start: '2021-06',
      end: '2022-02',
    },
    description:
      'Desenvolvimento de interfaces web voltadas à visualização e apresentação de dados.',
    technologies: [
      'React.js',
      'JavaScript',
      'Dashboards',
    ],
  },
]