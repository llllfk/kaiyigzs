'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';

function prefersReduce() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(REDUCE).matches;
}

/** 元素进入视口后返回 inView，用于触发一次性入场动画 */
export function useInView<T extends HTMLElement>(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReduce()) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options?.once !== false) io.disconnect();
        } else if (options?.once === false) {
          setInView(false);
        }
      },
      {
        threshold: options?.threshold ?? 0.18,
        rootMargin: options?.rootMargin ?? '0px 0px -8% 0px',
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [options?.threshold, options?.rootMargin, options?.once]);

  return { ref, inView };
}

/** 数字滚动：从 0 涨到 to，进入视口后再启动 */
export function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 1100,
  delay = 0,
  start = true,
  decimals = 0,
  className,
  style,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  start?: boolean;
  decimals?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [val, setVal] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!start || done.current) return;
    done.current = true;

    if (prefersReduce()) {
      setVal(to);
      return;
    }

    let raf = 0;
    let timer = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        // easeOutExpo，末段收得干净
        const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        setVal(to * e);
        if (p < 1) raf = requestAnimationFrame(tick);
        else setVal(to);
      };
      raf = requestAnimationFrame(tick);
    };

    timer = window.setTimeout(run, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [start, to, duration, delay]);

  const shown = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <span className={className} style={style}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/** 鼠标跟随 3D 倾斜 + 高光位置，写进 CSS 变量给子元素用 */
export function useTilt<T extends HTMLElement>(max = 5) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduce()) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
      });
    };

    const onLeave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '30%');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [max]);

  return ref;
}

/** 顶部 1px 滚动进度线 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      el.style.transform = `scaleX(${p})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-transparent"
    >
      <div
        ref={ref}
        className="h-px origin-left bg-[#1E5B45]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

/** 逐行遮罩上升的标题：把每行包一层，进入视口后依次升起 */
export function MaskLine({
  children,
  delay = 0,
  show,
  className,
}: {
  children: ReactNode;
  delay?: number;
  show: boolean;
  className?: string;
}) {
  return (
    <span className={`m-line ${className ?? ''}`}>
      <span
        style={{
          transform: show ? 'none' : 'translateY(110%)',
          transitionDelay: `${delay}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}
