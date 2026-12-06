'use client';

import { useInView } from './motion';

const tools = [
  {
    n: '01',
    name: '企业微信',
    color: '#2E7CF6',
    items: ['通讯录与组织架构同步', '审批、打卡、请假在企微办', '群机器人推报工与异常', '客户联系与外部群'],
  },
  {
    n: '02',
    name: '飞书',
    color: '#3370FF',
    items: ['多维表格双向同步', '审批卡片里直接办理', '文档与知识库共用一套', '日历、任务自动创建'],
  },
  {
    n: '03',
    name: '自有系统',
    color: '#1E5B45',
    items: ['ERP、CRM、进销存', '门店 POS 与小程序', '开放接口或数据库直连', '不替换，只做连接'],
  },
];

function CardShell({
  color,
  title,
  meta,
  children,
  delay,
  show,
}: {
  color: string;
  title: string;
  meta: string;
  children: React.ReactNode;
  delay: number;
  show: boolean;
}) {
  return (
    <div
      className="flex h-full flex-col overflow-hidden border bd-line bg-paper2"
      style={{
        borderRadius: 10,
        boxShadow: '0 1px 0 rgba(20,22,26,0.04), 0 20px 46px -32px rgba(20,22,26,0.3)',
        opacity: show ? 1 : 0,
        transform: show ? 'none' : 'translateY(16px)',
        transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      <div className="flex items-center gap-2 border-b bd-line px-4 py-2.5">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        <span className="truncate text-[11.5px] t-ink">{title}</span>
        <span className="mono-label ml-auto shrink-0">{meta}</span>
      </div>
      {children}
    </div>
  );
}

export default function Integrations() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="integrations" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mono-label">04 / 接入现有系统</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
              不推翻现有系统，只把断点接上
            </h2>
          </div>
          <p className="mono-label hidden md:block">企微 · 飞书 · 自有系统，三方互通</p>
        </div>

        <div ref={ref} className="grid border-t border-l bd-line md:grid-cols-3">
          {tools.map((t, i) => (
            <div
              key={t.name}
              className="border-b border-r bd-line px-6 py-7 md:px-7 md:py-8"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(12px)',
                transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 90}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 90}ms`,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="h-[6px] w-[6px] rounded-full" style={{ background: t.color }} />
                <span className="text-[16px] font-medium tracking-[-0.01em] t-ink">{t.name}</span>
                <span className="num ml-auto text-[10px] t-sub">{t.n}</span>
              </div>
              <ul className="mt-5">
                {t.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-2.5 border-t bd-linesoft py-2.5 text-[12px] t-sub"
                  >
                    <span aria-hidden="true" className="h-px w-2.5 shrink-0 bg-[#C9C6BE]" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 两张真实界面片段 */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <CardShell
            color="#2E7CF6"
            title="企业微信 · 凯艺生产协同"
            meta="9 人"
            delay={80}
            show={inView}
          >
            <div className="space-y-3 px-4 py-4">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-[#F1EFEA] text-[10px] t-sub" style={{ borderRadius: 4 }}>
                  王
                </span>
                <div className="min-w-0">
                  <div className="mono-label">王工 · 09:12</div>
                  <div className="mt-1 inline-block bg-[#F4F3EF] px-2.5 py-1.5 text-[12px] t-ink" style={{ borderRadius: 4 }}>
                    3 号炉今天下午停机检修
                  </div>
                </div>
              </div>

              <div className="ml-8 border bd-line bg-paper2 p-3" style={{ borderRadius: 6 }}>
                <div className="flex items-center gap-2">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#1E5B45]" />
                  <span className="text-[11.5px] font-medium t-ink">报工汇总 · 12 月 6 日</span>
                  <span className="mono-label ml-auto">自动推送</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2 border-t bd-linesoft pt-2.5">
                  {[
                    ['报工', '42 单'],
                    ['待审', '2 单'],
                    ['异常', '1 条'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="mono-label">{k}</div>
                      <div className="num mt-0.5 text-[12.5px] t-ink">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    className="bg-[#2E7CF6] px-2.5 py-1 text-[10.5px] font-medium text-white"
                    style={{ borderRadius: 4 }}
                  >
                    查看详情
                  </span>
                  <span className="mono-label">跳转自有系统</span>
                </div>
              </div>
            </div>
          </CardShell>

          <CardShell
            color="#3370FF"
            title="飞书 · 审批"
            meta="待处理 1"
            delay={180}
            show={inView}
          >
            <div className="px-4 py-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-medium t-ink">采购申请</span>
                <span className="mono-label">编号 CG-20261206-07</span>
              </div>

              <div className="mt-3 border-t bd-linesoft">
                {[
                  ['申请人', '李工 · 生产部'],
                  ['金额', '¥12,800'],
                  ['事由', '304 不锈钢板 2 吨'],
                  ['关联', '供应商对账单 · 12 月'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline gap-4 border-b bd-linesoft py-2">
                    <span className="mono-label w-12 shrink-0">{k}</span>
                    <span className={`text-[12px] ${k === '金额' ? 'num t-ink' : 't-sub'}`}>{v}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex items-center gap-2">
                <span
                  className="bg-[#3370FF] px-3 py-1.5 text-[10.5px] font-medium text-white"
                  style={{ borderRadius: 4 }}
                >
                  同意
                </span>
                <span
                  className="border bd-line px-3 py-1.5 text-[10.5px] t-sub"
                  style={{ borderRadius: 4 }}
                >
                  拒绝
                </span>
                <span className="mono-label ml-auto">通过后自动入库</span>
              </div>
            </div>
          </CardShell>
        </div>

        {/* 数据流 */}
        <div className="mt-8 grid border-t border-l bd-line sm:grid-cols-4">
          {[
            ['自有系统', 'ERP · CRM · 进销存 · POS'],
            ['接口层', '开放接口 / 数据库 / Webhook'],
            ['企微 · 飞书', '消息、审批、表格、机器人'],
            ['人', '该看的看到，该批的批'],
          ].map(([t, d], i) => (
            <div key={t} className="relative border-b border-r bd-line px-5 py-5">
              <div className="flex items-center gap-2">
                <span className="num text-[9.5px] t-sub">0{i + 1}</span>
                <span className="text-[12.5px] font-medium t-ink">{t}</span>
              </div>
              <div className="mt-1.5 text-[11px] t-sub">{d}</div>
              {i < 3 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[5px] top-1/2 hidden h-[9px] w-[9px] -translate-y-1/2 rotate-45 border-r border-t border-[#CFCCC4] bg-paper sm:block"
                />
              )}
            </div>
          ))}
        </div>

        <p className="mt-5 max-w-[78ch] text-[11.5px] leading-[1.9] t-sub">
          同类做法在公开案例中已有验证：品牌方用飞书打通自研订单系统，让员工不打开系统就能在群里看订单与库存；制造企业用审批加多维表格对接 ERP，把生产计划、辅料库存、采购串成一条线。这些接口都是现成的，落地成本主要在梳理流程，不在开发。
        </p>
      </div>
    </section>
  );
}
