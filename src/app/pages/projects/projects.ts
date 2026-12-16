import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { BsTab, BsTabs } from 'bessastien-ds';
import { ProjectCategory } from '../../core/content';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { ProjectWall } from '../../shared/project-wall';

type Filter = 'all' | ProjectCategory;

@Component({
  selector: 'pf-projects',
  imports: [BsTabs, ProjectWall],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().projects;
    <div class="pf-page">
      <h1 class="pf-title">{{ t.title }}</h1>
      <p class="pf-lead">{{ t.intro }}</p>

      <bs-tabs
        class="filters"
        variant="underline"
        [tabs]="filters()"
        [(selected)]="filter"
        [ariaLabel]="t.filtersLabel"
        controls="projects"
      />

      <div
        [id]="'projects-' + filter()"
        role="tabpanel"
        [attr.aria-labelledby]="'bs-tab-' + filter()"
      >
        @if (visible().length) {
          <ul class="walls">
            @for (project of visible(); track project.slug; let i = $index) {
              <li><pf-project-wall [project]="project" [index]="i" /></li>
            }
          </ul>
        } @else {
          <p class="empty">{{ t.empty }}</p>
        }
      </div>
    </div>
  `,
  styles: `
    .filters {
      margin: var(--bs-space-7) 0 var(--bs-space-7);
    }
    .walls {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--bs-space-7) var(--bs-space-6);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .empty {
      font-size: var(--bs-text-lg);
    }
    @media (max-width: 960px) {
      .walls {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 640px) {
      .walls {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProjectsPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  protected readonly filter = signal<Filter>('all');
  protected readonly filters = computed<BsTab[]>(() => {
    const labels = this.i18n.t().projects.filters;
    const used = new Set(this.i18n.t().projects.list.map((p) => p.category));
    return (Object.keys(labels) as Filter[])
      .filter((id) => id === 'all' || used.has(id))
      .map((id) => ({ id, label: labels[id] }));
  });
  protected readonly visible = computed(() => {
    const filter = this.filter();
    const list = this.i18n.t().projects.list;
    return filter === 'all' ? list : list.filter((p) => p.category === filter);
  });

  constructor() {
    effect(() => this.seo.set(this.i18n.t().projects.title, 'projects'));
  }
}
