'use client';

import { useState } from 'react';
import { useInView } from './motion';

type Art = 'web' | 'phone' | 'globe' | 'chat' | 'table' | 'flow';

const caps: {
  n: string;
  t: string;
  art: Art;
  keys: string[];
  time: string;
}[] = [
  { n: '01', t: '企业官网与品牌站', art: 'web', keys: ['响应式', 'SEO', '内容管理', '询盘'], time: '1–2 周' },
  { n: '02', t: '小程序与公众号', art: 'phone', keys: ['点单', '预约', '会员', '报名'], time: '2–3 周' },
  { n: '03', t: '独立站与跨境', art: 'globe', keys: ['多语言', '支付', '询盘', 'SEO'], time: '2–4 周' },
  { n: '04', t: 'AI 智能体与知识库', art: 'chat', keys: ['客服', '知识库', '问答', '转人工'], time: '1–3 周' },
  { n: '05', t: '内部管理系统', art: 'table', keys: ['工单', '进销存', '对账', '权限'], time: '2–4 周' },
  { n: '06', t: '自动化与集成', art: 'flow', keys: ['爬取', '同步', '通知', '报表'], time: '1–2 周' },
];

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

const S = { stroke: '#1E5B45', strokeWidth: 1.2, fill: 'none' as const };

