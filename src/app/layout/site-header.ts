import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { BsLanguage, BsLanguageSwitcher, BsLogo, BsSheet, BsSwitch } from 'bessastien-ds';
import { LANGS } from '../core/content';
import { I18n, LANGUAGE_NAMES, isLang } from '../core/i18n';
import { Theme } from '../core/theme';

/** En-tête : logo, pages, langue, mode nuit. Sur téléphone, tout passe dans le panneau « Menu ». */
@Component({
  selector: 'pf-site-header',
  imports: [RouterLink, RouterLinkActive, BsLogo, BsLanguageSwitcher, BsSwitch, BsSheet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly i18n = inject(I18n);
  protected readonly theme = inject(Theme);
  private readonly router = inject(Router);

  protected readonly menuOpen = signal(false);
  protected readonly languages: BsLanguage[] = LANGS.map((code) => ({
    code,
    label: LANGUAGE_NAMES[code],
  }));
  protected readonly pages = computed(() => {
    const nav = this.i18n.t().nav;
    return [
      { path: 'projects', label: nav.projects },
      { path: 'journey', label: nav.journey },
      { path: 'contact', label: nav.contact },
    ];
  });

  /** Même page, autre langue. */
  protected switchLanguage(code: string): void {
    if (!isLang(code) || code === this.i18n.lang()) return;
    const tree = this.router.parseUrl(this.router.url);
    const segments = tree.root.children['primary']?.segments.map((s) => s.path) ?? [];
    if (isLang(segments[0])) segments[0] = code;
    else segments.unshift(code);
    this.menuOpen.set(false);
    void this.router.navigate(['/', ...segments], {
      queryParams: tree.queryParams,
      fragment: tree.fragment ?? undefined,
    });
  }
}
