'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || '提交失败');

      setStatus('success');
      setFormData({ name: '', contact: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const submitText =
    status === 'submitting'
      ? '提交中…'
      : status === 'success'
        ? '已收到，会尽快联系您'
        : status === 'error'
          ? '提交失败，请重试或直接添加微信'
          : '提交需求';

  return (
    <section id="contact" className="border-t bd-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="reveal grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
          <div>
            <div className="mono-label">08 / 聊聊</div>
            <h2 className="mt-4 text-[clamp(1.7rem,3.2vw,2.6rem)] font-semibold leading-[1.2] tracking-[-0.02em] t-ink">
              先说清楚问题，
              <br />
              再谈做不做。
            </h2>
            <p className="mt-5 max-w-[26rem] text-[13.5px] leading-[1.9] t-sub">
              无需先准备方案。说明当前做法、卡点与参与人数即可，我会判断这件事是否值得做成系统。
            </p>

            <div className="mt-9 flex items-start gap-4">
              <div>
                <div className="mono-label">微信</div>
                <div className="mt-1.5 text-[14px] font-medium t-ink">
                  kaiyigzs
                </div>
                <div className="mt-1 text-[11.5px] t-sub">
                  添加时备注「官网」，通过更快
                </div>
              </div>
              <Image
                src="/wechat-qr.png"
                alt="微信二维码"
                width={88}
                height={88}
                className="border bd-line"
                style={{ borderRadius: 8 }}
              />
            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2 border-t bd-linesoft pt-5">
              <span className="text-[11.5px] t-sub">河北 · 泊头</span>
              <span className="text-[11.5px] t-sub">可上门，可远程</span>
              <span className="text-[11.5px] t-sub">工作日 9:00–21:00</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="怎么称呼您"
                required
                disabled={status === 'submitting'}
                className="w-full border border-[#D9D5CC] bg-paper2 px-4 py-3 text-[13px] t-ink outline-none transition-colors placeholder:text-[#A6A9AF] focus:border-[#14161A] disabled:opacity-50"
                style={{ borderRadius: 6 }}
              />
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="微信 / 手机号"
                required
                disabled={status === 'submitting'}
                className="w-full border border-[#D9D5CC] bg-paper2 px-4 py-3 text-[13px] t-ink outline-none transition-colors placeholder:text-[#A6A9AF] focus:border-[#14161A] disabled:opacity-50"
                style={{ borderRadius: 6 }}
              />
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="当前的做法是什么？哪一步最耗时？"
              rows={6}
              required
              disabled={status === 'submitting'}
              className="w-full resize-none border border-[#D9D5CC] bg-paper2 px-4 py-3 text-[13px] leading-relaxed t-ink outline-none transition-colors placeholder:text-[#A6A9AF] focus:border-[#14161A] disabled:opacity-50"
              style={{ borderRadius: 6 }}
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className={`w-full py-3.5 text-[13px] font-medium transition-colors disabled:opacity-70 ${
                status === 'success'
                  ? 'bg-[#EDF3EF] t-accent border border-[#1E5B45]/30'
                  : status === 'error'
                    ? 'bg-[#F5F0EE] text-[#9A4A34] border border-[#9A4A34]/30'
                    : 'bg-[#164A39] text-white hover:opacity-85'
              }`}
              style={{ borderRadius: 6 }}
            >
              {submitText}
            </button>
            <p className="text-[11px] leading-relaxed t-sub">
              仅用于回复本次咨询，不作他用，不群发。
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
