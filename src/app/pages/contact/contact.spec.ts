import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../../core/i18n';
import { ContactPage } from './contact';

describe('ContactPage', () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18n).lang.set('fr');
    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function fill(el: HTMLElement, name: string, value: string) {
    const field = el.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
    field.value = value;
    field.dispatchEvent(new Event('input'));
  }

  afterEach(() => vi.restoreAllMocks());

  it("n'envoie rien et montre les erreurs si le formulaire est vide", async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { fixture, el } = setup();
    el.querySelector('form')!.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(el.querySelectorAll('[aria-invalid="true"]').length).toBe(3);
  });

  it('refuse une adresse e-mail incomplète', async () => {
    const { fixture, el } = setup();
    fill(el, 'name', 'Ada');
    fill(el, 'email', 'ada@exemple');
    fill(el, 'message', 'Bonjour');
    el.querySelector('form')!.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));
    fixture.detectChanges();
    expect(el.textContent).toContain('ne semble pas complète');
  });

  it('envoie le message à Netlify et confirme', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('', { status: 200 }));
    const { fixture, el } = setup();
    fill(el, 'name', 'Ada');
    fill(el, 'email', 'ada@exemple.com');
    fill(el, 'message', 'Bonjour');
    el.querySelector('form')!.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('/fr/contact/');
    const body = new URLSearchParams(String(init?.body));
    expect(body.get('form-name')).toBe('contact');
    expect(body.get('email')).toBe('ada@exemple.com');
    expect(el.textContent).toContain('Message envoyé');
  });
});