function ArtBlock({ art }: { art: Art }) {
  const common = { vectorEffect: 'non-scaling-stroke' as const };

  if (art === 'web') {
    return (
      <g {...common}>
        <rect pathLength={1} x="8" y="8" width="304" height="184" rx="6" {...S} opacity="0.35" />
        <line pathLength={1} x1="8" y1="30" x2="312" y2="30" {...S} opacity="0.45" />
        <circle pathLength={1} cx="20" cy="19" r="2.5" {...S} opacity="0.5" />
        <circle pathLength={1} cx="30" cy="19" r="2.5" {...S} opacity="0.5" />
        <rect pathLength={1} x="24" y="52" width="140" height="10" rx="3" {...S} fill="#EDF3EF" />
        <line pathLength={1} x1="24" y1="80" x2="120" y2="80" {...S} opacity="0.5" />
        <line pathLength={1} x1="24" y1="94" x2="104" y2="94" {...S} opacity="0.5" />
        <rect pathLength={1} x="24" y="112" width="46" height="16" rx="3" {...S} fill="#1E5B45" opacity="0.9" />
        <rect pathLength={1} x="190" y="52" width="98" height="76" rx="4" {...S} opacity="0.6" />
        {[0, 1, 2].map((i) => (
          <rect key={i} pathLength={1} x={24 + i * 96} y="148" width="80" height="30" rx="3" {...S} opacity="0.45" />
        ))}
      </g>
    );
  }

  if (art === 'phone') {
    return (
      <g {...common}>
        <rect pathLength={1} x="24" y="54" width="62" height="92" rx="6" {...S} opacity="0.3" />
        <line pathLength={1} x1="36" y1="72" x2="74" y2="72" {...S} opacity="0.35" />
        <line pathLength={1} x1="36" y1="84" x2="64" y2="84" {...S} opacity="0.35" />
        <rect pathLength={1} x="234" y="54" width="62" height="92" rx="6" {...S} opacity="0.3" />
        <line pathLength={1} x1="246" y1="72" x2="284" y2="72" {...S} opacity="0.35" />
        <line pathLength={1} x1="246" y1="84" x2="274" y2="84" {...S} opacity="0.35" />

        <rect pathLength={1} x="110" y="10" width="100" height="180" rx="16" {...S} opacity="0.55" />
        <rect pathLength={1} x="118" y="30" width="84" height="140" rx="4" {...S} opacity="0.3" />
        <line pathLength={1} x1="146" y1="20" x2="174" y2="20" {...S} opacity="0.6" />

        <rect pathLength={1} x="126" y="40" width="68" height="26" rx="4" {...S} fill="#EDF3EF" opacity="0.9" />
        <line pathLength={1} x1="126" y1="80" x2="194" y2="80" {...S} opacity="0.3" />
        <rect pathLength={1} x="126" y="90" width="46" height="6" rx="3" {...S} opacity="0.75" />
        <rect pathLength={1} x="126" y="104" width="68" height="6" rx="3" {...S} opacity="0.35" />
        <rect pathLength={1} x="126" y="118" width="58" height="6" rx="3" {...S} opacity="0.35" />
        <rect pathLength={1} x="126" y="140" width="40" height="14" rx="3" {...S} fill="#1E5B45" opacity="0.9" />

        <line pathLength={1} x1="118" y1="160" x2="202" y2="160" {...S} opacity="0.3" />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            pathLength={1}
            cx={138 + i * 24}
            cy={172}
            r="3.2"
            {...S}
            fill={i === 0 ? '#1E5B45' : 'none'}
            opacity={i === 0 ? 1 : 0.4}
          />
        ))}
      </g>
    );
  }

  if (art === 'globe') {
    return (
      <g {...common}>
        <ellipse
          pathLength={1}
          cx="160"
          cy="96"
          rx="126"
          ry="42"
          transform="rotate(-16 160 96)"
          {...S}
          opacity="0.28"
          strokeDasharray="3 6"
        />
        <circle pathLength={1} cx="160" cy="96" r="72" {...S} opacity="0.6" />
        <ellipse pathLength={1} cx="160" cy="96" rx="72" ry="26" {...S} opacity="0.42" />
        <ellipse pathLength={1} cx="160" cy="96" rx="72" ry="52" {...S} opacity="0.24" />
        <ellipse pathLength={1} cx="160" cy="96" rx="26" ry="72" {...S} opacity="0.42" />
        <ellipse pathLength={1} cx="160" cy="96" rx="52" ry="72" {...S} opacity="0.24" />
        <line pathLength={1} x1="88" y1="96" x2="232" y2="96" {...S} opacity="0.3" />

        <circle pathLength={1} cx="130" cy="68" r="4" fill="#1E5B45" stroke="none" />
        <circle pathLength={1} cx="190" cy="118" r="4" fill="#1E5B45" stroke="none" />
        <circle pathLength={1} cx="106" cy="126" r="2.8" fill="#1E5B45" stroke="none" opacity="0.5" />
        <circle pathLength={1} cx="204" cy="60" r="2.8" fill="#1E5B45" stroke="none" opacity="0.5" />

        <path pathLength={1} d="M130 68 Q168 84 190 118" {...S} opacity="0.5" />
        <path pathLength={1} d="M106 126 Q150 118 190 118" {...S} opacity="0.32" />

        <rect pathLength={1} x="14" y="40" width="34" height="20" rx="4" {...S} opacity="0.4" />
        <text x="31" y="54" textAnchor="middle" fontSize="9" fill="#1E5B45" opacity="0.7" fontFamily="ui-monospace,monospace">EN</text>
        <rect pathLength={1} x="272" y="132" width="34" height="20" rx="4" {...S} opacity="0.4" />
        <text x="289" y="146" textAnchor="middle" fontSize="9" fill="#1E5B45" opacity="0.7" fontFamily="ui-monospace,monospace">¥</text>
      </g>
    );
  }

  if (art === 'chat') {
    return (
      <g {...common}>
        <rect pathLength={1} x="8" y="8" width="304" height="184" rx="6" {...S} opacity="0.35" />
        <rect pathLength={1} x="150" y="26" width="146" height="30" rx="8" {...S} fill="#EDF3EF" opacity="0.9" />
        <line pathLength={1} x1="162" y1="41" x2="284" y2="41" {...S} opacity="0.55" />
        <rect pathLength={1} x="24" y="72" width="196" height="52" rx="8" {...S} opacity="0.85" />
        <line pathLength={1} x1="38" y1="90" x2="204" y2="90" {...S} opacity="0.5" />
        <line pathLength={1} x1="38" y1="104" x2="170" y2="104" {...S} opacity="0.5" />
        <rect pathLength={1} x="150" y="140" width="146" height="24" rx="8" {...S} fill="#EDF3EF" opacity="0.9" />
        <rect pathLength={1} x="24" y="176" width="272" height="2" {...S} opacity="0.2" />
        <circle pathLength={1} cx="286" cy="164" r="6" {...S} />
      </g>
    );
  }

  if (art === 'table') {
    return (
      <g {...common}>
        <rect pathLength={1} x="8" y="8" width="304" height="184" rx="6" {...S} opacity="0.35" />
        <line pathLength={1} x1="8" y1="34" x2="312" y2="34" {...S} opacity="0.5" />
        <line pathLength={1} x1="72" y1="34" x2="72" y2="192" {...S} opacity="0.5" />
        <rect pathLength={1} x="16" y="14" width="26" height="8" rx="2" {...S} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line pathLength={1} x1="84" y1={56 + i * 34} x2="300" y2={56 + i * 34} {...S} opacity="0.28" />
            <rect pathLength={1} x="84" y={48 + i * 34} width={70 + i * 14} height="6" rx="3" {...S} opacity="0.8" />
            <rect pathLength={1} x="238" y={46 + i * 34} width="52" height="12" rx="3" {...S} opacity={i === 1 ? 1 : 0.4} fill={i === 1 ? '#EDF3EF' : 'none'} />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} pathLength={1} x="18" y={48 + i * 26} width={i === 1 ? 40 : 30} height="6" rx="3" {...S} opacity={i === 1 ? 1 : 0.35} fill={i === 1 ? '#1E5B45' : 'none'} />
        ))}
      </g>
    );
  }

  return (
    <g {...common}>
      <rect pathLength={1} x="16" y="78" width="62" height="34" rx="6" {...S} />
      <rect pathLength={1} x="126" y="26" width="62" height="34" rx="6" {...S} fill="#EDF3EF" />
      <rect pathLength={1} x="126" y="126" width="62" height="34" rx="6" {...S} />
      <rect pathLength={1} x="238" y="78" width="62" height="34" rx="6" {...S} />
      <path pathLength={1} d="M78 95 H104 V43 H126" {...S} opacity="0.7" />
      <path pathLength={1} d="M78 95 H104 V143 H126" {...S} opacity="0.7" />
      <path pathLength={1} d="M188 43 H212 V95 H238" {...S} opacity="0.7" />
      <path pathLength={1} d="M188 143 H212 V95 H238" {...S} opacity="0.7" />
      <circle pathLength={1} cx="104" cy="95" r="3.5" fill="#1E5B45" stroke="none" />
      <circle pathLength={1} cx="212" cy="95" r="3.5" fill="#1E5B45" stroke="none" />
      <line pathLength={1} x1="16" y1="176" x2="300" y2="176" {...S} opacity="0.25" />
    </g>
  );
}

