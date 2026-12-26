import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LANGS, Lang } from './content';
import { I18n } from './i18n';

const ORIGIN = 'https://portfolio.bessastien.fr';
const LOCALES: Record<Lang, string> = { fr: 'fr_FR', en: 'en_GB', es: 'es_ES' };

/** Titre, description, langue du document et liens vers les autres langues. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  /** `path` : la fin de l'adresse sans la langue, par exemple `projects/latice`. */
  set(pageTitle: string, path: string, description?: string): void {
    const t = this.i18n.t();
    const lang = this.i18n.lang();
    const fullTitle =
      pageTitle.startsWith(t.meta.siteName) ? pageTitle : `${pageTitle} · ${t.meta.siteName}`;
    const desc = description ?? t.meta.description;
    const url = this.url(lang, path);

    this.document.documentElement.lang = lang;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: desc });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: LOCALES[lang] });
    this.meta.updateTag({
      property: 'og:image',
      content: `${ORIGIN}/projects/portfolio_preview.jpg`,
    });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    const old = this.document.head.querySelectorAll('link[data-seo], script[data-seo]');
    old.forEach((el) => el.remove());
    if (path === '') this.addPersonData(url, desc);
    if (path === '404') {
      // Page d'erreur : pas indexée, donc ni canonical ni versions dans d'autres langues.
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      return;
    }
    this.meta.removeTag('name="robots"');
    this.addLink('canonical', url);
    for (const other of LANGS) this.addLink('alternate', this.url(other, path), other);
    this.addLink('alternate', this.url('en', path), 'x-default');
  }

  /** Données structurées : aident les moteurs de recherche à relier le nom, le site et les profils. */
  private addPersonData(url: string, description: string): void {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Sébastien Dabert',
      url,
      description,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'ESIGELEC' },
      worksFor: { '@type': 'Organization', name: 'Safran' },
      knowsLanguage: ['fr', 'en'],
      sameAs: ['https://github.com/Bessastien', 'https://www.linkedin.com/in/bessastien'],
    };
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', '');
    script.textContent = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  private url(lang: string, path: string): string {
    return `${ORIGIN}/${lang}/${path ? path + '/' : ''}`;
  }

  private addLink(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.rel = rel;
    link.href = href;
    if (hreflang) link.hreflang = hreflang;
    link.setAttribute('data-seo', '');
    this.document.head.appendChild(link);
  }
}
