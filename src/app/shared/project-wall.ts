import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BsLogo, BsWall } from 'bessastien-ds';
import { Project } from '../core/content';
import { I18n } from '../core/i18n';

const TILTS = ['-2deg', '1.5deg', '-1deg', '2deg', '-2.5deg', '1deg'];

/** Un projet en mur de pâte : capture (ou logo), titre, phrase, technos. */
@Component({
  selector: 'pf-project-wall',
  imports: [RouterLink, BsWall, BsLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = project();
    <a
      bsWall
      [routerLink]="i18n.link('projects', p.slug)"
      [heading]="p.title"
      [tone]="p.tone"
      [tilt]="tilt()"
      height="100%"
      [caption]="p.tech.slice(0, 3).join(', ')"
    >
      <span bsWallArt class="art">
        @if (p.images[0]; as image) {
          <img
            [src]="image.src"
            alt=""
            [width]="image.width"
            [height]="image.height"
            loading="lazy"
            decoding="async"
          />
        } @else {
          <bs-logo size="lg" [tone]="p.tone === 'lilac' ? 'ink' : 'lilac'" />
        }
      </span>
      {{ p.summary }}
    </a>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
      --bs-wall-heading-size: 1.75rem;
    }
    a {
      height: 100%;
      padding: 18px 18px 22px;
    }
    .art {
      display: grid;
      place-items: center;
      width: 100%;
      aspect-ratio: 16 / 10;
      overflow: hidden;
      border-radius: 16px;
      background: rgb(255 255 255 / 0.55);
      margin-bottom: 8px;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
    }
  `,
})
export class ProjectWall {
  protected readonly i18n = inject(I18n);
  readonly project = input.required<Project>();
  readonly index = input(0);
  protected readonly tilt = computed(() => TILTS[this.index() % TILTS.length]);
}
