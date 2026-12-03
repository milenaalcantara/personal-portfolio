import type { SocialLink } from '@/models/socialLink'

import {
  faGithub,
  faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons'

import {
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons'

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/milimaalc/',
    icon: faLinkedinIn,
    external: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/milenaalcantara',
    icon: faGithub,
    external: true,
  },
  {
    id: 'email',
    name: 'E-mail',
    url: 'mailto:milimaalc.dev@gmail.com',
    icon: faEnvelope,
    external: false,
  },
]
