export interface ServiceItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  highlighted?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  url: string;
  image: string;
  fallbackImage: string;
  surfaceClass: string;
  badgeBgClass: string;
  textColorClass: string;
  linkAccentClass: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export interface NavLink {
  label: string;
  href: string;
  index: string;
}

export const NAV_LINKS: NavLink[] = [
  { index: '01', label: 'HOME', href: '#hero' },
  { index: '02', label: 'ABOUT', href: '#about' },
  { index: '03', label: 'SERVICES', href: '#services' },
  { index: '04', label: 'WORK', href: '#work' },
  { index: '05', label: 'PROCESS', href: '#process' },
  { index: '06', label: 'CONTACT', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    tag: '01 — DESIGN',
    title: 'WEBSITE DESIGN',
    description: 'Experimental editorial compositions and bespoke visual systems.',
    deliverables: ['Art Direction', 'Design Systems', 'Editorial Grids'],
  },
  {
    number: '02',
    tag: '02 — ENGINEERING',
    title: 'WEBSITE DEVELOPMENT',
    description: 'Performance-conscious front-end and headless architectures.',
    deliverables: ['TypeScript & React', 'Headless CMS', 'Core Web Vitals'],
  },
  {
    number: '03',
    tag: '03 — COMMERCE',
    title: 'E-COMMERCE EXPERIENCES',
    description: 'Luxury storefronts where storytelling meets frictionless checkout.',
    deliverables: ['Custom Storefronts', 'Lookbook Flows', 'High-Conversion UX'],
    highlighted: true,
  },
  {
    number: '04',
    tag: '04 — SPATIAL WEB',
    title: '3D & INTERACTIVE EXPERIENCES',
    description: 'Dimensional portals, WebGL environments, and real-time shaders.',
    deliverables: ['Three.js & WebGL', 'Custom GLSL Shaders', 'Interactive Portals'],
  },
  {
    number: '05',
    tag: '05 — CHOREOGRAPHY',
    title: 'MOTION & DIGITAL EXPERIENCES',
    description: 'Scroll perspective shifts and refined physical transitions.',
    deliverables: ['Scroll Choreography', 'Page Transitions', 'Micro-Interactions'],
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'velora',
    number: '01',
    name: 'VELORA',
    category: 'Fashion Website Demo',
    description:
      'A contemporary fashion website concept focused on brand presentation, curated fashion collections and an elegant digital storefront.',
    url: 'https://velorafashionshow.netlify.app/',
    image: '/images/velora.png',
    fallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtxRFJm6v0MgmT1_HY41HOGxMRRGoA_f5XMgplzUGA9PaKlHLKutelYC3yMMlk-wptYaTptXymF4eqDt2eCKXBUdlDsUKj6eDdFy6p7FjF42faNdKxI7o7luL2sc_DI2PHVvnc3n34blc9QnpUrKk6sFH608RH9-5GNt3Al61bSM3opBdIrGsoVcfYd0FVjpGIKna5N7wvL9gCPlVN5RXTsr1c9f7MRt4bX_VTanb1kSugfOOGTTqcdxPCXoccDzgvgg',
    surfaceClass: 'bg-surface-container-low',
    badgeBgClass: 'bg-graphite-teal',
    textColorClass: 'text-ice-silver',
    linkAccentClass: 'text-ice-white border-primary hover:text-primary',
  },
  {
    id: 'finora-nexo',
    number: '02',
    name: 'FINORA NEXO',
    category: 'Business Website Demo',
    description:
      'A modern business-focused digital website concept with a professional visual presentation.',
    url: 'https://finoranexo.netlify.app/',
    image: '/images/finora-nexo.png',
    fallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrC00M4kHrkhObc2z6v74p3V2NCpXkDw0-E193xz89ekEGVYcY0tGGrXHkTG8tIr9GP5zZODC9hoc2LAiFk0s7HQMGjjl0WXDqWkB_gFOPgxRWFjSWxHD6XrEk0JqkHqJgy5ken3fZhU5psw_QzLQwj4jG7gPoTHcD2Bsej5bf0_4OE2COwhSkGX3RGONbqwHcn2C1L00bk_u2q7q8xg6enQpyFwCTqhLhOgrrUB3OKtZB9kPoLlpFnhxmj38xpPsxxJ',
    surfaceClass: 'bg-graphite-teal',
    badgeBgClass: 'bg-midnight-black',
    textColorClass: 'text-ice-white',
    linkAccentClass: 'text-ice-white border-ice-white hover:text-primary hover:border-primary',
  },
  {
    id: 'urban-threads',
    number: '03',
    name: 'URBAN THREADS',
    category: 'Fashion E-commerce Demo',
    description:
      "A contemporary fashion e-commerce website demo showcasing a clothing brand's digital storefront and shopping experience.",
    url: 'https://urban-threads-studio-demo.vercel.app/',
    image: '/images/urban-threads.png',
    fallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMR0UUuWc4t61g0_IVRmLT2lKhPVETpmxZViOvvXHqC76dLn8sz9Q7ib99ljF7Nj11QV_mkZuj1wclGYlz43rrUrVJiJbKxRnTzf_32NWHrA8_7EJFkAoBX9JGkhG4yi92PWoGsTcdOqv54DxS97SJhKu9GGqx2ahPEfDnvR4cQTvxgkkFVDDKGmXVh33gc-ysdOdHTw8Wl6G57KiZzfbiOT9hiydMoZL0QhPJ_w0-fBg6ThjllqgUCUd7gHtF-9yw6LeiiyU0NsQ',
    surfaceClass: 'bg-midnight-black',
    badgeBgClass: 'bg-graphite-teal',
    textColorClass: 'text-ice-silver',
    linkAccentClass: 'text-primary border-primary hover:text-ice-white hover:border-ice-white',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: '01 — DISCOVER',
    description: 'Mapping brand positioning, audience intent, and architectural scope.',
    focus: 'Direction & Scope',
  },
  {
    number: '02',
    title: '02 — DESIGN',
    description: 'Experimental typography, 3D material studies, and interactive prototypes.',
    focus: 'Identity & Spatial Systems',
  },
  {
    number: '03',
    title: '03 — DEVELOP',
    description: 'Production engineering, storefronts, and WebGL motion choreography.',
    focus: 'WebGL & Full-Stack Build',
  },
  {
    number: '04',
    title: '04 — DELIVER',
    description: 'Cross-device verification and seamless deployment into a resilient flagship.',
    focus: 'Performance & Launch',
  },
];

