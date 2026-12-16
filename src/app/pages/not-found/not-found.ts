import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BsButton, BsRubble } from 'bessastien-ds';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';

@Component({
  selector: 'pf-not-found',
  imports: [RouterLink, BsButton, BsRubble],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().notFound;
    <div class="pf-page page">
      <bs-rubble label="404" />
      <div>
        <h1 class="pf-title">{{ t.title }}</h1>
        <p class="pf-lead">{{ t.text }}</p>
        <a bsButton class="home" [routerLink]="i18n.link()">{{ t.home }}</a>
      </div>
    </div>
  `,
  styles: `
    .page {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: var(--bs-space-7);
      padding-block: var(--bs-space-8);
    }
    .home {
      margin-top: var(--bs-space-6);
    }
    @media (max-width: 860px) {
      .page {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class NotFoundPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.set(this.i18n.t().notFound.title, '404'));
  }
}
