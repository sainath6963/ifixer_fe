import { useEffect, type RefObject } from 'react';

const revealSelector = [
  '[data-reveal]',
  '.repair-page-heading',
  '.repair-section-heading',
  '.repair-detail-card',
  '.repair-principle',
  '.repair-about-note',
  '.repair-contact-banner',
  '.repair-visit-guide',
  '.repair-contact-options > *',
  '.repair-contact-pending',
  '.repair-enquiry-context',
  '.repair-live-service',
  '.workshop-reel__caption',
  '.repair-process li',
  '.repair-faq details',
  '.repair-review-invitation',
  '.repair-closing',
  '.reels-page__heading',
].join(',');

/** Progressive enhancement: no content is hidden while waiting for an observer. */
export function useScrollReveals(
  root: RefObject<HTMLElement | null>,
  routeKey: string,
  enabled: boolean,
) {
  useEffect(() => {
    const element = root.current;
    if (!element || !enabled) return;
    const site = element.closest<HTMLElement>('.repair-site');
    const visibleScenes = new Set<HTMLElement>();
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      site?.style.setProperty(
        '--reading-progress',
        String(distance > 0 ? window.scrollY / distance : 0),
      );
      for (const scene of visibleScenes) {
        if (!scene.hasAttribute('data-parallax')) continue;
        const bounds = scene.getBoundingClientRect();
        const shift = Math.max(
          -22,
          Math.min(22, (window.innerHeight / 2 - bounds.top - bounds.height / 2) * 0.06),
        );
        scene.style.setProperty('--scroll-shift', `${shift}px`);
      }
    };
    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(update);
    };
    const visibility = () => {
      site?.setAttribute('data-tab-hidden', String(document.hidden));
      if (document.hidden) cancelAnimationFrame(frame);
      frame = 0;
      schedule();
    };
    const revealed = new WeakSet<Element>();
    const tracked = new WeakSet<Element>();
    const reveal =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.setAttribute('data-revealed', 'true');
                reveal?.unobserve(entry.target);
              }
            },
            { threshold: 0.06, rootMargin: '0px 0px 24px 0px' },
          );
    const scenes =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            for (const entry of entries) {
              const target = entry.target as HTMLElement;
              target.setAttribute('data-in-view', String(entry.isIntersecting));
              if (entry.isIntersecting) visibleScenes.add(target);
              else visibleScenes.delete(target);
            }
            schedule();
          });
    const discover = () => {
      element.querySelectorAll<HTMLElement>(revealSelector).forEach((target) => {
        if (revealed.has(target) || target.hasAttribute('data-revealed')) return;
        revealed.add(target);
        if (!target.hasAttribute('data-reveal')) target.setAttribute('data-reveal', '');
        const index = target.parentElement
          ? Array.from(target.parentElement.children).indexOf(target)
          : 0;
        target.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
        reveal?.observe(target);
      });
      element
        .querySelectorAll<HTMLElement>(
          '[data-motion-scene], .repair-page-heading, .repair-about-note, .repair-closing, .repair-contact-banner',
        )
        .forEach((target) => {
          if (tracked.has(target)) return;
          tracked.add(target);
          target.setAttribute('data-motion-scene', '');
          scenes?.observe(target);
        });
      schedule();
    };
    const mutations = new MutationObserver(discover);
    mutations.observe(element, { subtree: true, childList: true });
    discover();
    visibility();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame);
      reveal?.disconnect();
      scenes?.disconnect();
      mutations.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', visibility);
      for (const target of visibleScenes) {
        target.setAttribute('data-in-view', 'false');
        target.style.removeProperty('--scroll-shift');
      }
      site?.style.removeProperty('--reading-progress');
    };
  }, [root, routeKey, enabled]);
}
