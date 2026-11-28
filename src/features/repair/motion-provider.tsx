import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { MotionContext, useMotion } from './motion-context';

const preferenceKey = 'ifixer-motion-paused';
const subscribe = (listener: () => void) => {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
};
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribe, getReducedMotion, () => true);
  const [paused, setPaused] = useState(() => {
    try {
      return localStorage.getItem(preferenceKey) === 'true';
    } catch {
      return false;
    }
  });
  const toggle = () => {
    const next = !paused;
    setPaused(next);
    try {
      localStorage.setItem(preferenceKey, String(next));
    } catch {
      /* Storage is optional. */
    }
  };
  return (
    <MotionContext.Provider value={{ enabled: !reduced && !paused, reduced, paused, toggle }}>
      {children}
    </MotionContext.Provider>
  );
}

export function MotionToggle() {
  const { enabled, reduced, toggle } = useMotion();
  return (
    <button
      type="button"
      className="motion-toggle"
      onClick={toggle}
      disabled={reduced}
      aria-label={
        reduced
          ? 'Animations reduced by device settings'
          : enabled
            ? 'Pause animations'
            : 'Resume animations'
      }
      title={
        reduced
          ? 'Reduced motion is enabled on your device'
          : enabled
            ? 'Pause animations'
            : 'Resume animations'
      }
    >
      <span aria-hidden="true">{enabled ? 'Ⅱ' : '▷'}</span>
      <span>
        Motion <span className="motion-toggle__state">{enabled ? 'on' : 'off'}</span>
      </span>
    </button>
  );
}
