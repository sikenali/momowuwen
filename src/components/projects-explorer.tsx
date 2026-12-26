'use client';

import { useState } from 'react';
import type { Project } from '@/lib/content';

const SERIES = ['个人系列', '回旋标系列', '生态系列'];

const PAGE_SIZE = 5;

const cardColors = [
  { accent: 'rgba(196,58,49,1)', bg: 'rgba(253,242,238,1)' },
  { accent: 'rgba(200,164,92,1)', bg: 'rgba(253,248,232,1)' },
  { accent: 'rgba(91,140,90,1)', bg: 'rgba(237,245,237,1)' },
  { accent: 'rgba(123,158,179,1)', bg: 'rgba(237,242,247,1)' },
  { accent: 'rgba(184,84,80,1)', bg: 'rgba(250,238,238,1)' },
  { accent: 'rgba(160,139,106,1)', bg: 'rgba(245,240,230,1)' },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const groups = SERIES.map((series) => ({
    series,
    items: projects
      .filter((p) => p.series === series)
      .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)),
  })).filter((group) => group.items.length > 0);

  const [activeSeries, setActiveSeries] = useState(groups[0]?.series ?? '');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const activeGroup = groups.find((g) => g.series === activeSeries) || groups[0];

  const isExpanded = !!expanded[activeGroup.series];
  const visibleItems = isExpanded ? activeGroup.items : activeGroup.items.slice(0, PAGE_SIZE);
  const hasMore = activeGroup.items.length > PAGE_SIZE;

  const handleExploreMore = () => {
    setExpanded((prev) => ({ ...prev, [activeGroup.series]: true }));
  };

  return (
    <div className="projects-explorer">
      <div className="hero-tag-selector" role="tablist" aria-label="项目系列">
        {groups.map((group) => (
          <button
            key={group.series}
            type="button"
            role="tab"
            aria-selected={group.series === activeGroup.series}
            className={`latest-card-tag hero-tag ${group.series === activeGroup.series ? 'active' : ''}`}
            onClick={() => setActiveSeries(group.series)}
          >
            {group.series}
          </button>
        ))}
      </div>

      <section className="projects-section">
        <div className="cards-shelf cards-shelf-expanded">
          {visibleItems.map((project, i) => {
            const colors = cardColors[i % cardColors.length];
            return (
              <div key={project.slug} className="shelf-item">
                <div className="card-body">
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
                <a
                  href={project.link || `/projects/${project.slug}`}
                  className="card-link-overlay"
                  target={project.link ? '_blank' : undefined}
                  rel={project.link ? 'noopener noreferrer' : undefined}
                  aria-label={project.title}
                ></a>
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
