import type { ContactChannel } from '@/types/portfolio'

const whatsappMessage = encodeURIComponent('Olá, João! Vi seu portfolio e gostaria de conversar.')

export const resumePath = '/files/joao-dal-lago-cv.pdf'

export const contactChannels: ContactChannel[] = [
  {
    kind: 'email',
    labelKey: 'contact.channels.email',
    value: 'joaogabrieldallago@hotmail.com',
    href: 'mailto:joaogabrieldallago@hotmail.com',
  },
  {
    kind: 'whatsapp',
    labelKey: 'contact.channels.whatsapp',
    value: '(54) 99708 9779',
    href: `https://wa.me/5554997089779?text=${whatsappMessage}`,
    isExternal: true,
  },
  {
    kind: 'instagram',
    labelKey: 'contact.channels.instagram',
    value: '@joao_dallago',
    href: 'https://instagram.com/joao_dallago',
    isExternal: true,
  },
  {
    kind: 'linkedin',
    labelKey: 'contact.channels.linkedin',
    value: 'linkedin.com/in/joao-gabriel-dal-lago',
    href: 'https://www.linkedin.com/in/joao-gabriel-dal-lago/',
    isExternal: true,
  },
  {
    kind: 'github',
    labelKey: 'contact.channels.github',
    value: 'github.com/jgdlago',
    href: 'https://github.com/jgdlago',
    isExternal: true,
  },
  {
    kind: 'resume',
    labelKey: 'contact.channels.resume',
    value: 'joao-dal-lago-cv.pdf',
    href: resumePath,
  },
]
