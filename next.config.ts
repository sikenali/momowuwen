import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages 纯静态托管：导出为静态文件，不走服务端
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'thesvg.org' }],
  },
  // 静态导出时把 CSS（含少量字体 @font-face）内联进 HTML，
  // 少一次会阻塞首屏的跨网络样式表请求（国内访问 GitHub Pages 易被重置）
  experimental: {
    inlineCss: true,
  },
  // 国内访问 GitHub Pages 偶发连接卡顿，缩短 chunk 加载超时（默认 120s），
  // 配合 layout 里的 ChunkLoadError 自动重载，避免长时间白屏
  webpack(config) {
    config.output = {
      ...config.output,
      chunkLoadTimeout: 15000,
    };
    return config;
  },
};

export default nextConfig;
