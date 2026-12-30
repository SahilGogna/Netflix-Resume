import { useEffect } from 'react';
import { useScrollLock } from './smoothScroll';

/** Keep background controls and scroll out of a modal's keyboard sequence. */
export function useDialog(onClose: () => void) {
  useScrollLock(true);
  useEffect(() => {
    const background = document.querySelector<HTMLElement>('[data-home]');
    const previous = document.activeElement;
    const dialog = document.querySelector<HTMLElement>('[role="dialog"][aria-modal="true"]');
    if (background) background.inert = true;
    const controls = () =>
      [
        ...(dialog?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], iframe, [tabindex="0"]') ?? []),
      ].filter((el) => el.getClientRects().length);
    const target = dialog?.querySelector<HTMLElement>('[data-cursor="close"]') ?? controls()[0];
    target?.focus({ preventScroll: true });
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const nodes = controls();
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (background) background.inert = false;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [onClose]);
}
