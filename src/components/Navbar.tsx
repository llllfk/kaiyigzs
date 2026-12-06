'use client';

import { useState, useEffect } from 'react';

const navLinks = [
  { label: '系统实景', href: '#system' },
  { label: '能做什么', href: '#capabilities' },
  { label: '适合谁', href: '#audience' },
  { label: '接入', href: '#integrations' },
  { label: '合作方式', href: '#engage' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 当前所在章节
  useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive('#' + hit.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.6, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // 全屏菜单打开时锁滚动 + Esc 关闭
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    const run = () => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (wasOpen) {
      requestAnimationFrame(() => requestAnimationFrame(run));
    } else {
      run();
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          open
            ? 'bg-paper'
            : scrolled
              ? 'bg-paper-85 backdrop-blur-xl border-b bd-line'
              : 'border-b border-transparent'
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1180px] items-center justify-between px-6 transition-[height] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:px-10 ${
            scrolled ? 'h-[58px]' : 'h-16'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => go(e, '#top')}
            className="group flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full bg-[#1E5B45] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-125"
            />
            <span className="text-[17.5px] font-semibold leading-none tracking-[-0.02em] t-ink">
              凯艺软件开发工作室
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex lg:gap-9">
            {navLinks.map((l) => {
              const on = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className={`group relative text-[13px] transition-colors duration-200 hover-ink ${
                    on ? 't-ink' : 't-sub'
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-[#1E5B45] transition-[width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      on ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => go(e, '#contact')}
              className="group relative overflow-hidden bg-[#164A39] px-4 py-2 text-[13px] font-medium text-white"
              style={{ borderRadius: 6 }}
            >
              <span className="relative z-10">聊聊需求</span>
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#1E5B45] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="relative z-[60] flex flex-col gap-[5px] p-2 md:hidden"
            aria-label={open ? '关闭菜单' : '展开菜单'}
            aria-expanded={open}
          >
            <span
              className={`block h-[1.5px] w-5 bg-[#14161A] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${
                open ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[#14161A] transition-opacity duration-200 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[#14161A] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${
                open ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* 窄屏全屏菜单 */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-paper md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        } transition-[opacity,visibility] duration-400`}
      >
        <div className="flex h-full flex-col px-6 pb-9 pt-[84px]">
          <nav className="flex-1">
            {navLinks.map((l, i) => {
              const on = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="group flex items-center gap-4 border-b bd-line py-4"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'none' : 'translateY(14px)',
                    transition: 'opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1)',
                    transitionDelay: `${open ? i * 55 + 90 : 0}ms`,
                  }}
                >
                  <span className="mono-label w-6 shrink-0">
                    0{i + 1}
                  </span>
                  <span
                    className={`text-[23px] font-semibold tracking-[-0.02em] ${
                      on ? 't-ink' : 't-ink/70'
                    }`}
                  >
                    {l.label}
                  </span>
                  {on && (
                    <span className="h-[6px] w-[6px] rounded-full bg-[#1E5B45]" />
                  )}
                  <span className="ml-auto text-[15px] t-sub opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    ↓
                  </span>
                </a>
              );
            })}
          </nav>

          <p
            className="mt-9 max-w-[17rem] text-[13px] leading-[1.9] t-sub"
            style={{
              opacity: open ? 1 : 0,
              transition: 'opacity .5s ease .34s',
            }}
          >
            从一张网页，到一套能跑的系统。先聊聊您现在卡在哪一步。
          </p>

          <a
            href="#contact"
            onClick={(e) => go(e, '#contact')}
            className="mt-8 block bg-[#164A39] py-3.5 text-center text-[15px] font-medium text-white"
            style={{
              borderRadius: 6,
              opacity: open ? 1 : 0,
              transform: open ? 'none' : 'translateY(14px)',
              transition: 'opacity .5s cubic-bezier(.16,1,.3,1) .36s, transform .5s cubic-bezier(.16,1,.3,1) .36s',
            }}
          >
            聊聊需求
          </a>

          <div
            className="mt-6 flex items-center justify-between"
            style={{
              opacity: open ? 1 : 0,
              transition: 'opacity .5s ease .44s',
            }}
          >
            <span className="mono-label">河北 · 泊头</span>
            <span className="mono-label">微信 18233762296</span>
          </div>
        </div>
      </div>
    </>
  );
}
