'use client';

import { useInView } from './motion';

const groups = [
  {
    n: '01',
    tag: '个体工商户 · 小微团队',
    lead: '先有一个能用的门面，再有一个能省人的工具。',
    items: [
      '官网、小程序、独立站',
      'AI 客服与自动应答',
      '会员、储值、预约与核销',
      '轻量进销存与日结',
    ],
    foot: '3–7 天上线',
    note: '固定价 · 按模块加',
  },
  {
    n: '02',
    tag: '制造 · 贸易 · 教培 · 连锁',
    lead: '把散在表格、微信和纸上的流程，收进一套系统。',
    items: [
      '内部管理系统与多角色权限',
      '车间、仓库、门店多端协同',
      '对账、报表与异常预警',
      '与现有软件接口对接',
    ],
    foot: '2–4 周上线',
    note: '分期付款 · 含三个月维护',
  },
];

export default function Audience() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 });

  return (
    <section id="audience" className="border-t bd-line py-24 md:py-36">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">02 / 适合谁</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              一个门面，和一套系统
            </h2>
          </div>
          <p className="mono-label hidden md:block">规模不同，做法不同</p>
        </div>

        <div ref={ref} className="grid border-t border-l bd-line md:grid-cols-2">
          {groups.map((g, i) => (
            <div
              key={g.n}
              className="group relative border-b border-r bd-line px-7 py-9 md:px-9 md:py-11"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(14px)',
                transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 110}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 110}ms`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[#1E5B45] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
              />

              <div className="flex items-baseline gap-4">
                <span className="num text-[10.5px] t-sub">{g.n}</span>
                <span className="mono-label">{g.tag}</span>
              </div>

              <p className="mt-6 max-w-[27rem] text-[17px] font-medium leading-[1.6] tracking-[-0.01em] t-ink md:text-[19px]">
                {g.lead}
              </p>

              <ul className="mt-7 border-t bd-linesoft">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-3 border-b bd-linesoft py-2.5 text-[12.5px] t-sub"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[3px] w-[3px] shrink-0 rounded-full bg-[#1E5B45] opacity-60"
                    />
                    {it}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="num text-[12.5px] t-accent">{g.foot}</span>
                <span className="mono-label">{g.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
