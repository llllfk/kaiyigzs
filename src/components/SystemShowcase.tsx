'use client';

import { useMemo, useState } from 'react';

/* ============================================================
   类型与示例数据
   ============================================================ */

type Status = '待处理' | '处理中' | '已处理';
type ViewId = 'overview' | 'orders' | 'chat' | 'flow' | 'report' | 'settings';

type Order = {
  id: string;
  title: string;
  owner: string;
  status: Status;
  time: string;
  tag: string;
  amount: string;
};

const ORDERS: Order[] = [
  { id: 'WO-1048', title: '铸造车间 3 号炉报工核对', owner: 'AI 自动', status: '已处理', time: '10:24', tag: '生产', amount: '¥ 12,480' },
  { id: 'WO-1047', title: '客户询价转报价单 · 河北恒通', owner: '李工', status: '处理中', time: '10:12', tag: '销售', amount: '¥ 86,000' },
  { id: 'WO-1046', title: '供应商对账单生成 · 8 月', owner: 'AI 自动', status: '已处理', time: '09:58', tag: '财务', amount: '¥ 214,300' },
  { id: 'WO-1045', title: '售后工单派单 · 液压站漏油', owner: '待分派', status: '待处理', time: '09:41', tag: '售后', amount: '—' },
  { id: 'WO-1044', title: '月度出货数据汇总', owner: 'AI 自动', status: '已处理', time: '09:20', tag: '仓储', amount: '—' },
  { id: 'WO-1043', title: '轴承 6308-ZZ 补货申请', owner: '王主管', status: '处理中', time: '09:02', tag: '采购', amount: '¥ 18,600' },
  { id: 'WO-1042', title: '新员工入职权限开通', owner: '待分派', status: '待处理', time: '08:47', tag: '人事', amount: '—' },
  { id: 'WO-1041', title: '铸造砂库存盘点异常复核', owner: 'AI 自动', status: '已处理', time: '08:30', tag: '仓储', amount: '—' },
];

const NAV: { id: ViewId; label: string; badge?: string }[] = [
  { id: 'overview', label: '总览' },
  { id: 'orders', label: '工单', badge: '3' },
  { id: 'chat', label: 'AI 助手' },
  { id: 'flow', label: '流程编排' },
  { id: 'report', label: '报表' },
  { id: 'settings', label: '设置' },
];

const STATUS_CLASS: Record<Status, string> = {
  已处理: 'bg-[#EDF3EF] text-[#1E5B45]',
  处理中: 'bg-[#F3F1E8] text-[#8A6A1F]',
  待处理: 'bg-[#F5F0EE] text-[#9A4A34]',
};

/* ============================================================
   小零件
   ============================================================ */

function Pill({ status }: { status: Status }) {
  return (
    <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] leading-none ${STATUS_CLASS[status]}`}>
      {status}
    </span>
  );
}

function Switch({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onChange}
      className={`relative h-[18px] w-[32px] shrink-0 rounded-full transition-colors ${
        on ? 'bg-[#1E5B45]' : 'bg-[#DAD8D2]'
      }`}
    >
      <span
        className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-all ${
          on ? 'left-[16px]' : 'left-[2px]'
        }`}
      />
    </button>
  );
}

/* ============================================================
   总览
   ============================================================ */

const DAYS = [
  { d: '周一', v: 38 },
  { d: '周二', v: 62 },
  { d: '周三', v: 45 },
  { d: '周四', v: 78 },
  { d: '周五', v: 56 },
  { d: '周六', v: 88 },
  { d: '周日', v: 70 },
];

const KPIS = [
  { id: 'todo', v: '42', l: '待处理工单', sub: '其中 6 条已超时' },
  { id: 'auto', v: '78%', l: '自动完成率', sub: 'AI 直接闭环' },
  { id: 'resp', v: '2.4h', l: '平均响应', sub: '较上月 -0.8h' },
  { id: 'save', v: '126h', l: '本月省下人工', sub: '按 12 个岗位折算' },
];

