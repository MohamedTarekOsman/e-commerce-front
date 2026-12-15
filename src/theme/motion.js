import { useEffect } from 'react';

/**
 * The storefront's motion, in one place.
 *
 * Two rules keep it from becoming noise:
 *  - nothing runs when the visitor asked for reduced motion;
 *  - only opacity and transform are animated, so a phone never has to lay the
 *    page out again for an animation.
 *
 * `useScrollReveal` gives every section, card and panel the same entrance: it
 * marks the element, then fades and lifts it in once when it first scrolls into
 * view, and takes the classes off again when the animation is done so hover and
 * press styles are never fighting the entrance.
 */

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const REVEAL_SELECTOR = [
  '.card',
  '.sub-tile',
  '.discount-backcolor',
  '.categoroty-card',
  '.rate-container',
  '.user-order',
  '.user-address-card',
  '.cart-item-body',
  '.cart-checkout',
  '.sidebar',
  '.subcategory-chips',
  '.app-footer-row',
].join(',');

const useScrollReveal = (routeKey) => {
  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return undefined;

    const seen = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          observer.unobserve(element);
          element.classList.add('is-visible');
          // hand the element back to its normal styles once it has arrived
          window.setTimeout(() => {
            element.classList.remove('reveal', 'is-visible');
          }, 320);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );

    const register = (node) => {
      if (!node || node.nodeType !== Node.ELEMENT_NODE) return;
      const elements = node.matches(REVEAL_SELECTOR)
        ? [node, ...node.querySelectorAll(REVEAL_SELECTOR)]
        : [...node.querySelectorAll(REVEAL_SELECTOR)];
      elements.forEach((element) => {
        if (seen.has(element) || element.classList.contains('is-visible')) return;
        seen.add(element);
        element.classList.add('reveal');
        observer.observe(element);
      });
    };

    register(document.body);

    // lists arrive after the first paint, so keep catching what React adds
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => register(node));
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [routeKey]);
};

export default useScrollReveal;
