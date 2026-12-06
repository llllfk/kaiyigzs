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

const S = { stroke: '#1E5B45', strokeWidth: 1.2, fill: 'none' as const };

function Art({ art }: { art: Art }) {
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

export default function Capabilities() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 });
  const cur = caps[active];

  return (
    <section id="capabilities" className="border-y bd-line bg-[#FBFAF8] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">03 / 能做什么</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              六种交付形态，从一张网页到一套系统
            </h2>
          </div>
          <p className="mono-label hidden md:block">点选查看形态</p>
        </div>

        <div
          ref={ref}
          className="grid border-t bd-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]"
        >
          {/* 左：能力索引 */}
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
                  className="group relative flex w-full items-baseline gap-4 border-b bd-line py-5 pl-5 text-left outline-none md:gap-6 md:py-6"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(12px)',
                    transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${i * 70}ms, transform .6s cubic-bezier(.16,1,.3,1) ${i * 70}ms`,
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
                    className={`flex-1 text-[17px] font-medium tracking-[-0.01em] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:text-[19px] ${
                      on ? 'translate-x-1 t-ink' : 't-sub'
                    }`}
                  >
                    {c.t}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 右：形态预览 */}
          <div className="relative border-t bd-line pt-8 lg:flex lg:flex-col lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="lg:sticky lg:top-24 lg:flex lg:h-full lg:flex-col">
              <div key={`${cur.art}-meta`} className="fade-up mb-5 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {cur.keys.map((k) => (
                    <span
                      key={k}
                      className="border bd-line px-2.5 py-1 text-[11px] t-sub"
                      style={{ borderRadius: 999 }}
                    >
                      {k}
                    </span>
                  ))}
                </div>
                <div className="flex shrink-0 items-baseline gap-2">
                  <span className="mono-label">工期</span>
                  <span className="num text-[12.5px] t-ink">{cur.time}</span>
                </div>
              </div>

              <div
                key={cur.art}
                className="fade-up relative min-h-[300px] flex-1 overflow-hidden border bd-line bg-paper2"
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
                  <Art art={cur.art} />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
