import { RenderMode, ServerRoute } from '@angular/ssr';
import { LANGS } from './core/content';
import { I18n } from './core/i18n';

const perLang = async () => LANGS.map((lang) => ({ lang }));

/** Toutes les pages sont générées à l'avance, dans chaque langue. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: ':lang', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  { path: ':lang/projects', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  {
    path: ':lang/projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      LANGS.flatMap((lang) =>
        I18n.content(lang).projects.list.map((project) => ({ lang, slug: project.slug })),
      ),
  },
  { path: ':lang/journey', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  { path: ':lang/contact', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  { path: ':lang/legal', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  { path: ':lang/404', renderMode: RenderMode.Prerender, getPrerenderParams: perLang },
  { path: '**', renderMode: RenderMode.Client },
];