function Overview({ onOpenOrder }: { onOpenOrder: (id: string) => void }) {
  const [kpi, setKpi] = useState('auto');
  const [day, setDay] = useState(5);
  const active = KPIS.find((k) => k.id === kpi)!;

  return (
    <div className="p-4 md:p-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mono-label">今日 · 10 月 28 日 · 周二</div>
          <div className="mt-1 text-[15px] font-semibold t-ink">工单处理概览</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="mono-label">点卡片切换指标</span>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {KPIS.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setKpi(k.id)}
            className={`border p-2.5 text-left transition-colors ${
              kpi === k.id
                ? 'border-[#1E5B45] bg-[#EDF3EF]'
                : 'bd-linesoft bg-paper2 hover:border-[#14161A]'
            }`}
            style={{ borderRadius: 6 }}
          >
            <div className="num text-[17px] font-semibold t-ink">{k.v}</div>
            <div className="mt-0.5 text-[11px] t-sub">{k.l}</div>
          </button>
        ))}
      </div>

      <div className="mb-4 border bd-linesoft p-3" style={{ borderRadius: 6 }}>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[12px] font-medium t-ink">近 7 天 · {active.l}</span>
          <span className="mono-label">
            {DAYS[day].d} · {Math.round((DAYS[day].v * Number(active.v.replace(/[^\d.]/g, ''))) / 100)}
            {active.v.includes('%') ? '%' : ' 单'}
          </span>
        </div>
        <div className="flex h-[92px] items-end gap-1.5">
          {DAYS.map((b, i) => (
            <button
              key={b.d}
              type="button"
              onClick={() => setDay(i)}
              className="group flex h-full flex-1 flex-col items-center justify-end"
              aria-label={`${b.d} ${b.v}`}
            >
              <span
                className={`bar-in w-full max-w-[52px] rounded-t-sm transition-colors ${
                  day === i ? 'bg-[#1E5B45]' : 'bg-[#1E5B45] group-hover:bg-[#2F7A5E]'
                }`}
                style={{
                  height: `${b.v}%`,
                  opacity: day === i ? 1 : 0.16 + (b.v / 100) * 0.5,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            </button>
          ))}
        </div>
        <div className="mt-1.5 flex gap-1.5">
          {DAYS.map((b, i) => (
            <span
              key={b.d}
              className={`flex-1 text-center text-[9.5px] ${day === i ? 't-accent' : 't-sub'}`}
            >
              {b.d}
            </span>
          ))}
        </div>
      </div>

      <div className="border bd-linesoft" style={{ borderRadius: 6 }}>
        <div className="flex items-center justify-between border-b bd-linesoft bg-[#FBFAF8] px-3 py-1.5">
          <span className="mono-label">最近处理</span>
          <span className="mono-label">点一行看详情 →</span>
        </div>
        {ORDERS.slice(0, 4).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onOpenOrder(o.id)}
            className="flex w-full items-center gap-3 border-b bd-linesoft px-3 py-2 text-left last:border-0 hover:bg-[#FBFAF8]"
          >
            <span className="num text-[10.5px] t-sub">{o.id}</span>
            <span className="min-w-0 flex-1 truncate text-[12px] t-ink">{o.title}</span>
            <span className="hidden text-[10.5px] t-sub sm:block">{o.owner}</span>
            <Pill status={o.status} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   工单
   ============================================================ */

const FILTERS: ('全部' | Status)[] = ['全部', '待处理', '处理中', '已处理'];
const PAGE_SIZE = 5;

function Orders({
  query,
  selected,
  onSelect,
}: {
  query: string;
  selected: string;
  onSelect: (id: string) => void;
}) {
  const [filter, setFilter] = useState<'全部' | Status>('全部');
  const [page, setPage] = useState(0);
  const [checked, setChecked] = useState<string[]>([]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORDERS.filter((o) => {
      const okStatus = filter === '全部' || o.status === filter;
      const okQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.tag.toLowerCase().includes(q) ||
        o.owner.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [filter, query]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const rows = list.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const allChecked = rows.length > 0 && rows.every((r) => checked.includes(r.id));

  const toggleAll = () => {
    if (allChecked) setChecked(checked.filter((id) => !rows.some((r) => r.id === id)));
    else setChecked([...new Set([...checked, ...rows.map((r) => r.id)])]);
  };

  return (
    <div className="flex h-full min-h-[440px] flex-col p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setPage(0);
            }}
            className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
              filter === f
                ? 'border-[#14161A] bg-[#14161A] text-white'
                : 'bd-line t-sub hover:border-[#14161A] hover:text-[#14161A]'
            }`}
          >
            {f}
            {f !== '全部' && (
              <span className="ml-1 opacity-60">{ORDERS.filter((o) => o.status === f).length}</span>
            )}
          </button>
        ))}
        <span className="ml-auto mono-label">
          共 {list.length} 条{query && ` · 搜索「${query}」`}
        </span>
      </div>

      <div className="flex-1 overflow-x-auto border bd-linesoft" style={{ borderRadius: 6 }}>
        <div className="min-w-[400px]">
          <div className="grid grid-cols-[16px_54px_1fr_56px_58px] items-center gap-2 border-b bd-linesoft bg-[#FBFAF8] px-2.5 py-1.5">
            <button
              type="button"
              onClick={toggleAll}
              aria-label="全选"
              className={`h-3 w-3 rounded-[3px] border ${
                allChecked ? 'border-[#1E5B45] bg-[#1E5B45]' : 'bd-line bg-paper2'
              }`}
            />
            {['编号', '工单', '处理人', '状态'].map((h) => (
              <span key={h} className="mono-label">
                {h}
              </span>
            ))}
          </div>

          {rows.length === 0 && (
            <div className="px-3 py-10 text-center text-[12px] t-sub">没有匹配的工单，换个关键词试试</div>
          )}

          {rows.map((o) => {
            const isOn = selected === o.id;
            return (
              <div
                key={o.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelect(o.id)}
                onKeyDown={(e) => e.key === 'Enter' && onSelect(o.id)}
                className={`grid cursor-pointer grid-cols-[16px_54px_1fr_56px_58px] items-center gap-2 border-b bd-linesoft px-2.5 py-2 last:border-0 ${
                  isOn ? 'bg-[#EDF3EF]' : 'hover:bg-[#FBFAF8]'
                }`}
              >
                <span
                  role="checkbox"
                  aria-checked={checked.includes(o.id)}
                  tabIndex={-1}
                  onClick={(e) => {
                    e.stopPropagation();
                    setChecked(
                      checked.includes(o.id)
                        ? checked.filter((id) => id !== o.id)
                        : [...checked, o.id],
                    );
                  }}
                  className={`h-3 w-3 rounded-[3px] border ${
                    checked.includes(o.id) ? 'border-[#1E5B45] bg-[#1E5B45]' : 'bd-line bg-paper2'
                  }`}
                />
                <span className="num text-[10.5px] t-sub">{o.id}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] t-ink">{o.title}</span>
                  <span className="mt-0.5 block truncate text-[10px] t-sub">
                    {o.tag} · {o.time} · {o.amount}
                  </span>
                </span>
                <span className="truncate text-[10.5px] t-sub">{o.owner}</span>
                <Pill status={o.status} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] t-sub">
          {checked.length > 0 ? `已选 ${checked.length} 条` : `第 ${safePage + 1} / ${pages} 页`}
        </span>
        <div className="flex items-center gap-1.5">
          {checked.length > 0 && (
            <button
              type="button"
              onClick={() => setChecked([])}
              className="rounded border bd-line px-2 py-1 text-[10.5px] t-sub hover:border-[#14161A] hover:text-[#14161A]"
            >
              批量派单
            </button>
          )}
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage(safePage - 1)}
            className="rounded border bd-line px-2 py-1 text-[10.5px] t-sub disabled:opacity-40 hover:border-[#14161A] hover:text-[#14161A]"
          >
            上一页
          </button>
          <button
            type="button"
            disabled={safePage >= pages - 1}
            onClick={() => setPage(safePage + 1)}
            className="rounded border bd-line px-2 py-1 text-[10.5px] t-sub disabled:opacity-40 hover:border-[#14161A] hover:text-[#14161A]"
          >
            下一页
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   详情面板
   ============================================================ */

function Detail({ id, onClose }: { id: string; onClose: () => void }) {
  const order = ORDERS.find((o) => o.id === id);
  const [note, setNote] = useState('');
  const [done, setDone] = useState<string[]>([]);

  if (!order) {
    return (
      <div className="hidden border-l bd-linesoft p-4 md:block">
        <div className="mono-label">详情</div>
        <p className="mt-3 text-[11.5px] leading-relaxed t-sub">点左侧任意一行，这里会展开完整工单。</p>
      </div>
    );
  }

  const steps = [
    { t: '创建', d: `${order.time} · 系统自动`, ok: true },
    { t: '分派', d: order.owner === '待分派' ? '等待主管指派' : `已指派 ${order.owner}`, ok: order.owner !== '待分派' },
    { t: '处理', d: order.status === '待处理' ? '未开始' : '执行中', ok: order.status !== '待处理' },
    { t: '归档', d: order.status === '已处理' ? '已归档' : '待完成', ok: order.status === '已处理' },
  ];

  return (
    <div className="border-t bd-linesoft p-4 md:border-l md:border-t-0">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="mono-label">{order.id}</div>
          <div className="mt-1 text-[12.5px] font-medium leading-snug t-ink">{order.title}</div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 whitespace-nowrap rounded border bd-line px-1.5 py-0.5 text-[10px] t-sub hover:border-[#14161A] hover:text-[#14161A]"
        >
          收起
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Pill status={order.status} />
        <span className="rounded border bd-line px-1.5 py-0.5 text-[10px] t-sub">{order.tag}</span>
        <span className="num text-[10px] t-sub">{order.amount}</span>
      </div>

      <div className="mt-4 space-y-2.5">
        {steps.map((s, i) => (
          <div key={s.t} className="flex gap-2">
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[8px] ${
                s.ok ? 'border-[#1E5B45] bg-[#1E5B45] text-white' : 'bd-line bg-paper2 t-sub'
              }`}
            >
              {s.ok ? '✓' : i + 1}
            </span>
            <div className="min-w-0">
              <div className="text-[11.5px] t-ink">{s.t}</div>
              <div className="text-[10px] leading-relaxed t-sub">{s.d}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t bd-linesoft pt-3">
        <div className="mono-label mb-1.5">处理动作</div>
        <div className="flex flex-wrap gap-1.5">
          {['催办', '改派', '加备注'].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setDone([...new Set([...done, a])])}
              className={`rounded border px-2 py-1 text-[10.5px] transition-colors ${
                done.includes(a)
                  ? 'border-[#1E5B45] bg-[#EDF3EF] t-accent'
                  : 'bd-line t-sub hover:border-[#14161A] hover:text-[#14161A]'
              }`}
            >
              {done.includes(a) ? `已${a}` : a}
            </button>
          ))}
        </div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="写一句备注，回车提交"
          className="mt-2 w-full rounded border bd-line bg-[#FBFAF8] px-2 py-1.5 text-[11px] t-ink outline-none placeholder:text-[#A6A9AF] focus:border-[#1E5B45]"
        />
        {note && <div className="mt-1 text-[10px] t-accent">按回车后这条备注会写进操作日志</div>}
      </div>
    </div>
  );
}

