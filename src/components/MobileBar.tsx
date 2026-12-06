'use client';

import { useEffect, useState } from 'react';

export default function MobileBar() {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 520;
      const c = document.getElementById('contact');
      const atContact = c
        ? c.getBoundingClientRect().top < window.innerHeight - 140
        : false;
      setShown(past && !atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText('kaiyigzs');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = 'kaiyigzs';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      aria-hidden={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E0DA] bg-[#FBFAF8]/95 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${
        shown ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-center gap-2.5 px-4 py-2.5">
        <button
          type="button"
          onClick={copy}
          className="flex-1 border border-[#D9D5CC] bg-white py-3 text-[13px] font-medium t-ink transition-colors active:bg-[#F2F0EC]"
          style={{ borderRadius: 6 }}
        >
          {copied ? '微信号已复制' : '复制微信 kaiyigzs'}
        </button>
        <a
          href="#contact"
          className="flex-1 bg-[#164A39] py-3 text-center text-[13px] font-medium text-white"
          style={{ borderRadius: 6 }}
        >
          提交需求
        </a>
      </div>
    </div>
  );
}
