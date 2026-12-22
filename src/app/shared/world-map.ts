import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { POITIERS, WORLD_LAND } from './world-land';

/** Planisphère en pâte à modeler : les terres en relief, une boule rouge sur Poitiers. */
@Component({
  selector: 'pf-world-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 20 1000 430" role="img" [attr.aria-label]="label()">
      <defs>
        <!-- Bords légèrement irréguliers, comme une pâte façonnée à la main -->
        <filter id="pf-clay" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </defs>
      <g filter="url(#pf-clay)">
        <path class="shade" [attr.d]="land" transform="translate(0 12)" />
        <path class="land" [attr.d]="land" />
      </g>
      <g [attr.transform]="'translate(' + pin[0] + ' ' + pin[1] + ')'">
        <ellipse class="drop" cx="3" cy="17" rx="15" ry="5" />
        <circle class="ball" r="15" />
        <ellipse class="shine" cx="-5" cy="-6" rx="5" ry="3" transform="rotate(-30 -5 -6)" />
        <text class="tag" y="-30" text-anchor="middle">{{ pinLabel() }}</text>
      </g>
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .shade {
      fill: var(--bs-mint-edge-2);
    }
    .land {
      fill: var(--bs-mint);
      stroke: var(--bs-mint-edge);
      stroke-width: 3;
      stroke-linejoin: round;
    }
    .ball {
      fill: var(--bs-tomato);
    }
    .shine {
      fill: rgb(255 255 255 / 0.55);
    }
    .drop {
      fill: rgb(0 0 0 / 0.18);
    }
    .tag {
      fill: var(--bs-ink);
      font-family: var(--bs-font-display);
      font-size: 26px;
      paint-order: stroke;
      stroke: var(--bs-paper);
      stroke-width: 6px;
      stroke-linejoin: round;
    }
  `,
})
export class WorldMap {
  readonly label = input.required<string>();
  readonly pinLabel = input.required<string>();
  protected readonly land = WORLD_LAND;
  protected readonly pin = POITIERS;
}
