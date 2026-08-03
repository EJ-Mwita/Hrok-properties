/**
 * reveal.ts — progressive scroll-reveal enhancement.
 * Adds `.is-visible` to `.reveal` elements as they enter the
 * viewport. No dependency; no-ops safely when unsupported or when
 * the user prefers reduced motion. Loaded once from BaseLayout.
 */
function initReveal(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (elements.length === 0) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );

  elements.forEach((el) => observer.observe(el));
}

if (document.readyState !== 'loading') {
  initReveal();
} else {
  document.addEventListener('DOMContentLoaded', initReveal);
}
