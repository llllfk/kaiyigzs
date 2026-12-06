import type { Metadata } from 'next';
import './globals.css';

const SITE = {
  name: '凯艺软件开发工作室',
  title: '凯艺软件开发工作室 | 官网、小程序、管理系统定制开发',
  description:
    '从个体户到制造工厂：官网、小程序、独立站、AI 智能体、管理系统与自动化。源码交付、部署上线、三个月维护写进合同。河北泊头，可上门。',
  shareTitle: '凯艺软件开发工作室 | 从一张网页，到真正能跑的系统',
};

// 正式域名兜底：环境变量缺失或被注入成 localhost 时，仍能生成正确的 og:image 绝对地址
const FALLBACK_URL = 'https://kaiyigzs.cn';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const siteUrl =
  rawSiteUrl && /^https?:\/\//.test(rawSiteUrl) && !/localhost|127\.0\.0\.1/.test(rawSiteUrl)
    ? rawSiteUrl.replace(/\/+$/, '')
    : FALLBACK_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    '凯艺软件开发工作室',
    '泊头软件开发',
    '小程序开发',
    '企业官网',
    '独立站',
    'AI 智能体',
    '管理系统定制',
    '自动化工作流',
    '进销存',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: SITE.name,
    title: SITE.shareTitle,
    description: SITE.description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: '凯艺软件开发工作室 · 从一张网页，到真正能跑的系统',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.shareTitle,
    description: SITE.description,
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <noscript>
          {/* 没有 JS 时也要能看到内容 */}
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-paper t-ink antialiased">{children}</body>
    </html>
  );
}
