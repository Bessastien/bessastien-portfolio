import { Injectable, computed, signal } from '@angular/core';
import en from '../../content/en.json';
import es from '../../content/es.json';
import fr from '../../content/fr.json';
import { Content, DEFAULT_LANG, LANGS, Lang } from './content';

const CONTENT: Record<Lang, Content> = {
  fr: fr as Content,
  en: en as Content,
  es: es as Content,
};

/** Noms des langues, écrits dans leur propre langue, pour le sélecteur. */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
};

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** Langue courante et textes du site. La langue vient du début de l'adresse : /fr/…, /en/… ou /es/…. */
@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>(DEFAULT_LANG);
  readonly t = computed(() => CONTENT[this.lang()]);

  /** Lien interne dans la langue courante, par exemple `link('projects')` donne `/fr/projects`. */
  link(...segments: string[]): string {
    return ['', this.lang(), ...segments].join('/');
  }

  /** Les textes d'une langue précise, pour la génération des pages. */
  static content(lang: Lang): Content {
    return CONTENT[lang];
  }
}
