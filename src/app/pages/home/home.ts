import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BsBadge, BsButton, BsSquishText } from 'bessastien-ds';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { ProjectWall } from '../../shared/project-wall';
import { WorldMap } from '../../shared/world-map';

@Component({
  selector: 'pf-home',
  imports: [RouterLink, BsButton, BsBadge, BsSquishText, ProjectWall, WorldMap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  protected readonly featured = computed(() =>
    this.i18n
      .t()
      .projects.list.filter((p) => p.featured)
      .slice(0, 3),
  );
  protected readonly badgeTones = ['peach', 'mint', 'lilac', 'butter', 'sky'] as const;

  constructor() {
    effect(() => this.seo.set(this.i18n.t().home.title, ''));
  }
}