/* ============================================================
   AI 助手
   ============================================================ */

type Msg =
  | { role: 'user'; text: string }
  | { role: 'ai'; text: string; tool?: { name: string; rows: number; json: string } };

const QUICK = ['上周哪些型号低于安全库存？', '把今天的报工汇总一下', '这个月谁的对账还没交'];

function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'user', text: '上周哪些型号的轴承低于安全库存？帮我出一份补货建议' },
    {
      role: 'ai',
      text: '查到 3 个型号低于安全库存：6205-2RS 剩 48 套（安全 120）、6308-ZZ 剩 22 套（安全 80）、NU206 剩 15 套（安全 60）。按近三个月出库速度，建议分别补 200 / 150 / 120 套，优先 6308-ZZ。',
      tool: { name: '查询库存表', rows: 3, json: '{"table":"stock","where":"qty < safety","rows":3}' },
    },
  ]);
  const [input, setInput] = useState('');
  const [openTool, setOpenTool] = useState<number | null>(null);
  const [thinking, setThinking] = useState(false);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || thinking) return;
    setMsgs((m) => [...m, { role: 'user', text: t }]);
    setInput('');
    setThinking(true);
    window.setTimeout(() => {
      setMsgs((m) => [
        ...m,
        {
          role: 'ai',
          text: '已按您的条件查过库：这条问题涉及订单表和库存表两张表，我在下面把关键字段列出来了。要我把结果直接生成单据，点右下角动作就行。',
          tool: { name: '联合查询 · 订单 × 库存', rows: 5, json: '{"tables":["orders","stock"],"join":"sku","rows":5}' },
        },
      ]);
      setThinking(false);
      setOpenTool(null);
    }, 900);
  };

  return (
    <div className="flex h-full min-h-[440px] flex-col p-4 md:p-5">
      <div className="mb-3 flex items-center gap-2 border-b bd-linesoft pb-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
        <span className="mono-label">智能助手 · 已接入库存 / 订单 / 财务库</span>
        <span className="ml-auto mono-label hidden sm:block">上下文 3 轮</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1" style={{ maxHeight: 300 }}>
        {msgs.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[82%] rounded-lg rounded-br-sm bg-[#14161A] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white">
                {m.text}
              </div>
            </div>
          ) : (
            <div key={i} className="flex gap-2">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF3EF] text-[9px] t-accent">
                AI
              </div>
              <div className="min-w-0 max-w-[86%]">
                {m.tool && (
                  <button
                    type="button"
                    onClick={() => setOpenTool(openTool === i ? null : i)}
                    className="mb-1.5 flex w-full items-center gap-1.5 rounded border bd-line bg-[#FBFAF8] px-2 py-1 text-left hover:border-[#1E5B45]"
                  >
                    <span className="mono-label">调用 · {m.tool.name}</span>
                    <span className="mono-label text-[#1E5B45]">成功 · {m.tool.rows} 行</span>
                    <span className="ml-auto mono-label">{openTool === i ? '收起' : '看参数'}</span>
                  </button>
                )}
                {m.tool && openTool === i && (
                  <pre className="mb-1.5 overflow-x-auto rounded border bd-linesoft bg-[#14161A] px-2 py-1.5 text-[10px] leading-relaxed text-[#B9D9C9]">
                    {m.tool.json}
                  </pre>
                )}
                <div className="rounded-lg rounded-tl-sm border bd-line bg-paper2 px-3.5 py-2.5 text-[12.5px] leading-[1.85] t-ink">
                  {m.text}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {['生成采购单', '发给采购负责人', '导出 Excel'].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => send(b)}
                      className="rounded border bd-line px-2 py-1 text-[11px] t-sub hover:border-[#14161A] hover:text-[#14161A]"
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ),
        )}

        {thinking && (
          <div className="flex gap-2">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF3EF] text-[9px] t-accent">
              AI
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border bd-line bg-paper2 px-3 py-2.5">
              <span className="dot-1 h-1.5 w-1.5 rounded-full bg-[#6A6E76]" />
              <span className="dot-2 h-1.5 w-1.5 rounded-full bg-[#6A6E76]" />
              <span className="dot-3 h-1.5 w-1.5 rounded-full bg-[#6A6E76]" />
              <span className="ml-1 text-[11px] t-sub">正在查库…</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => send(q)}
            className="rounded-full border bd-line px-2.5 py-1 text-[10.5px] t-sub hover:border-[#1E5B45] hover:text-[#1E5B45]"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-2.5 flex items-center gap-2 rounded-lg border bd-line bg-[#FBFAF8] px-3 py-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="问点具体的，比如「6308-ZZ 还能撑几天」"
          className="min-w-0 flex-1 bg-transparent text-[12px] t-ink outline-none placeholder:text-[#A6A9AF]"
        />
        <button
          type="submit"
          className="rounded bg-[#14161A] px-2.5 py-1 text-[11px] text-white disabled:opacity-40"
          disabled={!input.trim()}
        >
          发送
        </button>
      </form>
    </div>
  );
}