export const STUDIO_MEDIA = {
  portalPoster:
    'https://lh3.googleusercontent.com/aida/ALJJyrCb_B-78bcsN_XZj93EKlCcskxGgqljSixGkvpHyQbhfT83Ldo7tG13zDv7zVu6ZRjbJDRKJukeOQkc8UBMUe8HBAQVtUq2HcvYXcPtdlb6FpT0cN9xGmY9pGQ_ToZJfoM_pDU-bCXe0loFuEkA-k6JlLfLAADXpOkec-nzANzP6xMqN6w4Phcv1bwSVl8MPbZFYM6Cqhiolie30i5pML3vo_kgE7bfLaOnYz7um7LSWhmmljsR049yfeIVWWa_',
  heroSculpture:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-aKpN1BnC-HlspIYTgwAsHhkRok84NcBmK7DGkcNeHECtDk4jWHMk2RQX17InQdeoetPpiiu62adVl5fXblKXzV7HkaJYA_RZBFTVPjHRcwV0GTpyJOOJNQuo2U1VOJWJGRmJ7qY8ypcLohOLvW9-DUES9O8GKVyb9u4y0ncmgoI0Y9EkfHoZWy556etVV4yoeM8O0g_TV1oezCMmn-kP9GWz6u2KIE3H7Md_k2-o7jVpsaIl-Or_QVC5csSmUCM',
  aboutCraft:
    'https://lh3.googleusercontent.com/aida/ALJJyrBc6hsfR39Rcucl59wBsNwdE6iI4eyCmarN9-IReAI80dyTBSbmLDmDsewq4l08JGDzzfUBCR1tQ-UYKcWeavqk70mBB09l4_j3zyTV5dWNH4u7XDMBlBdvC85r3iXp8LmPXumCmWaWdpZMU5Nf8SlSXYHbnuV8rbxonU2-teKvIzlvjToC6JAW-gRwoTSSSh5UBXru1SPPWd3qUhkKV-6T4Yt_sKlS9P1NjBaW-afF0nUPMtihWGzueQdx7g',
  contactRibbon:
    'https://lh3.googleusercontent.com/aida/ALJJyrCbx-dMqDPDN-box0ii5kd53f9c_TkoGkKUAlpbNTa3JpTb78jW6EaZEisKDQX2OE8ABKOuUBEvst3drdDht3H8Z8me7q3u3e22Cz50gWCsmA9py0h9k9mx-9oWcPio05BSX7snSgmF4dBRs_cwBZZgRz9WWcpQN3CYrcGtT-RGwBTbCF1ucFPfX9uiH5_IGYpTbY2fhcvwgDujsrsZe5MqOiq0lUkre9gRT9tzka2JkMMcsFNPneZlhY7X1QpwIwCF7Q',
};

export const STUDIO_EMAIL = 'nexorastudio27410@gmail.com';
