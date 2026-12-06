'use client';

import { useInView } from './motion';

const tracks = [
  {
    n: '01',
    who: '个体工商 / 小团队',
    line: '先有一个能用的门面，再有一个能省人的工具。',
    keys: ['官网、小程序、独立站', 'AI 客服与自动应答', '会员、储值、预约与核销', '轻量进销存与日结'],
    time: '3–7 天上线',
  },
  {
    n: '02',
    who: '制造 · 贸易 · 教培 · 连锁',
    line: '把散在表格、微信和纸上的流程，收进一套系统。',
    keys: ['管理系统与多角色权限', '车间、仓库、门店多端协同', '对账、报表与异常预警', '与现有软件接口对接'],
    time: '2–4 周上线',
  },
];

export default function Audience() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="audience" className="border-t bd-line py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div>
            <div className="mono-label">02 / 适合谁</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              一个门面，和一套系统
            </h2>
          </div>
          <p className="mono-label hidden pb-1 md:block">规模不同，做法不同</p>
        </div>

        <div ref={ref} className="grid border-l border-t bd-line md:grid-cols-2">
          {tracks.map((t, i) => (
            <div
              key={t.n}
              className="border-b border-r bd-line px-6 py-6 md:px-8 md:py-7"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(12px)',
                transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${i * 90}ms, transform .6s cubic-bezier(.16,1,.3,1) ${i * 90}ms`,
              }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="num text-[10.5px] t-sub">{t.n}</span>
                <span className="mono-label">{t.who}</span>
              </div>

              <p className="mt-4 text-[16.5px] font-medium leading-[1.55] tracking-[-0.014em] t-ink md:text-[17.5px]">
                {t.line}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {t.keys.map((k) => (
                  <span
                    key={k}
                    className="border bd-line px-2.5 py-1 text-[11px] t-sub"
                    style={{ borderRadius: 999 }}
                  >
                    {k}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 border-t bd-linesoft pt-3">
                <span className="mono-label">工期</span>
                <span className="num text-[12px] t-ink">{t.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
