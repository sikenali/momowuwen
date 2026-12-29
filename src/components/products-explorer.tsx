'use client';

import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Product } from '@/lib/content';
import { ProductDetail } from '@/components/product-detail';

/**
 * 产品标签切换器（与项目页系列标签行为一致）：
 * 点击产品标签切换下方内容，并把 URL 更新为对应产品（每个标签有独立地址）。
 * 列表页（/products）用 ?tab=slug 查询参数（就地切换不刷新、滑块平滑滑动）；
 * 详情页（/products/[slug]）用 /products/slug 路径导航。
 * 标签间用红色滑块平滑滑动（与右上角导航菜单的 nav-indicator 一致）。
 */
export function ProductsExplorer({
  products,
  initialSlug,
}: {
  products: Product[];
  initialSlug?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSlug, setActiveSlug] = useState(initialSlug ?? products[0]?.slug);
  const active = products.find((p) => p.slug === activeSlug) ?? products[0];
  const selectorRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  // 首次挂载标记：初始定位禁用过渡，避免页面加载/导航切换时滑块从 (0,0) 滑入
  const isFirstPosition = useRef(true);
  // 列表页用 ?tab=slug 恢复选中；详情页直接用 initialSlug（path）
  const isDetail = /^\/products\/.+/.test(pathname);

  // 挂载后从 URL ?tab=slug 恢复选中产品（客户端读，避免 SSR hydration 不一致）
  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    if (tab && products.some((p) => p.slug === tab)) {
      setActiveSlug(tab);
    }
  }, []);

  // 点击标签：就地切换内容 + 更新 URL（列表页用 ?tab=，详情页用 /products/slug）
  const handleSelect = (slug: string) => {
    setActiveSlug(slug);
    if (isDetail) {
      router.replace(`/products/${slug}`, { scroll: false });
    } else {
      window.history.replaceState(null, '', `/products?tab=${slug}`);
    }
  };

  // 滑块定位到当前 active 标签（useLayoutEffect 同步，首帧即定位；CSS transform 平滑滑动）
  useLayoutEffect(() => {
    if (!selectorRef.current || !indicatorRef.current) return;
    const el = selectorRef.current.querySelector(`[data-tab="${active.slug}"]`);
    if (!el) return;
    const er = el.getBoundingClientRect();
    const sr = selectorRef.current.getBoundingClientRect();
    const indicator = indicatorRef.current;
    if (isFirstPosition.current) {
      // 首次挂载：先禁用过渡再定位，滑块直接出现在目标位置（不滑入）；
      // 强制回流后恢复过渡，此后仅点击标签切换才平滑滑动。
      indicator.style.transition = 'none';
      indicator.style.transform = `translate(${er.left - sr.left}px, ${er.top - sr.top}px)`;
      indicator.style.width = `${er.width}px`;
      indicator.style.height = `${er.height}px`;
      void indicator.offsetWidth; // 触发回流，使「禁用过渡 + 定位」同帧生效
      indicator.style.transition = '';
      isFirstPosition.current = false;
    } else {
      indicator.style.transform = `translate(${er.left - sr.left}px, ${er.top - sr.top}px)`;
      indicator.style.width = `${er.width}px`;
      indicator.style.height = `${er.height}px`;
    }
  }, [active.slug]);

  if (!active) return <p className="products-empty">暂无产品</p>;

  return (
    <>
      <div className="hero-tag-selector" ref={selectorRef} role="tablist" aria-label="产品">
        <div ref={indicatorRef} className="hero-tag-indicator active"></div>
        {products.map((product) => {
          const isActive = product.slug === active.slug;
          return (
            <button
              key={product.slug}
              type="button"
              role="tab"
              data-tab={product.slug}
              aria-selected={isActive}
              className={`latest-card-tag hero-tag ${isActive ? 'active' : ''}`}
              onClick={() => handleSelect(product.slug)}
            >
              {product.title}
            </button>
          );
        })}
      </div>

      {/* 标签切换时内容淡入，与导航切换（page-transition）一致 */}
      <div key={active.slug} className="page-transition">
        <ProductDetail product={active} />
      </div>
    </>
  );
}
