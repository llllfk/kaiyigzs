'use client';

import { useEffect } from 'react';

/**
 * 全站滚动入场：只给带 .reveal 的元素加一次 .in，之后不再观察。
 * 减少动效偏好开启时直接全部显示。
 */
export default function RevealRoot() {
  useEffect(() => {
    const run = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
      if (!els.length) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        els.forEach((el) => el.classList.add('in'));
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
      );

      els.forEach((el) => io.observe(el));
    };

    run();
    return () => {};
  }, []);

  return null;
}
