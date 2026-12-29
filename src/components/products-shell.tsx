import type { ReactNode } from 'react';
import { PageHero } from '@/components/page-hero';

export function ProductsShell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="main-container-compact" style={{ flex: 1 }}>
        <div className="cloud-decoration">
          <div className="cloud"></div>
        </div>

        <PageHero seal="墨" title="样 样 珍 品 藏 藏 究 究" hoverTitle="品 藏 阁" />

        <div className="cloud-decoration-2">
          <div className="cloud-2"></div>
        </div>
      </div>

      <main className="products-main">
        <div className="products-center">{children}</div>
      </main>
    </>
  );
}
