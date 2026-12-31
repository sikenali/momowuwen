'use client';

import { sanitizeHtml } from '@/lib/sanitize';
import { useCallback, useEffect, useState } from 'react';

interface MDXContentProps {
  html: string;
}

export function MDXContent({ html }: MDXContentProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  // 事件委托：点正文里任意图片 → 打开 lightbox 放大显示原图
  const handleContentClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const img = target.closest('img');
    if (img) {
      const src = img.getAttribute('src') || img.src;
      if (src) {
        e.preventDefault();
        setLightboxSrc(src);
      }
    }
  }, []);

  // 打开时锁滚动、支持 Esc 关闭
  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxSrc]);

  return (
    <>
      <div
        className="prose-custom"
        onClick={handleContentClick}
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
      />

      {lightboxSrc && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="图片放大预览"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            className="image-lightbox-close"
            aria-label="关闭预览"
            onClick={() => setLightboxSrc(null)}
          >
            <i className="ri-close-line"></i>
          </button>
          <figure className="image-lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxSrc} alt="图片放大预览" className="image-lightbox-img" />
          </figure>
        </div>
      )}
    </>
  );
}
