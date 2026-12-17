import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { BsButton, BsField, BsInput, BsToast, BsWall } from 'bessastien-ds';
import { I18n } from '../../core/i18n';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo';
import { ExternalLink } from '../../shared/external-link';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

/**
 * Le formulaire part chez Netlify Forms : Netlify repère le formulaire `contact`
 * dans la page générée, garde les messages et les envoie par e-mail.
 */
@Component({
  selector: 'pf-contact',
  imports: [BsButton, BsField, BsInput, BsToast, BsWall, ExternalLink, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactPage {
  protected readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly status = signal<Status>('idle');
  /** Les erreurs ne s'affichent qu'après un premier essai d'envoi. */
  protected readonly tried = signal(false);

  protected readonly errors = computed(() => {
    const t = this.i18n.t().contact;
    const email = this.email().trim();
    return {
      name: this.name().trim() ? '' : t.required,
      email: !email ? t.required : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : t.invalidEmail,
      message: this.message().trim() ? '' : t.required,
    };
  });

  constructor() {
    effect(() => this.seo.set(this.i18n.t().contact.title, 'contact'));
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected async send(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.tried.set(true);
    const errors = this.errors();
    if (errors.name || errors.email || errors.message) {
      const form = event.target as HTMLFormElement;
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    this.status.set('sending');
    const body = new URLSearchParams({
      'form-name': 'contact',
      name: this.name().trim(),
      email: this.email().trim(),
      message: this.message().trim(),
      language: this.i18n.lang(),
    });
    try {
      // Pas vers « / » : la redirection de langue y avale l'envoi sans erreur.
      const response = await fetch(`/${this.i18n.lang()}/contact/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        // Netlify répond 200 : une redirection veut dire que le message est perdu.
        redirect: 'error',
      });
      if (!response.ok) throw new Error(String(response.status));
      this.status.set('sent');
      // La confirmation disparaît d'elle-même après quelques secondes.
      setTimeout(() => this.status.update((s) => (s === 'sent' ? 'idle' : s)), 6000);
      this.name.set('');
      this.email.set('');
      this.message.set('');
      this.tried.set(false);
    } catch {
      this.status.set('failed');
    }
  }
}
