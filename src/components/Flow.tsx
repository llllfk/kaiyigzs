'use client';

import { useInView } from './motion';

const steps = [
  {
    n: '01',
    t: '需求确认',
    time: '1 天',
    d: '一次线上会议或到店沟通，梳理现有流程、表格与责任人，明确卡点与目标。',
    out: '需求确认书',
  },
  {
    n: '02',
    t: '方案与报价',
    time: '1–2 天',
    d: '一页方案：功能清单、界面原型、技术选型、工期与固定报价，无隐藏项。',
    out: '方案 + 固定报价',
  },
  {
    n: '03',
    t: '开发与联调',
    time: '1–3 周',
    d: '按模块推进，每周交付一个可操作版本，进度可见，变更可提。',
    out: '每周可验收的版本',
  },
  {
    n: '04',
    t: '部署与交付',
    time: '1 天',
    d: '部署至您方服务器，配置域名与权限，完成一次完整培训与交接。',
    out: '源码 + 文档 + 维护',
  },
];

export default function Flow() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="flow" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">06 / 怎么做</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              四步，从一句话到上线
            </h2>
          </div>
          <p className="mono-label hidden md:block">每步均有确认点 · 不合意随时停</p>
        </div>

        <div ref={ref} className="grid border-t bd-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="group relative border-b bd-line py-9 md:border-r md:last:border-r-0 lg:py-10 lg:pr-8"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(16px)',
                transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${i * 100}ms, transform .75s cubic-bezier(.16,1,.3,1) ${i * 100}ms`,
              }}
            >
              {/* 顶部进度线，hover 时从左长出来 */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-[#1E5B45] transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-full"
              />

              <div className="flex items-baseline justify-between">
                <span className="num text-[11px] t-sub">{s.n}</span>
                <span className="mono-label">{s.time}</span>
              </div>

              <h3 className="mt-7 text-[19px] font-semibold tracking-[-0.01em] t-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 md:text-[17px]">
                {s.t}
              </h3>

              <div>
                <p className="pt-3 text-[12px] leading-[1.8] t-sub md:px-0">{s.d}</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="mono-label shrink-0">拿到</span>
                  <span className="text-[11.5px] t-accent">{s.out}</span>
                </div>
              </div>


            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
