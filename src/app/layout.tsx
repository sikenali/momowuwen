import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { LayoutContent } from './layout-client';
import { iconFontCss } from '@/lib/icon-font';
import './globals.css';
import './fonts.generated.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.title,
    locale: 'zh_CN',
    type: 'website',
    images: [
      {
        url: '/images/cover-default.svg',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/images/cover-default.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
    >
      <head>
        {/* 静态托管在弱网下 chunk 请求可能超时/被中断，捕获 ChunkLoadError 后自动刷新恢复（限次防死循环） */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(window.__chunkRetryInstalled)return;window.__chunkRetryInstalled=true;var K="__chunk_retry_state";function isChunkErr(x){var m=typeof x==="string"?x:(x&&(x.message||(x.reason&&x.reason.message)))||"";return m.indexOf("ChunkLoadError")!==-1||/Loading chunk \\S+ failed/.test(m)}function isChunkScript(t){if(!t||t.tagName!=="SCRIPT")return false;var s=t.src||(t.getAttribute&&t.getAttribute("src"))||"";return /\\/_next\\/static\\/chunks\\//.test(s)}function retry(){try{var n=Date.now(),raw=sessionStorage.getItem(K),st=raw?JSON.parse(raw):{count:0,ts:0};if(n-st.ts>120000)st.count=0;if(st.count>=3)return;st.count++;st.ts=n;sessionStorage.setItem(K,JSON.stringify(st));setTimeout(function(){location.reload()},300)}catch(e){}}window.addEventListener("error",function(e){if(isChunkScript(e.target)){retry();return}if(isChunkErr(e.error)||isChunkErr(e.message))retry()},true);window.addEventListener("unhandledrejection",function(e){if(isChunkErr(e.reason))retry()})}catch(e){}})();`,
          }}
        />
        {/* 静态导出无响应头，CSP 以 meta 标签形式内联（策略与原先 headers() 一致） */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com https://cdn.jsdelivr.net https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://github.com https://api.github.com https://unpkg.com; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://github.com;"
        />
        {/* RemixIcon 子集字体已内联为 data URI，避免额外 CSS/字体请求在 CN 下失败导致图标不显示 */}
        <style dangerouslySetInnerHTML={{ __html: iconFontCss }} />
        {/* 字体 @font-face 由 scripts/build-fonts.py 生成并随主 CSS 一起内联，避免额外的样式表请求 */}
      </head>
      <body className="overflow-hidden flex flex-col h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
