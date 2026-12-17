import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';

/** Mentions légales et confidentialité : ce que la loi demande, en clair. */
@Component({
  selector: 'pf-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().legal;
    <article class="pf-page page">
      <h1 class="pf-title">{{ t.title }}</h1>
      <p class="pf-lead">{{ t.intro }}</p>
      @for (section of t.sections; track section.title) {
        <section [id]="section.id">
          <h2 class="pf-section-title">{{ section.title }}</h2>
          @for (line of section.lines; track $index) {
            <p>{{ line }}</p>
          }
        </section>
      }
      <p class="updated">{{ t.updated }}</p>
    </article>
  `,
  styles: `
    .page {
      max-width: 760px;
      padding-block: var(--bs-space-7) var(--bs-space-8);
    }
    section {
      margin-top: var(--bs-space-7);
    }
    p {
      line-height: 1.6;
    }
    .updated {
      margin-top: var(--bs-space-7);
      color: var(--bs-text-muted);
      font-size: var(--bs-text-sm);
    }
  `,
})
export class LegalPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.set(this.i18n.t().legal.title, 'legal'));
  }
}
