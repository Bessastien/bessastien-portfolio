import { Directive, booleanAttribute, input } from '@angular/core';

/** Ouvre le lien dans un nouvel onglet et le signale aux lecteurs d'écran. */
@Directive({
  selector: 'a[pfExternal]',
  host: {
    '[attr.target]': "pfExternal() ? '_blank' : null",
    '[attr.rel]': "pfExternal() ? 'noopener noreferrer' : null",
    '[attr.aria-describedby]': "pfExternal() ? 'pf-new-tab' : null",
  },
})
export class ExternalLink {
  readonly pfExternal = input(true, { transform: booleanAttribute });
}
