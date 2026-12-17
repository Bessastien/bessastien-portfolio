import { inject } from '@angular/core';
import { CanMatchFn, Routes } from '@angular/router';
import { DEFAULT_LANG } from './core/content';
import { I18n, isLang } from './core/i18n';

/** N'accepte que les langues connues, et fixe la langue courante. */
const langMatch: CanMatchFn = (_route, segments) => {
  const lang = segments[0]?.path;
  if (!isLang(lang)) return false;
  inject(I18n).lang.set(lang);
  return true;
};

const notFound = () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: DEFAULT_LANG },
  {
    path: ':lang',
    canMatch: [langMatch],
    children: [
      { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.HomePage) },
      {
        path: 'projects',
        loadComponent: () => import('./pages/projects/projects').then((m) => m.ProjectsPage),
      },
      {
        path: 'projects/:slug',
        loadComponent: () => import('./pages/project/project').then((m) => m.ProjectPage),
      },
      {
        path: 'journey',
        loadComponent: () => import('./pages/journey/journey').then((m) => m.JourneyPage),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
      },
      {
        path: 'legal',
        loadComponent: () => import('./pages/legal/legal').then((m) => m.LegalPage),
      },
      { path: '404', loadComponent: notFound },
      { path: '**', loadComponent: notFound },
    ],
  },
  { path: '**', loadComponent: notFound },
];
