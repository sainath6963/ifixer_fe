import { useEffect, useRef, type PointerEvent } from 'react';
import { useMotion } from './motion-context';
import { BrandLogo } from '@/app/components/brand-logo';

export function PhoneScene() {
  const { enabled } = useMotion();
  const scene = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const reset = () => {
    cancelAnimationFrame(frame.current);
    scene.current?.style.removeProperty('--phone-tilt-x');
    scene.current?.style.removeProperty('--phone-tilt-y');
  };

  useEffect(() => {
    if (!enabled) reset();
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    preference.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame.current);
      preference.removeEventListener('change', reset);
    };
  }, [enabled]);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (
      !enabled ||
      event.pointerType !== 'mouse' ||
      !window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      ).matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      scene.current?.style.setProperty('--phone-tilt-x', `${-y * 12}deg`);
      scene.current?.style.setProperty('--phone-tilt-y', `${x * 16}deg`);
    });
  };

  return (
    <div
      className="phone-scene"
      data-motion-scene
      ref={scene}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
      role="img"
      aria-label="Illustration of a phone with a fresh green and gold screen"
    >
      <span className="phone-scene__label">A LITTLE CARE. A LONGER LIFE.</span>
      <div className="phone-scene__orbit phone-scene__orbit--one motion-loop" />
      <div className="phone-scene__orbit phone-scene__orbit--two motion-loop" />
      <div className="phone-scene__device">
        <div className="phone-scene__assembly motion-loop">
          <div className="phone-scene__backplate motion-loop" aria-hidden="true" />
          <div className="phone-scene__circuit motion-loop" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="repair-phone">
            <div className="repair-phone__camera" />
            <div className="repair-phone__screen motion-loop">
              <span className="repair-phone__brand">
                <BrandLogo />
              </span>
              <div className="repair-phone__art" />
              <p>
                Back to
                <br />
                <em>what matters.</em>
              </p>
              <span className="repair-phone__bottom">REPAIR. RECONNECT.</span>
            </div>
          </div>
        </div>
      </div>
      <span className="phone-scene__chip phone-scene__chip--screen motion-loop">
        <span className="repair-symbol repair-symbol--screen" />
        Screen care
      </span>
      <span className="phone-scene__chip phone-scene__chip--battery motion-loop">
        <span className="repair-symbol repair-symbol--battery" />
        New energy
      </span>
      <div className="phone-scene__footer">
        <span>THOUGHTFUL REPAIRS</span>
        <span aria-hidden="true">↗</span>
      </div>
    </div>
  );
}
