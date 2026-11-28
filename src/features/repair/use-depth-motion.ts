import { useEffect, useRef, type PointerEvent } from 'react';
import { useMotion } from './motion-context';

export function useDepthMotion() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const { enabled } = useMotion();
  const reset = () => {
    cancelAnimationFrame(frame.current);
    for (const property of ['--depth-x', '--depth-y']) {
      ref.current?.style.removeProperty(property);
    }
  };
  useEffect(() => reset, [enabled]);
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      !enabled ||
      event.pointerType !== 'mouse' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty('--depth-x', `${(0.5 - y) * 10}deg`);
      ref.current?.style.setProperty('--depth-y', `${(x - 0.5) * 14}deg`);
    });
  };
  return { ref, onPointerMove, onPointerLeave: reset, onPointerCancel: reset };
}
