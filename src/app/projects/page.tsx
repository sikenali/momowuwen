import { PageHero } from '@/components/page-hero';
import { getProjects } from '@/lib/content';
import { ProjectsExplorer } from '@/components/projects-explorer';

export default function ProjectsPage() {
  const projects = getProjects().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      <div className="main-container-compact" style={{ flex: 1 }}>
        <div className="cloud-decoration">
          <div className="cloud"></div>
        </div>

        <PageHero seal="焰" title="部 部 经 典 项 项 长 卷" hoverTitle="炼 丹 炉" />

        <div className="cloud-decoration-2">
          <div className="cloud-2"></div>
        </div>
      </div>

      <ProjectsExplorer projects={projects} />
    </>
  );
}
