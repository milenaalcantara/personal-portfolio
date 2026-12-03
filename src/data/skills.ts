import type { SkillGroup } from '@/models/skill'

import {
  faCode,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons'

import {
  faApple,
} from '@fortawesome/free-brands-svg-icons'

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'ios-mobile',
    title: 'iOS & Mobile',
    description:
      'Desenvolvimento de aplicações nativas para o ecossistema Apple.',
    icon: faApple,
    skills: [
      { id: 'swift', name: 'Swift' },
      { id: 'uikit', name: 'UIKit' },
      { id: 'swiftui', name: 'SwiftUI' },
      { id: 'combine', name: 'Combine' },
      { id: 'async-await', name: 'Async/Await' },
      { id: 'viewcode', name: 'ViewCode' },
      { id: 'avfoundation', name: 'AVFoundation' },
      { id: 'core-data', name: 'Core Data' },
    ],
  },
  {
    id: 'frontend-web',
    title: 'Front-end Web',
    description:
      'Construção de interfaces responsivas, acessíveis e reutilizáveis.',
    icon: faCode,
    skills: [
      { id: 'javascript', name: 'JavaScript' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'vue', name: 'Vue.js' },
      { id: 'react', name: 'React.js' },
      { id: 'html', name: 'HTML5' },
      { id: 'css', name: 'CSS3' },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'pinia', name: 'Pinia' },
    ],
  },
  {
    id: 'software-engineering',
    title: 'Engenharia de Software',
    description:
      'Arquitetura, qualidade e boas práticas de desenvolvimento.',
    icon: faLayerGroup,
    skills: [
      {
        id: 'clean-architecture',
        name: 'Clean Architecture',
      },
      { id: 'mvvm', name: 'MVVM' },
      { id: 'mvvm-c', name: 'MVVM-C' },
      { id: 'viper', name: 'VIPER' },
      { id: 'rest-api', name: 'REST APIs' },
      { id: 'xctest', name: 'XCTest' },
      { id: 'vitest', name: 'Vitest' },
      { id: 'git', name: 'Git' },
      { id: 'ci-cd', name: 'CI/CD' },
      { id: 'fastlane', name: 'Fastlane' },
      { id: 'scrum', name: 'Scrum' },
    ],
  },
]
