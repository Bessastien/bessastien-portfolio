import { TestBed } from '@angular/core/testing';
import en from '../../content/en.json';
import es from '../../content/es.json';
import fr from '../../content/fr.json';
import { I18n, isLang } from './i18n';

describe('I18n', () => {
  it('reconnaît seulement les langues du site', () => {
    expect(isLang('fr')).toBe(true);
    expect(isLang('en')).toBe(true);
    expect(isLang('es')).toBe(true);
    expect(isLang('de')).toBe(false);
    expect(isLang(undefined)).toBe(false);
  });

  it('construit les liens dans la langue courante', () => {
    const i18n = TestBed.inject(I18n);
    i18n.lang.set('fr');
    expect(i18n.link()).toBe('/fr');
    expect(i18n.link('projects', 'latice')).toBe('/fr/projects/latice');
    i18n.lang.set('en');
    expect(i18n.t().nav.projects).toBe('Projects');
  });

  it('a les mêmes projets, dans le même ordre, dans chaque langue', () => {
    const slugs = (list: { slug: string }[]) => list.map((p) => p.slug);
    expect(slugs(en.projects.list)).toEqual(slugs(fr.projects.list));
    expect(slugs(es.projects.list)).toEqual(slugs(fr.projects.list));
    expect(new Set(slugs(fr.projects.list)).size).toBe(fr.projects.list.length);
  });

  it('a les mêmes clés de texte dans chaque langue', () => {
    const keys = (value: unknown, prefix = ''): string[] =>
      value && typeof value === 'object' && !Array.isArray(value)
        ? Object.entries(value).flatMap(([k, v]) => keys(v, `${prefix}${k}.`))
        : [prefix];
    expect(keys(en)).toEqual(keys(fr));
    expect(keys(es)).toEqual(keys(fr));
  });
});
