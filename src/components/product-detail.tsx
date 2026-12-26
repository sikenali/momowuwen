'use client';

import Image from 'next/image';
import type { Product } from '@/lib/content';
import { MDXContent } from '@/components/mdx-content';
import { getRelease } from '@/lib/releases-data';

type DownloadItem = Product['downloads'][number];

/** 平台品牌图标：Android/Linux 用 thesvg.org 的 mono SVG（next/image），其余沿用 RemixIcon 字体图标。 */
function PlatformIcon({ icon }: { icon: string }) {
  if (icon === 'ri-android-fill' || icon === 'android') {
    return (
      <Image
        src="https://thesvg.org/icons/android/mono.svg"
        alt="Android"
        width={30}
        height={30}
      />
    );
  }
  if (icon === 'ri-ubuntu-fill' || icon === 'linux') {
    return (
      <Image
        src="https://thesvg.org/icons/linux/mono.svg"
        alt="Linux"
        width={30}
        height={30}
      />
    );
  }
  return <i className={icon}></i>;
}

export function ProductDetail({ product }: { product: Product }) {
  const release = product.repo ? getRelease(product.repo) : undefined;
  const downloads = release?.downloads ?? product.downloads;
  const version = release?.version ?? product.version;

  // 同一平台（如 Windows 安装版+便携版、macOS ARM+x64）合并成一张卡，
  // 卡片内按出现顺序堆叠多个下载按钮。
  const groups: DownloadItem[][] = [];
  for (const dl of downloads) {
    const last = groups[groups.length - 1];
    if (last && last[0].platform === dl.platform) {
      last.push(dl);
    } else {
      groups.push([dl]);
    }
  }

  return (
    <article className="product-detail">
      <section className="product-download">
        <div className="download-grid">
          {groups.map((group, i) => (
            <DownloadCard key={`${group[0].platform}-${i}`} items={group} />
          ))}
        </div>
      </section>

      <div className="product-description">
        <header className="product-detail-header">
          <div className="product-detail-badge">
            <span className="product-detail-version">{version || '最新'}</span>
            {product.tagline && (
              <span className="product-detail-tagline">{product.tagline}</span>
            )}
          </div>
          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-detail-desc">{product.description}</p>
        </header>

        <div className="product-description-body">
          <MDXContent html={product.content} />
        </div>
      </div>
    </article>
  );
}

function DownloadCard({ items }: { items: DownloadItem[] }) {
  const anyComingSoon = items.some((dl) => dl.comingSoon);
  const head = items[0];

  return (
    <div className={`download-card ${anyComingSoon ? 'download-card--soon' : ''}`}>
      {anyComingSoon && <span className="download-card-soon">即将推出</span>}
      <div className="download-card-main">
        <div className="download-card-icon">
          <PlatformIcon icon={head.icon} />
        </div>
        <div className="download-card-head">
          <h3 className="download-card-platform">{head.platform}</h3>
          {head.version && <span className="download-card-version">{head.version}</span>}
        </div>
      </div>

      <div className="download-card-actions">
        {items.map((dl, i) => (
          <div className="download-card-action" key={`${dl.platform}-${i}`}>
            {dl.comingSoon || !dl.url ? (
              <span className="download-card-btn download-card-btn--disabled">
                <i className={dl.buttonIcon}></i>
                {dl.requirement && (
                  <span className="download-card-req">{variantLabel(dl.requirement)}</span>
                )}
              </span>
            ) : (
              <a
                href={dl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="download-card-btn"
              >
                <i className={dl.buttonIcon}></i>
                {dl.requirement && (
                  <span className="download-card-req">{variantLabel(dl.requirement)}</span>
                )}
              </a>
            )}
            {dl.secondaryLabel && dl.secondaryUrl && (
              <a
                href={dl.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="download-card-secondary"
              >
                <span>{dl.secondaryLabel}</span>
                <i className="ri-arrow-right-line"></i>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 并排按钮上方的短标签：取 requirement 里变体部分（去掉 "Windows 10/11 · " 等系统前缀）。 */
function variantLabel(requirement: string): string {
  const idx = requirement.indexOf('·');
  return idx >= 0 ? requirement.slice(idx + 1).trim() : requirement;
}
