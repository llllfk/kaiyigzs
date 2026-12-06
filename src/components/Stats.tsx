'use client';

import { Counter, useInView } from './motion';

const stats = [
  { n: 10, suffix: '+', l: '已交付项目' },
  { n: 6, suffix: '', l: '服务行业' },
  { n: 3, suffix: ' 周', l: '平均上线' },
  { n: 3, suffix: ' 个月', l: '免费维护' },
];

export default function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <section className="border-t bd-line">
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1180px] grid-cols-2 gap-y-10 px-6 py-14 md:px-10 lg:grid-cols-4 lg:gap-y-0 lg:py-16"
      >
        {stats.map((s, i) => (
          <div
            key={s.l}
            className="relative lg:px-9 lg:first:pl-0 lg:last:pr-0"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(14px)',
              transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms`,
            }}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 hidden w-px origin-top bg-[#E2E0DA] lg:block"
                style={{
                  height: 'calc(100% - 4px)',
                  transform: inView ? 'scaleY(1)' : 'scaleY(0)',
                  transition: `transform .8s cubic-bezier(.16,1,.3,1) ${200 + i * 90}ms`,
                }}
              />
            )}

            <div className="num text-[clamp(2.05rem,3.6vw,2.9rem)] font-semibold leading-none tracking-[-0.03em] t-ink">
              <Counter to={s.n} suffix={s.suffix} start={inView} delay={i * 90} />
            </div>
            <div className="mt-3.5 text-[12.5px] t-sub">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
