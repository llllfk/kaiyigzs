'use client';

import { MaskLine, useInView, useTilt } from './motion';

const kpis = [
  { label: '今日订单', value: '42', unit: '单' },
  { label: '自动处理', value: '78', unit: '%' },
  { label: '平均响应', value: '2.4', unit: '小时' },
];

const rows = [
  { id: '#1042', title: '小程序新订单 · 到店自取', owner: 'AI 自动', state: '已处理', tone: 'ok' },
  { id: '#1043', title: '客户询价 · 待出报价', owner: '李工', state: '处理中', tone: 'run' },
  { id: '#1044', title: '官网留言 · 已转销售', owner: 'AI 自动', state: '已处理', tone: 'ok' },
  { id: '#1045', title: '售后工单 · 待派单', owner: '待分派', state: '待处理', tone: 'wait' },
];

const toneMap: Record<string, string> = {
  ok: 'bg-[#EDF3EF] text-[#1E5B45]',
  run: 'bg-[#F3F1E8] text-[#8A6A1F]',
  wait: 'bg-[#F5F0EE] text-[#9A4A34]',
};

export default function Hero() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 });
  const cardRef = useTilt<HTMLDivElement>(4);

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24"
    >
      {/* 极淡的网格，只做质感，不抢内容 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,22,26,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,26,0.045) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage:
            'radial-gradient(ellipse 90% 60% at 50% 0%, #000 35%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 60% at 50% 0%, #000 35%, transparent 78%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-14 px-6 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        {/* 左：一句话说清是谁、给谁、交付什么 */}
        <div>
          <div
            className="flex items-center gap-3"
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity .8s ease .1s',
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-dot absolute inline-flex h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
            </span>
            <span className="mono-label">网站 · 小程序 · 智能体 · 管理系统</span>
          </div>

          <h1 className="mt-7 text-[clamp(2.05rem,3.9vw,3.45rem)] font-semibold leading-[1.14] tracking-[-0.035em] t-ink">
            <MaskLine show={inView} delay={80}>
              从一张网页，
            </MaskLine>
            <MaskLine show={inView} delay={180}>
              到真正能跑的系统。
            </MaskLine>
          </h1>

          <div
            className="mt-11 flex flex-wrap items-center gap-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(10px)',
              transition:
                'opacity .8s cubic-bezier(.16,1,.3,1) .46s, transform .8s cubic-bezier(.16,1,.3,1) .46s',
            }}
          >
            <a
              href="#system"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#system')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative overflow-hidden bg-[#164A39] px-5 py-3 text-[13px] font-medium text-white"
              style={{ borderRadius: 6 }}
            >
              <span className="relative z-10">看系统实景</span>
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#1E5B45] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative border bd-line bg-paper2 px-5 py-3 text-[13px] font-medium t-ink transition-colors hover:border-[#14161A]"
              style={{ borderRadius: 6 }}
            >
              聊聊需求
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t bd-linesoft pt-5"
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity .9s ease .6s',
            }}
          >
            {[
              ['10+', '已交付项目'],
              ['6', '服务行业'],
              ['3 周', '平均上线'],
              ['3 个月', '免费维护'],
            ].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-1.5">
                <span className="num text-[14.5px] font-semibold t-ink">{v}</span>
                <span className="text-[12.5px] t-sub">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 右：登录后真实界面的一小块，鼠标移动时有轻微立体感 */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(24px)',
            transition:
              'opacity 1s cubic-bezier(.16,1,.3,1) .28s, transform 1s cubic-bezier(.16,1,.3,1) .28s',
          }}
        >
          <div ref={cardRef} className="tilt spot relative">
            <div
              className="relative overflow-hidden border bd-line bg-paper2"
              style={{
                borderRadius: 12,
                boxShadow:
                  '0 1px 0 rgba(20,22,26,0.04), 0 24px 60px -30px rgba(20,22,26,0.34)',
              }}
            >
              {/* 窗口栏 */}
              <div className="flex items-center gap-3 border-b bd-line px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
                  <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
                  <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
                </div>
                <span className="mono-label truncate">今日工作台 · 全渠道</span>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
                  <span className="mono-label">LIVE</span>
                </span>
              </div>

              {/* KPI */}
              <div className="grid grid-cols-3 divide-x divide-[#EDEBE6] border-b bd-line">
                {kpis.map((k) => (
                  <div key={k.label} className="px-4 py-3.5">
                    <div className="mono-label">{k.label}</div>
                    <div className="mt-1.5 flex items-baseline gap-1">
                      <span className="num text-[22px] font-semibold leading-none t-ink">
                        {k.value}
                      </span>
                      <span className="text-[11px] t-sub">{k.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* 工单列表 */}
              <div>
                {rows.map((r, i) => (
                  <div
                    key={r.id}
                    className="row-in flex items-center gap-3 border-b bd-linesoft px-4 py-3 transition-colors duration-300 last:border-0 hover:bg-[#FBFAF8]"
                    style={{
                      animationDelay: `${0.35 + i * 0.08}s`,
                    }}
                  >
                    <span className="num text-[11px] t-sub">{r.id}</span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] t-ink">
                      {r.title}
                    </span>
                    <span className="hidden text-[11px] t-sub sm:inline">
                      {r.owner}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10.5px] font-medium ${toneMap[r.tone]}`}
                    >
                      {r.state}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t bd-line bg-[#FBFAF8] px-4 py-2">
                <span className="mono-label">示例界面 · 非真实数据</span>
                
              </div>
            </div>

            {/* 浮层：制造纵深，鼠标移动时错位 */}
            <div
              className="absolute -bottom-6 -right-5 hidden items-center gap-2.5 border bd-line bg-paper2 px-3 py-2 sm:flex"
              style={{
                borderRadius: 8,
                boxShadow: '0 16px 36px -16px rgba(20,22,26,0.3)',
                transform: 'translateZ(36px)',
              }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-dot absolute inline-flex h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
              </span>
              <span className="text-[11.5px] t-ink">AI 已自动处理 3 条</span>
              <span className="mono-label">刚刚</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
