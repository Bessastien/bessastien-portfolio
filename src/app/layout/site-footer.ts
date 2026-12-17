import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { RouterLink } from '@angular/router';
import { ExternalLink } from '../shared/external-link';

@Component({
  selector: 'pf-site-footer',
  imports: [ExternalLink, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <footer class="foot">
      <p>
        {{ t.footer.made }} <a pfExternal href="https://ds.bessastien.fr">{{ t.footer.ds }}</a>.
      </p>
      <ul>
        <li><a pfExternal href="https://github.com/Bessastien">GitHub</a></li>
        <li><a pfExternal href="https://www.linkedin.com/in/bessastien">LinkedIn</a></li>
        <li><a pfExternal href="https://bessastien.fr">bessastien.fr</a></li>
        <li>
          <a [routerLink]="i18n.link('legal')">{{ t.footer.legal }}</a>
        </li>
      </ul>
    </footer>
  `,
  styles: `
    .foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--bs-space-4);
      max-width: var(--pf-page-width);
      margin: var(--bs-space-8) auto 0;
      padding: 28px var(--pf-gutter) 40px;
      box-sizing: border-box;
      border-top: 2px solid var(--bs-line);
      color: var(--bs-text-muted);
      font-size: var(--bs-text-sm);
    }
    p {
      margin: 0;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--bs-space-5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      color: var(--bs-text);
      font-weight: 600;
      text-underline-offset: 4px;
    }
  `,
})
export class SiteFooter {
  protected readonly i18n = inject(I18n);
}
