'use client';

import { useState } from 'react';
import type { Product } from '@/lib/content';
import { ProductDetail } from '@/components/product-detail';

/**
 * 产品标签就地切换器（与项目页系列标签行为一致）：
 * 点击产品标签仅切换下方内容，不跳转新页、不刷新、不改变 URL、不改变浏览器标签页标题。
 */
export function ProductsExplorer({
  products,
  initialSlug,
}: {
  products: Product[];
  initialSlug?: string;
}) {
  const [activeSlug, setActiveSlug] = useState(initialSlug ?? products[0]?.slug);
  const active = products.find((p) => p.slug === activeSlug) ?? products[0];

  if (!active) return <p className="products-empty">暂无产品</p>;

  return (
    <>
      <div className="hero-tag-selector" role="tablist" aria-label="产品">
        {products.map((product) => {
          const isActive = product.slug === active.slug;
          return (
            <button
              key={product.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`latest-card-tag hero-tag ${isActive ? 'active' : ''}`}
              onClick={() => setActiveSlug(product.slug)}
            >
              {product.title}
            </button>
          );
        })}
      </div>

      <ProductDetail product={active} />
    </>
  );
}
