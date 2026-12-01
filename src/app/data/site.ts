export type Lang = 'fr' | 'en' | 'de';

export type L = Record<Lang, string>;

export type Platform = {
  key: 'upwork' | 'linkedin' | 'fiverr' | 'freelance-de' | 'malt';
  name: string;
  url: string;
  handle: string;
  accent: string;
  note: L;
};

/** Single source of truth for external links and contact data. */
export const SITE = {
  name: 'Elom Akakpovi',
  fullName: 'Ayi Elom Akakpovi',
  brand: 'EL0M AI ENGINEER',
  title: 'AI Engineer & Full-Stack Developer',
  positioning: 'Private AI, RAG, DevOps & Automation',
  url: 'https://elomaiapp.com/',
  email: 'ekakpovi656@gmail.com',
  github: 'https://github.com/akakpovi',
  githubHandle: 'github.com/akakpovi',
  freelancer: 'https://www.freelancer.com/u/eakakpovi656',
  freelancerHandle: 'freelancer.com/u/eakakpovi656',
  upwork: 'https://www.upwork.com/freelancers/~01c247712080d27302?mp_source=share',
  linkedin: 'https://www.linkedin.com/in/ayi-elom-akakpovi-0441131b3',
  location: 'Worms, Germany',
  keywords:
    'AI Engineer Germany, Full-Stack Developer Germany, Python Developer, React Developer, AI Agent Development, Local AI, RAG Development, Docker, DevOps, Infrastructure as Code, OpenTofu, private AI infrastructure',
} as const;

/**
 * Registered freelance profiles. URLs are exactly the ones supplied by the owner;
 * none of them is generated, shortened or redirected through a third party.
 */
export const PLATFORMS: Platform[] = [
  {
    key: 'upwork',
    name: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~01c247712080d27302?mp_source=share',
    handle: 'Ayi Elom Akakpovi',
    accent: '#14a800',
    note: {
      en: 'Contracts, hourly or fixed-price missions',
      fr: 'Missions au forfait ou à l’heure',
      de: 'Projekte auf Stunden- oder Festpreisbasis',
    },
  },
  {
    key: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ayi-elom-akakpovi-0441131b3',
    handle: 'ayi-elom-akakpovi',
    accent: '#0a66c2',
    note: {
      en: 'Professional profile and background',
      fr: 'Profil professionnel et parcours',
      de: 'Berufliches Profil und Werdegang',
    },
  },
  {
    key: 'fiverr',
    name: 'Fiverr',
    url: 'https://fr.fiverr.com/s/61XXaRw',
    handle: 'Elom A.',
    accent: '#1dbf73',
    note: {
      en: 'Packaged services with a defined scope',
      fr: 'Prestations packagées à périmètre défini',
      de: 'Paketierte Leistungen mit klarem Umfang',
    },
  },
  {
    key: 'freelance-de',
    name: 'Freelance.de',
    url: 'https://www.freelance.de/myfreelance/index.php',
    handle: 'myfreelance',
    accent: '#e2001a',
    note: {
      en: 'German freelance market — projects in Germany',
      fr: 'Marché freelance allemand — projets en Allemagne',
      de: 'Deutscher Freelance-Markt — Projekte in Deutschland',
    },
  },
  {
    key: 'malt',
    name: 'Malt',
    url: 'https://www.malt.com/profile/ayielomakakpovi',
    handle: 'ayielomakakpovi',
    accent: '#fc5757',
    note: {
      en: 'Freelance missions in Germany and France',
      fr: 'Missions freelance en Allemagne et en France',
      de: 'Freelance-Projekte in Deutschland und Frankreich',
    },
  },
];
