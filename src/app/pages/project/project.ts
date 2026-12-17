import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BsBadge, BsButton, BsLogo } from 'bessastien-ds';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { NotFoundPage } from '../not-found/not-found';
import { ExternalLink } from '../../shared/external-link';

@Component({
  selector: 'pf-project',
  imports: [RouterLink, BsBadge, BsButton, BsLogo, NotFoundPage, ExternalLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class ProjectPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  /** Vient de l'adresse : /fr/projects/:slug. */
  readonly slug = input.required<string>();

  private readonly index = computed(() =>
    this.i18n.t().projects.list.findIndex((p) => p.slug === this.slug()),
  );
  protected readonly project = computed(() => this.i18n.t().projects.list[this.index()]);
  protected readonly previous = computed(() => this.neighbour(-1));
  protected readonly next = computed(() => this.neighbour(1));

  constructor() {
    effect(() => {
      const project = this.project();
      if (project) this.seo.set(project.title, `projects/${project.slug}`, project.summary);
    });
  }

  private neighbour(step: number) {
    const list = this.i18n.t().projects.list;
    if (this.index() < 0) return undefined;
    return list[(this.index() + step + list.length) % list.length];
  }
}
