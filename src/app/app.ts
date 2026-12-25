import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { installClickTrace } from './core/click-trace';
import { I18n } from './core/i18n';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';

@Component({
  selector: 'pf-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#main" (click)="skipToMain($event)">{{ i18n.t().nav.skip }}</a>
    <pf-site-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <pf-site-footer />
    <span id="pf-new-tab" hidden>{{ i18n.t().nav.newTab }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
      outline: none;
    }
    .skip {
      position: absolute;
      left: 16px;
      top: -60px;
      z-index: 10;
      padding: 10px 16px;
      border-radius: var(--bs-radius-pill);
      background: var(--bs-ink);
      color: var(--bs-paper);
      font-weight: 700;
      text-decoration: none;
    }
    .skip:focus {
      top: 12px;
    }
  `,
})
export class App {
  protected readonly i18n = inject(I18n);
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => installClickTrace(this.document));
    // Après chaque changement de page, le focus revient sur le contenu (sauf à la première).
    let first = true;
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        if (first) {
          first = false;
          return;
        }
        this.document.getElementById('main')?.focus({ preventScroll: true });
      });
  }

  /** Le lien d'évitement ne passe pas par `#main` : la balise base le renverrait à l'accueil. */
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main')?.focus();
  }
}
