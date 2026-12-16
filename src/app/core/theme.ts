import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';

const KEY = 'theme';

/**
 * Mode nuit. Un petit script dans index.html pose `data-theme` avant l'affichage,
 * pour éviter un flash blanc ; ce service reprend ensuite la main.
 */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  readonly dark = signal(false);

  constructor() {
    afterNextRender(() => {
      this.dark.set(this.document.documentElement.dataset['theme'] === 'dark');
    });
  }

  set(dark: boolean): void {
    this.dark.set(dark);
    this.document.documentElement.dataset['theme'] = dark ? 'dark' : 'light';
    try {
      localStorage.setItem(KEY, dark ? 'dark' : 'light');
    } catch {
      // Stockage indisponible (navigation privée stricte) : le choix vaut pour cette visite.
    }
  }
}
