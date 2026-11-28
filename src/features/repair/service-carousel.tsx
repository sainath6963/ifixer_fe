import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { resolveMediaUrl } from '@/shared/commerce';
import { useMotion } from './motion-context';
import type { RepairShowcaseService } from './repair-showcase-api';

export function ServiceCarousel({ items }: { items: RepairShowcaseService[] }) {
  const { enabled } = useMotion();
  const rail = useRef<HTMLDivElement>(null);
  const id = useId();
  const [position, setPosition] = useState({ first: 1, last: 0, start: true, end: true });

  useEffect(() => {
    const element = rail.current;
    if (!element || !items.length) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = element.getBoundingClientRect();
        const visible = Array.from(element.children).flatMap((child, index) => {
          const card = child.getBoundingClientRect();
          // Count cards with at least half their width visible, excluding the swipe preview.
          const overlap = Math.min(card.right, bounds.right) - Math.max(card.left, bounds.left);
          return overlap >= card.width / 2 ? [index + 1] : [];
        });
        const next = {
          first: visible[0] ?? 1,
          last: visible.at(-1) ?? items.length,
          start: element.scrollLeft <= 2,
          end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
        };
        setPosition((previous) =>
          Object.keys(next).every(
            (key) => previous[key as keyof typeof next] === next[key as keyof typeof next],
          )
            ? previous
            : next,
        );
      });
    };
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    resize?.observe(element);
    element.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      element.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [items]);

  const move = (direction: -1 | 1 | 'first' | 'last') => {
    const element = rail.current;
    const first = element?.firstElementChild;
    if (!element || !first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(element).gap);
    const left =
      direction === 'first'
        ? 0
        : direction === 'last'
          ? element.scrollWidth
          : element.scrollLeft + direction * step;
    element.scrollTo({
      left,
      behavior: enabled ? 'smooth' : 'instant',
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const direction = { ArrowLeft: -1, ArrowRight: 1, Home: 'first', End: 'last' } as const;
    if (!(event.key in direction)) return;
    event.preventDefault();
    move(direction[event.key as keyof typeof direction]);
  };

  if (!items.length) return null;
  const canScroll = !position.start || !position.end;

  return (
    <div className="service-carousel" data-reveal>
      <div
        className="service-carousel__rail"
        id={id}
        ref={rail}
        role="region"
        aria-roledescription="carousel"
        aria-label="Repair services"
        aria-describedby={canScroll ? `${id}-hint` : undefined}
        tabIndex={0}
        onKeyDown={onKeyDown}
        data-single={items.length === 1}
      >
        {items.map((repair, index) => (
          <Link className="repair-service-card" to={'/services#' + repair.slug} key={repair.id}>
            {repair.imageUrl && (
              <img
                className="repair-service-card__image"
                src={resolveMediaUrl(repair.imageUrl)}
                alt=""
                loading="lazy"
              />
            )}
            <div className="repair-service-card__top">
              <span
                className={
                  'repair-symbol repair-symbol--' +
                  (['screen', 'battery', 'charging', 'audio', 'camera'].includes(repair.slug)
                    ? repair.slug
                    : 'screen')
                }
                aria-hidden="true"
              />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{repair.title}</h3>
            <p>{repair.summary}</p>
            <span className="repair-service-card__link">
              Explore this repair <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </div>
      {canScroll && (
        <div className="service-carousel__controls">
          <p id={`${id}-hint`} className="service-carousel__hint">
            <span aria-hidden="true">↔</span> Swipe or use the arrows to explore
          </p>
          <div className="service-carousel__navigation">
            <span className="service-carousel__count" aria-live="polite" aria-atomic="true">
              {position.first === position.last
                ? position.first
                : `${position.first}–${position.last}`}{' '}
              / {items.length}
            </span>
            <button
              type="button"
              aria-label="Previous services"
              aria-controls={id}
              disabled={position.start}
              onClick={() => move(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Next services"
              aria-controls={id}
              disabled={position.end}
              onClick={() => move(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
