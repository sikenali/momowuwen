'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const mainRef = useRef<HTMLElement>(null);

  // 路由切换时在浏览器绘制前把滚动容器复位到顶部，
  // 避免新页面在旧滚动位置先闪现一帧再跳回顶部（表现为切换卡顿/跳动）。
  useLayoutEffect(() => {
    if (mainRef.current && !isAdmin) {
      mainRef.current.scrollTop = 0;
    }
    // Override body constraints for CMS full-screen layout
    if (isAdmin) {
      document.body.style.overflow = 'auto';
      document.body.style.height = 'auto';
      document.body.style.margin = '0';
    }
  }, [pathname, isAdmin]);

  return (
    <>
      {!isAdmin && <Nav />}
      {isAdmin ? (
        children
      ) : (
        <main ref={mainRef} className="flex-1 overflow-y-scroll">
          {/* key=pathname 保证每次路由切换重挂载并重新播放淡入动画 */}
          <div key={pathname} className="page-transition">
            {children}
          </div>
        </main>
      )}
      {!isAdmin && <Footer />}
    </>
  );
}
