import {
  faCode,
  faGraduationCap,
  faLayerGroup,
  faHeart,
} from '@fortawesome/free-solid-svg-icons'

import type { AboutContent } from '@/models/about'

export const aboutContent: AboutContent = {
  eyebrow: 'Sobre mim',

  title: 'Olá, eu sou a Milena.',

  paragraphs: [
    'Sou desenvolvedora de software com experiência em desenvolvimento iOS, mobile e front-end web, apaixonada por transformar ideias em soluções digitais acessíveis, intuitivas e de qualidade.',

    'Minha trajetória combina desenvolvimento de software, arquitetura, experiência do usuário e mentoria. Como alumni da Apple Developer Academy, acredito no aprendizado contínuo, na colaboração e na tecnologia como ferramenta de transformação.',

    'Além do código, encontro na costura e no crochê outras formas de exercer minha criatividade, atenção aos detalhes e capacidade de transformar ideias em algo concreto.',
  ],

  highlights: [
    {
      id: 'experience',
      title: 'Desde 2021',
      description: 'Construindo soluções digitais',
      icon: faCode,
    },
    {
      id: 'education',
      title: 'Alumni',
      description: 'Apple Developer Academy',
      icon: faGraduationCap,
    },
    {
      id: 'projects',
      title: '+10 projetos',
      description: 'Desenvolvimento de produtos digitais',
      icon: faLayerGroup,
    },
    {
      id: 'creativity',
      title: 'Tech & Crafts',
      description: 'Tecnologia e criatividade',
      icon: faHeart,
    },
  ],
}
