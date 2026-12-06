'use client';

import { useInView } from './motion';

const modes = [
  {
    n: '01',
    t: '轻量交付',
    d: '单页官网、小程序、单点智能体，固定价、一次做完。',
    pay: '3–7 天 · 一次付清',
  },
  {
    n: '02',
    t: '项目制',
    d: '需求明确、一次交付，按功能清单报固定总价。',
    pay: '预付 50% · 上线 40% · 验收 10%',
  },
  {
    n: '03',
    t: '长期维护',
    d: '上线后持续维护、调整与功能扩展。',
    pay: '按月预付 · 含固定工时',
  },
];

export default function Engagement() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="engage" className="py-4 md:py-6">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-8">
        <div className="relative overflow-hidden rounded-[22px] bg-[#0E2A21] px-6 py-16 md:rounded-[30px] md:px-12 md:py-24">
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6 on-dark">
          <div>
            <div className="mono-label">06 / 合作方式</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              三种开始的方式
            </h2>
          </div>
          <p className="mono-label hidden md:block">方案沟通不收费 · 不满意可直接带走</p>
        </div>

        <div className="reveal mb-10 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t bd-line pt-6 on-dark">
          <span className="mono-label shrink-0">流程</span>
          {['需求确认', '方案与报价', '开发与联调', '部署与交付'].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-2.5">
              <span className="text-[12px] t-sub">{s}</span>
              {i < arr.length - 1 && (
                <span aria-hidden="true" className="text-[11px] t-accent">
                  →
                </span>
              )}
            </span>
          ))}
          <span className="mono-label ml-auto">每步有确认点 · 全程 2–4 周</span>
        </div>

        <div ref={ref} className="on-dark grid border-t border-l bd-line md:grid-cols-3">
          {modes.map((m, i) => (
            <div
              key={m.n}
              className="invert-card group relative flex flex-col border-b border-r bd-line px-7 py-8 md:px-8 md:py-10"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(14px)',
                transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 100}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 100}ms, background-color .55s cubic-bezier(.16,1,.3,1)`,
              }}
            >
              <span className="num ic-mono text-[10.5px] t-sub">{m.n}</span>

              <h3 className="ic-title mt-10 text-[20px] font-semibold tracking-[-0.015em] t-ink">
                {m.t}
              </h3>

              <p className="ic-sub mt-3 max-w-[15rem] text-[12.5px] leading-[1.8] t-sub">
                {m.d}
              </p>

              <div className="ic-line mt-auto flex items-center justify-between border-t bd-linesoft pt-4">
                <span className="mono-label ic-mono">{m.pay}</span>
                <span className="ic-arrow text-[#1E5B45]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 12L12 4M12 4H6M12 4V10"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}