/* ============================================================
   流程编排
   ============================================================ */

type Node = {
  id: string;
  t: string;
  d: string;
  type: string;
  fields: [string, string][];
  on: boolean;
};

const NODES: Node[] = [
  { id: 'n1', t: '触发', d: '客户在官网表单提交询价', type: '触发器', fields: [['来源', '官网 / 表单 #3'], ['频率', '实时']], on: true },
  { id: 'n2', t: '校验', d: '必填项与格式自动检查', type: '规则', fields: [['必填', '型号 / 数量 / 交期'], ['失败处理', '退回并提醒']], on: true },
  { id: 'n3', t: 'AI 抽取', d: '从描述里拆出型号、数量、交期', type: '大模型', fields: [['模型', 'doubao-pro'], ['温度', '0.2'], ['兜底', '人工复核']], on: true },
  { id: 'n4', t: '写入', d: '生成报价单并写入数据库', type: '动作', fields: [['目标表', 'quotation'], ['幂等键', 'order_no']], on: true },
  { id: 'n5', t: '通知', d: '推送到企业微信对应负责人', type: '动作', fields: [['接收人', '销售组'], ['模板', '报价待确认']], on: false },
];

function FlowView() {
  const [nodes, setNodes] = useState(NODES);
  const [active, setActive] = useState('n3');
  const [running, setRunning] = useState(-1);

  const node = nodes.find((n) => n.id === active)!;

  const run = () => {
    if (running >= 0) return;
    let i = 0;
    setRunning(0);
    const timer = window.setInterval(() => {
      i += 1;
      if (i >= nodes.length) {
        window.clearInterval(timer);
        setRunning(-1);
      } else {
        setRunning(i);
      }
    }, 420);
  };

  return (
    <div className="grid h-full min-h-[440px] grid-cols-1 md:grid-cols-[1fr_236px]">
      <div className="p-4 md:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="mono-label">流程 · 询价到报价</div>
            <div className="mt-1 text-[13px] t-ink">今日已执行 37 次 · 平均 4.2 秒</div>
          </div>
          <button
            type="button"
            onClick={run}
            className="rounded border border-[#14161A] bg-[#14161A] px-2.5 py-1.5 text-[11px] text-white disabled:opacity-60"
            disabled={running >= 0}
          >
            {running >= 0 ? '执行中…' : '试运行一次'}
          </button>
        </div>

        <div>
          {nodes.map((n, i) => {
            const isRun = running >= 0 && i <= running;
            return (
              <div key={n.id} className="relative flex gap-3 pb-4 last:pb-0">
                {i < nodes.length - 1 && (
                  <span
                    className="absolute left-[11px] top-6 h-[calc(100%-16px)] w-px"
                    style={{ background: isRun ? '#1E5B45' : '#E2E0DA', opacity: isRun ? 0.45 : 1 }}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActive(n.id)}
                  className={`relative z-10 mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border text-[9px] transition-colors ${
                    isRun
                      ? 'border-[#1E5B45] bg-[#1E5B45] text-white'
                      : active === n.id
                        ? 'border-[#1E5B45] bg-[#EDF3EF] t-accent'
                        : 'bd-line bg-paper2 t-sub'
                  }`}
                >
                  {isRun ? '✓' : i + 1}
                </button>
                <button
                  type="button"
                  onClick={() => setActive(n.id)}
                  className={`flex-1 rounded border px-3 py-2 text-left transition-colors ${
                    active === n.id ? 'border-[#1E5B45] bg-[#FBFAF8]' : 'border-transparent hover:bg-[#FBFAF8]'
                  }`}
                >
                  <span className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[12.5px] font-medium t-ink">{n.t}</span>
                    <span className="rounded bg-[#F1F0EC] px-1 py-0.5 text-[9px] t-sub">{n.type}</span>
                    {!n.on && <span className="text-[9px] text-[#9A4A34]">已停用</span>}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed t-sub">{n.d}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 border-t bd-linesoft pt-3">
          {[
            ['节省人工', '3 小时/天'],
            ['出错率', '4% → 0.3%'],
            ['留痕', '每步可回放'],
          ].map(([l, v]) => (
            <div key={l}>
              <div className="mono-label">{l}</div>
              <div className="mt-0.5 text-[11px] t-ink">{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t bd-linesoft p-4 md:border-l md:border-t-0">
        <div className="flex items-center justify-between">
          <span className="mono-label">节点配置</span>
          <Switch
            on={node.on}
            onChange={() =>
              setNodes(nodes.map((n) => (n.id === node.id ? { ...n, on: !n.on } : n)))
            }
          />
        </div>
        <div className="mt-2 text-[12.5px] font-medium t-ink">{node.t}</div>
        <div className="mt-0.5 text-[11px] leading-relaxed t-sub">{node.d}</div>
        <div className="mt-3 space-y-2">
          {node.fields.map(([k, v]) => (
            <div key={k} className="border-b bd-linesoft pb-1.5 last:border-0">
              <div className="mono-label">{k}</div>
              <div className="mt-0.5 text-[11px] t-ink">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded border bd-linesoft bg-[#FBFAF8] p-2">
          <div className="mono-label">最近一次</div>
          <div className="mt-0.5 text-[10.5px] leading-relaxed t-sub">
            {node.on ? '10:24 · 成功 · 耗时 1.8s' : '已停用，不参与执行'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   报表
   ============================================================ */

const REPORT: Record<string, { l: string; v: number; n: string }[]> = {
  按类型: [
    { l: '生产报工', v: 92, n: '1,284 单' },
    { l: '销售报价', v: 74, n: '986 单' },
    { l: '采购补货', v: 58, n: '412 单' },
    { l: '售后派单', v: 36, n: '208 单' },
  ],
  按人: [
    { l: 'AI 自动', v: 88, n: '2,410 单' },
    { l: '李工', v: 52, n: '318 单' },
    { l: '王主管', v: 34, n: '146 单' },
    { l: '待分派', v: 12, n: '26 单' },
  ],
  按周: [
    { l: '第 40 周', v: 66, n: '742 单' },
    { l: '第 41 周', v: 78, n: '864 单' },
    { l: '第 42 周', v: 71, n: '802 单' },
    { l: '第 43 周', v: 88, n: '986 单' },
  ],
};

function Report() {
  const [dim, setDim] = useState<keyof typeof REPORT>('按类型');

  return (
    <div className="p-4 md:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="mono-label">报表 · 本月</div>
          <div className="mt-1 text-[15px] font-semibold t-ink">工单处理分布</div>
        </div>
        <div className="flex gap-1.5">
          {(Object.keys(REPORT) as (keyof typeof REPORT)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDim(k)}
              className={`rounded border px-2 py-1 text-[10.5px] ${
                dim === k ? 'border-[#14161A] bg-[#14161A] text-white' : 'bd-line t-sub hover:border-[#14161A]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {REPORT[dim].map((r) => (
          <div key={r.l}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-[12px] t-ink">{r.l}</span>
              <span className="num text-[10.5px] t-sub">{r.n}</span>
            </div>
            <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#EFEDE8]">
              <div
                className="h-full rounded-full bg-[#1E5B45] transition-all duration-500"
                style={{ width: `${r.v}%`, opacity: 0.55 + (r.v / 100) * 0.45 }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t bd-linesoft pt-4 md:grid-cols-4">
        {[
          ['总计', '2,890 单'],
          ['自动完成', '78%'],
          ['超时', '6 单'],
          ['平均时长', '2.4 小时'],
        ].map(([l, v]) => (
          <div key={l} className="border bd-linesoft p-2.5" style={{ borderRadius: 6 }}>
            <div className="mono-label">{l}</div>
            <div className="mt-1 num text-[14px] font-semibold t-ink">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   设置
   ============================================================ */

function Settings() {
  const [opts, setOpts] = useState([
    { k: 'AI 自动处理', d: '低风险工单由 AI 直接闭环', on: true },
    { k: '超时提醒', d: '超过 4 小时未处理，推给主管', on: true },
    { k: '企业微信通知', d: '状态变更实时推送', on: true },
    { k: '每日早报', d: '每天 8:30 汇总昨日数据', on: false },
    { k: '操作日志留痕', d: '保留 24 个月，可回放', on: true },
  ]);

  return (
    <div className="p-4 md:p-5">
      <div className="mono-label">设置 · 自动化与通知</div>
      <div className="mt-3 border bd-linesoft" style={{ borderRadius: 6 }}>
        {opts.map((o, i) => (
          <div
            key={o.k}
            className={`flex items-center gap-3 px-3 py-2.5 ${i !== opts.length - 1 ? 'border-b bd-linesoft' : ''}`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12px] t-ink">{o.k}</div>
              <div className="mt-0.5 text-[10.5px] t-sub">{o.d}</div>
            </div>
            <Switch
              on={o.on}
              onChange={() => setOpts(opts.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))}
            />
          </div>
        ))}
      </div>

      <div className="mono-label mt-5">角色与权限</div>
      <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
        {[
          ['超管', '全部'],
          ['主管', '看板 / 审批'],
          ['员工', '只看自己'],
          ['AI', '只读 + 执行'],
        ].map(([r, p]) => (
          <div key={r} className="border bd-linesoft p-2.5" style={{ borderRadius: 6 }}>
            <div className="text-[11.5px] t-ink">{r}</div>
            <div className="mt-0.5 text-[10px] t-sub">{p}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   外壳
   ============================================================ */

export default function SystemShowcase() {
  const [view, setView] = useState<ViewId>('overview');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('WO-1047');
  const [bell, setBell] = useState(false);
  const [read, setRead] = useState(false);

  const openOrder = (id: string) => {
    setSelected(id);
    setView('orders');
  };

  const titles: Record<ViewId, string> = {
    overview: '总览',
    orders: '工单',
    chat: 'AI 助手',
    flow: '流程编排',
    report: '报表',
    settings: '设置',
  };

  return (
    <section id="system" className="relative py-4 md:py-6">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-8">
        <div className="relative overflow-hidden rounded-[22px] bg-[#0E2A21] px-6 py-16 md:rounded-[30px] md:px-12 md:py-24">
        <div className="reveal mb-10 max-w-[42rem] on-dark">
          <div className="mono-label">01 / 系统实景</div>
          <h2 className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.028em] text-balance t-ink">
            每天打开的就是这个界面
          </h2>
          <p className="mt-4 max-w-[46ch] text-[14px] leading-[1.9] t-sub">
            不是效果图，而是可点击、可检索、可执行的真实后台：切换模块、筛选工单、查看详情、向 AI 提问、调整流程节点，均在此完成。这里展示的是其中一套生产管理后台，官网、小程序、独立站与智能体按同一标准交付。
          </p>
        </div>

        <div className="reveal reveal-d1">
          <div
            className="overflow-hidden border bd-line bg-paper2"
            style={{ borderRadius: 12, boxShadow: '0 24px 60px -40px rgba(20,22,26,0.35)' }}
          >
            {/* 顶栏 */}
            <div className="flex items-center gap-3 border-b bd-line px-3 py-2">
              <div className="hidden gap-1.5 sm:flex">
                <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
                <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
                <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
              </div>
              <span className="mono-label hidden md:block">ky-erp</span>
              <span className="mono-label hidden md:block">/</span>
              <span className="mono-label t-accent">{titles[view]}</span>

              <div className="ml-auto flex items-center gap-1.5">
                <div className="flex items-center gap-1.5 rounded border bd-line bg-[#FBFAF8] px-2 py-1">
                  <span className="text-[10px] t-sub">⌕</span>
                  <input
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setView('orders');
                    }}
                    placeholder="搜工单号 / 客户 / 型号"
                    className="w-[128px] bg-transparent text-[11px] t-ink outline-none placeholder:text-[#A6A9AF] sm:w-[168px]"
                  />
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setBell(!bell);
                      setRead(true);
                    }}
                    className="relative rounded border bd-line px-2 py-1 text-[11px] t-sub hover:border-[#14161A]"
                  >
                    通知
                    {!read && (
                      <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#9A4A34]" />
                    )}
                  </button>
                  {bell && (
                    <div
                      className="absolute right-0 top-8 z-20 w-[220px] border bd-line bg-paper2 p-2"
                      style={{ borderRadius: 8, boxShadow: '0 18px 40px -24px rgba(20,22,26,0.45)' }}
                    >
                      {[
                        ['WO-1045 已超时 2 小时', '09:41'],
                        ['供应商对账已生成，待确认', '09:58'],
                        ['库存 6308-ZZ 低于安全线', '08:20'],
                      ].map(([t, d]) => (
                        <div key={t} className="border-b bd-linesoft px-1 py-1.5 last:border-0">
                          <div className="text-[11px] leading-snug t-ink">{t}</div>
                          <div className="mono-label mt-0.5">{d}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <span className="hidden items-center gap-1.5 rounded border bd-line px-2 py-1 sm:flex">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1E5B45] text-[8px] text-white">
                    周
                  </span>
                  <span className="text-[10.5px] t-sub">管理员</span>
                </span>
              </div>
            </div>

            {/* 主体 */}
            <div className="grid grid-cols-1 md:grid-cols-[168px_1fr]">
              <aside className="hidden border-r bd-linesoft p-2.5 md:block">
                <div className="mono-label px-2 py-1.5">工作台</div>
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setView(n.id)}
                    className={`mb-0.5 flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[12.5px] transition-colors ${
                      view === n.id ? 'bg-[#EDF3EF] font-medium t-accent' : 't-sub hover:bg-[#FBFAF8] hover:text-[#14161A]'
                    }`}
                  >
                    {n.label}
                    {n.badge && (
                      <span className="ml-auto rounded bg-[#F5F0EE] px-1 text-[9px] text-[#9A4A34]">
                        {n.badge}
                      </span>
                    )}
                  </button>
                ))}
                <div className="mt-4 rounded border bd-linesoft p-2">
                  <div className="mono-label">同步状态</div>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
                    <span className="text-[10px] t-sub">金蝶 / 企微 已对齐</span>
                  </div>
                </div>
              </aside>

              {/* 移动端导航 */}
              <div className="flex gap-1.5 overflow-x-auto border-b bd-linesoft p-2 md:hidden">
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setView(n.id)}
                    className={`shrink-0 rounded px-2 py-1 text-[11px] ${
                      view === n.id ? 'bg-[#14161A] text-white' : 'border bd-line t-sub'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>

              <div className="min-w-0">
                {view === 'overview' && <Overview onOpenOrder={openOrder} />}
                {view === 'orders' && (
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_258px]">
                    <Orders query={query} selected={selected} onSelect={setSelected} />
                    <Detail id={selected} onClose={() => setSelected('')} />
                  </div>
                )}
                {view === 'chat' && <Chat />}
                {view === 'flow' && <FlowView />}
                {view === 'report' && <Report />}
                {view === 'settings' && <Settings />}
              </div>
            </div>

            {/* 状态栏 */}
            <div className="flex flex-wrap items-center gap-3 border-t bd-line bg-[#FBFAF8] px-3 py-1.5">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E5B45]" />
                <span className="mono-label">在线</span>
              </span>
              <span className="mono-label">数据同步 10:24</span>
              <span className="mono-label hidden sm:block">v2.4.1</span>
              <span className="ml-auto mono-label">示例数据 · 非真实业务</span>
            </div>
          </div>

          <p className="mt-3 text-[11.5px] t-sub">
            上面这块是可以真的点的：切模块、筛状态、搜工单、看详情、问 AI、改流程配置、试运行一遍流程。正式交付的系统会换成您的业务字段、您的权限和您的数据源。
          </p>
        </div>
      </div>
    </div>
    </section>
  );
}
