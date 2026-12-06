'use client';

import { useState } from 'react';
import { useInView } from './motion';

const items: { q: string; a: string }[] = [
  {
    q: '源码真的会给我吗？',
    a: '会，而且是完整的。合同附件里列清交付清单：全部源码、数据库结构与迁移脚本、部署脚本、运维手册。上线后把 Git 仓库直接转到您的账号，服务器和域名都用您自己的主体购买，不锁账号、不留后门、不做远程授权验证。',
  },
  {
    q: '上线以后还能改吗？',
    a: '三个月内改文案、调参数、修缺陷不收费，这本来就是交付的一部分。三个月后按次或按月，小改动几百元；功能扩展单独报价，不会把已有功能重新算一遍。',
  },
  {
    q: '能接我现在用的软件吗？',
    a: '只要它有开放接口——API、数据库直连或 Webhook——就能接。做过 ERP、进销存、门店 POS、企业微信、飞书之间的对接。实在没有接口的老软件，可以用中间表或定时同步兜底，不靠人工搬数据。',
  },
  {
    q: '数据放在哪里？',
    a: '默认部署在您自己的服务器或您买的云主机上，数据库也在里面，我不保留副本。需要我代运维的，单独签保密协议，权限只给到运维必需的那部分。',
  },
  {
    q: '店里没人懂电脑，能用起来吗？',
    a: '能。默认手机端优先，扫码就能用，不用装软件。上线时做一次培训，覆盖实际操作的人，全程录屏留给您，后面换人也能照着学。',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section id="faq" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[860px] px-6 md:px-10">
        <div className="reveal mb-10 md:mb-14">
          <div className="mono-label">07 / 常见问题</div>
          <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
            这些事，先说清楚
          </h2>
          <p className="mt-4 max-w-[34rem] text-[13.5px] leading-[1.9] t-sub">
            签约前最常被问到的五个问题，答案都写在这里，不用等回复。
          </p>
        </div>

        <div ref={ref} className="border-t bd-line">
          {items.map((it, i) => {
            const on = open === i;
            return (
              <div
                key={it.q}
                className="border-b bd-line"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(12px)',
                  transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${i * 60}ms, transform .6s cubic-bezier(.16,1,.3,1) ${i * 60}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="num shrink-0 text-[10.5px] t-sub">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15px] font-medium leading-[1.6] t-ink transition-colors duration-300 group-hover:t-accent md:text-[16.5px]">
                      {it.q}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 shrink-0 text-[16px] leading-none t-sub transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      on ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 pl-0 pr-2 text-[13px] leading-[1.95] t-sub sm:pl-[38px] sm:pr-8">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-[11.5px] leading-[1.9] t-sub">
          还有别的顾虑，直接微信问我，不用先做方案。
        </p>
      </div>
    </section>
  );
}
