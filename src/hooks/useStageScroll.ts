import { useEffect } from 'react';

type Stage = 'opening' | 'profiles' | 'home';

/** A swipe advances a single screen. Ignore momentum from the previous gesture. */
export function useStageScroll(stage: Stage, advance: () => void) {
  useEffect(() => {
    if (stage === 'home') return;
    const start = performance.now();
    let lastWheel = -Infinity;
    let sum = 0;
    let fired = false;
    let finger: number | undefined;

    function next() {
      if (fired || performance.now() - start < 420) return;
      const picker = document.querySelector('.profiles');
      if (stage === 'profiles' && picker && picker.scrollHeight > picker.clientHeight + 2) return;
      fired = true;
      advance();
    }

    function wheel(e: WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      if (now - lastWheel > 170) sum = 0;
      lastWheel = now;
      if (e.deltaY <= 0) sum = 0;
      else if (sum >= 0) sum += e.deltaY * (e.deltaMode === 0 ? 1 : 30);
      if (now - start < 420) sum = -1;
      if (sum >= 42) next();
    }
    function touchStart(e: TouchEvent) {
      finger = e.touches.length === 1 ? e.touches[0].clientY : undefined;
    }
    function touchEnd(e: TouchEvent) {
      if (finger !== undefined && e.changedTouches.length && finger - e.changedTouches[0].clientY > 55) next();
      finger = undefined;
    }
    function page(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'PageDown' || (e.key === 'ArrowDown' && !(e.target instanceof HTMLButtonElement))) {
        e.preventDefault();
        next();
      }
    }

    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('touchstart', touchStart, { passive: true });
    window.addEventListener('touchend', touchEnd, { passive: true });
    window.addEventListener('keydown', page);
    return () => {
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchend', touchEnd);
      window.removeEventListener('keydown', page);
    };
  }, [stage, advance]);
}
