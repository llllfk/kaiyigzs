'use client';

import { useInView } from './motion';

const items: [string, string][] = [
  ['需求确认书', '做什么、不做什么、验收标准'],
  ['界面原型', '先确认界面，再进入开发'],
  ['完整源码', '不留后门，不锁账号'],
  ['数据库与迁移脚本', '更换服务器可一键还原'],
  ['部署脚本与说明', '按文档可完整重装'],
  ['运维手册', '常见问题、日志位置、重启步骤'],
  ['一次线上培训', '覆盖实际使用者，录屏留档'],
  ['三个月免费维护', '修缺陷、调参数、改文案'],
  ['后续迭代报价单', '新增功能按模块报价，不捆绑'],
];

export default function Deliverables() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="deliverables" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">05 / 交付物</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              交到您手上的九样东西
            </h2>
          </div>
          <p className="mono-label hidden md:block">九项随源码一并交付</p>
        </div>

        <div ref={ref} className="grid border-l border-t bd-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d], i) => (
            <div
              key={t}
              className="group relative border-b border-r bd-line px-6 py-7 transition-colors duration-500 hover:bg-paper2"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(10px)',
                transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${i * 45}ms, transform .6s cubic-bezier(.16,1,.3,1) ${i * 45}ms`,
              }}
            >
              <div className="flex items-baseline gap-3">
                <span className="num text-[10.5px] t-sub transition-colors duration-300 group-hover:t-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[13.5px] font-medium t-ink">{t}</h3>
              </div>

              <p className="mt-2 pl-[26px] text-[11.5px] leading-[1.75] t-sub">
                {d}
              </p>

              <span className="grow-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
