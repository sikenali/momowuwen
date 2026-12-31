'use client';

import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import type { Project } from '@/lib/content';

// 系列定义：label 为展示名（匹配项目数据 series 字段），key 为 URL 参数（英文，避免浏览器中文字符）
const SERIES = [
  { key: 'life', label: '生活娱乐' },
  { key: 'boomerang', label: '回旋标' },
  { key: 'community', label: '社区生态' },
];

const PAGE_SIZE = 5;

const cardColors = [
  { accent: 'rgba(196,58,49,1)', bg: 'rgba(253,242,238,1)' },
  { accent: 'rgba(200,164,92,1)', bg: 'rgba(253,248,232,1)' },
  { accent: 'rgba(91,140,90,1)', bg: 'rgba(237,245,237,1)' },
  { accent: 'rgba(123,158,179,1)', bg: 'rgba(237,242,247,1)' },
  { accent: 'rgba(184,84,80,1)', bg: 'rgba(250,238,238,1)' },
  { accent: 'rgba(160,139,106,1)', bg: 'rgba(245,240,230,1)' },
];

export function ProjectsExplorer({
  projects,
  initialSeries,
}: {
  projects: Project[];
  initialSeries?: string;
}) {
  const groups = SERIES.map(({ key, label }) => ({
    key,
    series: label,
    items: projects
      .filter((p) => p.series === label)
      .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)),
  })).filter((group) => group.items.length > 0);

  const [activeSeries, setActiveSeries] = useState(
    initialSeries && groups.some((g) => g.series === initialSeries)
      ? initialSeries
      : groups[0]?.series ?? ''
  );
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const activeGroup = groups.find((g) => g.series === activeSeries) || groups[0];
  const selectorRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  // 首次挂载标记：初始定位禁用过渡，避免页面加载/导航切换时滑块从 (0,0) 滑入
  const isFirstPosition = useRef(true);

  // 挂载后从 URL ?series=key 恢复选中系列（客户端读，避免 SSR hydration 不一致）
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('series');
    const match = SERIES.find((s) => s.key === key);
    if (match && groups.some((g) => g.series === match.label)) {
      setActiveSeries(match.label);
    }
  }, []);

  // 点击系列标签：就地切换内容 + 更新 URL（?series=英文key，每个标签有独立地址）
  const handleSelect = (series: string, key: string) => {
    setActiveSeries(series);
    window.history.replaceState(null, '', `/projects?series=${key}`);
  };

  // 滑块定位到当前 active 系列标签（useLayoutEffect 同步，首帧即定位；与导航 nav-indicator 一致）
  useLayoutEffect(() => {
    if (!selectorRef.current || !indicatorRef.current) return;
    const el = selectorRef.current.querySelector(`[data-tab="${activeGroup.series}"]`);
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
  }, [activeGroup.series]);

  const isExpanded = !!expanded[activeGroup.series];
  const visibleItems = isExpanded ? activeGroup.items : activeGroup.items.slice(0, PAGE_SIZE);
  const hasMore = activeGroup.items.length > PAGE_SIZE;

  const handleExploreMore = () => {
    setExpanded((prev) => ({ ...prev, [activeGroup.series]: true }));
  };

  return (
    <div className="projects-explorer">
      <div className="hero-tag-selector" ref={selectorRef} role="tablist" aria-label="项目系列">
        <div ref={indicatorRef} className="hero-tag-indicator active"></div>
        {groups.map((group) => (
          <button
            key={group.series}
            type="button"
            role="tab"
            data-tab={group.series}
            aria-selected={group.series === activeGroup.series}
            className={`latest-card-tag hero-tag ${group.series === activeGroup.series ? 'active' : ''}`}
            onClick={() => handleSelect(group.series, group.key)}
          >
            {group.series}
          </button>
        ))}
      </div>

      {/* 系列标签切换时内容淡入，与导航切换（page-transition）一致 */}
      <section key={activeGroup.series} className="page-transition projects-section">
        <div className="cards-shelf cards-shelf-expanded">
          {visibleItems.map((project, i) => {
            const colors = cardColors[i % cardColors.length];
            return (
              <div key={project.slug} className={`shelf-item ${project.comingSoon ? 'shelf-item--soon' : ''}`}>
                <div className="card-body">
                  {project.comingSoon && <span className="card-soon">Coming soon</span>}
                  <div className="card-icon" style={{ backgroundColor: colors.bg, color: colors.accent }}>
                    <i className="ri-github-line"></i>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-desc">{project.description}</p>
                  {project.site ? (
                    <a
                      href={project.site}
                      className="card-accent-bar card-accent-bar--site"
                      style={{ backgroundColor: colors.accent }}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="官方网站"
                    >
                      <i className="ri-global-line"></i>
                    </a>
                  ) : (
                    <div className="card-accent-bar" style={{ backgroundColor: colors.accent }}></div>
                  )}
                </div>
                {!project.comingSoon && (
                  <a
                    href={project.link || `/projects/${project.slug}`}
                    className="card-link-overlay"
                    target={project.link ? '_blank' : undefined}
                    rel={project.link ? 'noopener noreferrer' : undefined}
                    aria-label={project.title}
                  ></a>
                )}
              </div>
            );
          })}
        </div>

        {hasMore && !isExpanded && (
          <div className="explore-more-section projects-explore-more">
            <span className="explore-more-text">探索更多</span>
            <button
              type="button"
              className="explore-arrow explore-arrow-button"
              onClick={handleExploreMore}
              aria-label={`展开全部 ${activeGroup.series} 项目`}
            >
              <i className="ri-arrow-down-line"></i>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
