'use client';

import { useState } from 'react';
import { useInView } from './motion';

const cases = [
  {
    n: '01',
    tag: '个体 · 门店',
    title: '扫码点单与会员储值',
    keys: ['点单', '会员', '储值'],
    problem: '微信接单、手写记账，月底对不上账，老客来了也认不出。',
    done: '扫码点单直接进后台，储值与优惠自动记，日结一屏出，熟客一查便知。',
    deliver: '小程序 + 后台',
    time: '2 周',
  },
  {
    n: '02',
    tag: '小微 · 服务',
    title: '企业官网与 AI 客服',
    keys: ['官网', 'AI 客服', '询盘'],
    problem: '只有一个微信号，客户搜不到、看不明白，问了也常没人及时答。',
    done: '官网把服务与案例讲清楚，AI 先答常见问题，询盘自动归集到一处。',
    deliver: '官网 + 智能体',
    time: '1–2 周',
  },
  {
    n: '03',
    tag: '教培',
    title: '报名、排课与课时核销',
    keys: ['报名', '排课', '课时'],
    problem: '群里接龙报名，课时记在 Excel，退费与补课常起争议。',
    done: '在线报名选班，课时自动扣减，家长随时可查剩余，退费有据可依。',
    deliver: '小程序 + 后台',
    time: '2–3 周',
  },
  {
    n: '04',
    tag: '贸易',
    title: '询价到报价单的自动流转',
    keys: ['询价归集', 'AI 提取', '报价单'],
    problem: '询价散落在微信与电话中，跟进人、报价状态均无记录。',
    done: '询价统一归集，AI 提取型号与数量，一键生成报价单，客户状态一屏可见。',
    deliver: '工作台 + AI 提取 + 报价单',
    time: '2 周',
  },
  {
    n: '05',
    tag: '制造',
    title: '车间报工与供应商对账',
    keys: ['车间报工', '对账', '扫码'],
    problem: '纸质派工单加月底 Excel，核对一单需两天，差错往往由客户先发现。',
    done: '工人手机扫码报工，产量实时入系统，月底对账单自动生成，差异标红。',
    deliver: '后台 + 手机端 + 自动对账',
    time: '3 周',
  },
];

export default function Cases() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 });

  return (
    <section id="cases" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b bd-line pb-9 md:mb-16 md:pb-11">
          <p className="max-w-[36rem] text-[clamp(1.28rem,2.3vw,1.9rem)] font-medium leading-[1.55] tracking-[-0.022em] text-balance t-ink">
            这五个场景，都是先把纸、表格和微信群里的对账扔掉，再谈系统。
          </p>
          <span className="mono-label pb-1.5">五个真实场景 · 规模由小到大</span>
        </div>

        <div className="lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-16">
          <div className="reveal mb-10 lg:sticky lg:top-24 lg:mb-0">
            <div className="mono-label">05 / 典型场景</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              从一间门店，到一条产线
            </h2>
            <p className="mt-5 max-w-[19rem] text-[13px] leading-[1.9] t-sub">
              点开任意一条，看它原来什么样、现在什么样。
            </p>
          </div>

          <div ref={ref} className="border-t bd-line">
          {cases.map((c, i) => {
            const on = open === i;
            return (
              <div
                key={c.title}
                className="border-b bd-line"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(14px)',
                  transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 80}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="group flex w-full items-center gap-4 py-6 text-left outline-none md:gap-8 md:py-7"
                >
                  <span
                    className={`num shrink-0 text-[10.5px] transition-colors duration-300 ${on ? 't-accent' : 't-sub'}`}
                  >
                    {c.n}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3
                        className={`text-[16px] font-medium tracking-[-0.01em] transition-colors duration-300 md:text-[18px] ${on ? 't-accent' : 't-ink'}`}
                      >
                        {c.title}
                      </h3>
                      <span className="mono-label hidden sm:block">{c.tag}</span>
                    </div>
                  </div>

                  <div className="hidden shrink-0 items-center gap-1.5 md:flex">
                    {c.keys.map((k) => (
                      <span
                        key={k}
                        className="border bd-line px-2 py-0.5 text-[10.5px] t-sub transition-colors duration-300 group-hover:border-[#C9C6BE]"
                        style={{ borderRadius: 999 }}
                      >
                        {k}
                      </span>
                    ))}
                  </div>

                  <span className="num hidden w-10 shrink-0 text-right text-[11px] t-sub sm:block">
                    {c.time}
                  </span>

                  <span
                    aria-hidden="true"
                    className="relative flex h-6 w-6 shrink-0 items-center justify-center"
                  >
                    <span className="absolute h-px w-3 bg-[#14161A]" />
                    <span
                      className="absolute h-3 w-px bg-[#14161A] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                      style={{ transform: on ? 'rotate(90deg)' : 'none' }}
                    />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={{ gridTemplateRows: on ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-5 pb-7 md:grid-cols-2 md:gap-10 md:pl-[42px]">
                      <div>
                        <div className="mono-label">原来</div>
                        <p className="mt-2 max-w-[26rem] text-[12.5px] leading-[1.85] t-sub">
                          {c.problem}
                        </p>
                      </div>
                      <div>
                        <div className="mono-label">现在</div>
                        <p className="mt-2 max-w-[26rem] text-[12.5px] leading-[1.85] t-ink">
                          {c.done}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="mono-label">交付</span>
                          <span className="text-[11.5px] t-accent">
                            {c.deliver}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
      </section>
  );
}
