import type { BsTimelineItem, BsTone, BsWallTone } from 'bessastien-ds';

/** Une langue du site. Pour en ajouter une : un fichier JSON dans src/content et une ligne ici. */
export type Lang = 'fr' | 'en' | 'es';
export const LANGS: readonly Lang[] = ['fr', 'en', 'es'];
export const DEFAULT_LANG: Lang = 'en';

export type ProjectCategory = 'web' | 'software' | 'games' | 'network';

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  /** Morceau d'adresse, identique dans toutes les langues. */
  slug: string;
  title: string;
  category: ProjectCategory;
  tone: BsWallTone;
  /** Mis en avant sur l'accueil. */
  featured?: boolean;
  /** Par exemple « 2025 » ou « BUT Informatique ». */
  when: string;
  team?: string;
  role?: string;
  summary: string;
  need: string;
  did: string[];
  learned?: string;
  tech: string[];
  images: ProjectImage[];
  github?: string;
  url?: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Content {
  meta: { siteName: string; description: string };
  nav: {
    home: string;
    projects: string;
    journey: string;
    contact: string;
    menu: string;
    close: string;
    language: string;
    night: string;
    skip: string;
    newTab: string;
  };
  home: {
    title: string;
    lookingFor: string;
    hello: string;
    name: string;
    intro: string;
    seeProjects: string;
    downloadCv: string;
    featuredTitle: string;
    allProjects: string;
    toolsTitle: string;
    tools: string[];
    toolsMore: string;
    ctaTitle: string;
    ctaText: string;
    ctaWrite: string;
    mapTitle: string;
    mapText: string;
    mapLabel: string;
    mapPin: string;
  };
  projects: {
    title: string;
    intro: string;
    filtersLabel: string;
    filters: Record<'all' | ProjectCategory, string>;
    empty: string;
    back: string;
    when: string;
    team: string;
    role: string;
    links: string;
    code: string;
    site: string;
    need: string;
    did: string;
    learned: string;
    gallery: string;
    previous: string;
    next: string;
    list: Project[];
  };
  journey: {
    title: string;
    intro: string;
    cvTitle: string;
    cvs: Link[];
    timeline: BsTimelineItem[];
    skillsTitle: string;
    skills: { group: string; items: string[]; tone: BsTone }[];
    languagesTitle: string;
    languages: { name: string; level?: string }[];
    interestsTitle: string;
    interests: string;
    otherTitle: string;
    otherIntro: string;
    other: BsTimelineItem[];
  };
  contact: {
    title: string;
    intro: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    emailHint: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    sent: string;
    sentDetail: string;
    failed: string;
    required: string;
    invalidEmail: string;
    elsewhere: string;
    privacy: string;
    privacyLink: string;
    channels: { label: string; value: string; href: string; tone: BsWallTone }[];
  };
  notFound: { title: string; text: string; home: string };
  legal: {
    title: string;
    intro: string;
    sections: { id: string; title: string; lines: string[] }[];
    updated: string;
  };
  footer: { made: string; ds: string; legal: string };
}