export default function Scope() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const { ref: capRef, inView: capIn } = useInView<HTMLDivElement>({ threshold: 0.12 });
  const { ref: caseRef, inView: caseIn } = useInView<HTMLDivElement>({ threshold: 0.12 });
  const cur = caps[active];

  return (
    <section id="capabilities" className="border-y bd-line bg-[#FBFAF8] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-11 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">02 / 能做什么</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              六种形态，五个场景
            </h2>
          </div>
          <p className="mono-label hidden pb-1 md:block">从一张网页，到一条产线</p>
        </div>

        <div
          ref={capRef}
          className="grid border-t bd-line lg:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)]"
        >
          <div className="lg:pr-10">
            {caps.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.n}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative flex w-full items-baseline gap-4 border-b bd-line py-4 pl-5 text-left outline-none md:gap-6 md:py-[18px]"
                  style={{
                    opacity: capIn ? 1 : 0,
                    transform: capIn ? 'none' : 'translateY(10px)',
                    transition: `opacity .55s cubic-bezier(.16,1,.3,1) ${i * 60}ms, transform .55s cubic-bezier(.16,1,.3,1) ${i * 60}ms`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-bottom bg-[#1E5B45] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                    style={{ transform: on ? 'scaleY(1)' : 'scaleY(0)' }}
                  />
                  <span
                    className={`num shrink-0 text-[10.5px] transition-colors duration-300 ${on ? 't-accent' : 't-sub'}`}
                  >
                    {c.n}
                  </span>
                  <span
                    className={`flex-1 text-[16px] font-medium tracking-[-0.01em] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:text-[18px] ${
                      on ? 'translate-x-1 t-ink' : 't-sub'
                    }`}
                  >
                    {c.t}
                  </span>
                  <span className="num hidden shrink-0 text-[11px] t-sub sm:block">{c.time}</span>
                </button>
              );
            })}
          </div>

          <div className="relative border-t bd-line pt-7 lg:flex lg:flex-col lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="lg:sticky lg:top-24 lg:flex lg:h-full lg:flex-col">
              <div key={`${cur.art}-meta`} className="fade-up mb-4 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {cur.keys.map((k) => (
                    <span
                      key={k}
                      className="border bd-line px-2.5 py-1 text-[10.5px] t-sub"
                      style={{ borderRadius: 999 }}
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              <div
                key={cur.art}
                className="fade-up relative min-h-[220px] flex-1 overflow-hidden border bd-line bg-paper2"
                style={{ borderRadius: 10 }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(20,22,26,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,26,0.04) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <svg
                  viewBox="0 0 320 200"
                  preserveAspectRatio="xMidYMid meet"
                  className="draw absolute inset-0 h-full w-full"
                  role="img"
                  aria-label={`${cur.t} 形态示意`}
                >
                  <ArtBlock art={cur.art} />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div id="cases" className="mt-16 md:mt-20">
          <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b bd-line pb-6 md:mb-9">
            <p className="max-w-[34rem] text-[clamp(1.16rem,1.9vw,1.5rem)] font-medium leading-[1.55] tracking-[-0.02em] text-balance t-ink">
              这五个场景，起点都一样：先把散在纸、表格和微信里的活收回来。
            </p>
            <span className="mono-label pb-1">典型场景 · 规模由小到大</span>
          </div>

          <div ref={caseRef}>
            {cases.map((c, i) => {
              const on = open === i;
              return (
                <div
                  key={c.title}
                  className="border-b bd-line"
                  style={{
                    opacity: caseIn ? 1 : 0,
                    transform: caseIn ? 'none' : 'translateY(12px)',
                    transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${i * 70}ms, transform .6s cubic-bezier(.16,1,.3,1) ${i * 70}ms`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    className="group flex w-full items-center gap-4 py-5 text-left outline-none md:gap-8 md:py-6"
                  >
                    <span
                      className={`num shrink-0 text-[10.5px] transition-colors duration-300 ${on ? 't-accent' : 't-sub'}`}
                    >
                      {c.n}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3
                          className={`text-[15.5px] font-medium tracking-[-0.01em] transition-colors duration-300 md:text-[17px] ${on ? 't-accent' : 't-ink'}`}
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
                      <div className="grid gap-5 pb-6 md:grid-cols-2 md:gap-10 md:pl-[42px]">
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
                            <span className="text-[11.5px] t-accent">{c.deliver}</span>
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
