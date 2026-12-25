/**
 * Trace au clic sur les boutons : empreinte de doigt au toucher, flèche de curseur à la souris.
 * La trace s'efface seule. Rien au clavier, et rien si l'animation est réduite dans le système.
 */
export function installClickTrace(doc: Document): void {
  const win = doc.defaultView;
  if (!win || !('PointerEvent' in win)) return;
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');

  doc.addEventListener(
    'pointerdown',
    (event) => {
      if (reduced.matches || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>('.bs-button');
      if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;

      const touch = event.pointerType === 'touch' || event.pointerType === 'pen';
      const rect = button.getBoundingClientRect();
      const trace = doc.createElement('span');
      trace.className = `pf-trace ${touch ? 'pf-trace-finger' : 'pf-trace-arrow'}`;
      trace.setAttribute('aria-hidden', 'true');
      trace.style.left = `${event.clientX - rect.left}px`;
      trace.style.top = `${event.clientY - rect.top}px`;
      trace.style.setProperty('--pf-trace-tilt', `${Math.round(Math.random() * 40 - 20)}deg`);
      button.appendChild(trace);
      win.setTimeout(() => trace.remove(), 1700);
    },
    { passive: true },
  );
}
