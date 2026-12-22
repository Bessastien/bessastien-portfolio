import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { BsBadge, BsButton, BsTimeline } from 'bessastien-ds';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';

@Component({
  selector: 'pf-journey',
  imports: [BsBadge, BsButton, BsTimeline],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().journey;
    <div class="pf-page">
      <header class="head">
        <div>
          <h1 class="pf-title">{{ t.title }}</h1>
          <p class="pf-lead">{{ t.intro }}</p>
        </div>
        <div class="cv">
          <h2 class="cv-title">{{ t.cvTitle }}</h2>
          <div class="cv-buttons">
            @for (cv of t.cvs; track cv.href; let first = $first) {
              <a bsButton [variant]="first ? 'secondary' : 'outline'" [href]="cv.href" download>{{
                cv.label
              }}</a>
            }
          </div>
        </div>
      </header>

      <div class="layout">
        <bs-timeline class="main" [items]="t.timeline" />

        <aside class="side">
          <section class="panel">
            <h2 class="panel-title">{{ t.skillsTitle }}</h2>
            @for (group of t.skills; track group.group) {
              <h3 class="group">{{ group.group }}</h3>
              <ul class="pf-badges">
                @for (skill of group.items; track skill) {
                  <li>
                    <bs-badge [tone]="group.tone">{{ skill }}</bs-badge>
                  </li>
                }
              </ul>
            }
          </section>

          <section class="panel alt">
            <h2 class="panel-title">{{ t.languagesTitle }}</h2>
            <dl class="langs">
              @for (lang of t.languages; track lang.name) {
                <div>
                  <dt>{{ lang.name }}</dt>
                  @if (lang.level) {
                    <dd>{{ lang.level }}</dd>
                  }
                </div>
              }
            </dl>
          </section>

          <section>
            <h2 class="panel-title">{{ t.interestsTitle }}</h2>
            <p class="other-intro">{{ t.interests }}</p>
          </section>

          <section>
            <h2 class="panel-title">{{ t.otherTitle }}</h2>
            <p class="other-intro">{{ t.otherIntro }}</p>
            <bs-timeline [items]="t.other" [quiet]="true" />
          </section>
        </aside>
      </div>
    </div>
  `,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--bs-space-6);
    }
    .cv {
      display: flex;
      flex-direction: column;
      gap: var(--bs-space-3);
    }
    .cv-title {
      font-family: var(--bs-font-body);
      font-weight: 700;
      font-size: var(--bs-text-md);
    }
    .cv-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: var(--bs-space-3);
    }
    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
      gap: var(--bs-space-8);
      margin-top: var(--bs-space-8);
    }
    .side {
      display: flex;
      flex-direction: column;
      gap: var(--bs-space-7);
    }
    .panel {
      padding: var(--bs-space-6);
      border-radius: var(--bs-radius-blob);
      background: var(--bs-surface);
      box-shadow: var(--bs-shadow-soft);
      transform: rotate(1deg);
    }
    .panel.alt {
      border-radius: var(--bs-radius-blob-alt);
      transform: rotate(-1deg);
    }
    .panel-title {
      font-size: 1.75rem;
      margin-bottom: var(--bs-space-4);
    }
    .group {
      margin: var(--bs-space-4) 0 var(--bs-space-2);
      font-family: var(--bs-font-body);
      font-weight: 700;
      font-size: var(--bs-text-sm);
      color: var(--bs-text-muted);
    }
    .langs {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin: 0;
    }
    .langs div {
      display: flex;
      gap: 12px;
    }
    dt {
      font-weight: 700;
    }
    dd {
      margin: 0;
      color: var(--bs-text-muted);
    }
    .other-intro {
      margin: 0 0 var(--bs-space-5);
      color: var(--bs-text-muted);
    }
    @media (max-width: 960px) {
      .layout {
        grid-template-columns: 1fr;
      }
      .panel,
      .panel.alt {
        transform: none;
      }
    }
  `,
})
export class JourneyPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.set(this.i18n.t().journey.title, 'journey'));
  }
}
