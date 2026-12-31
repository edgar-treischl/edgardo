import type { ProjectRegistryEntry } from '../platform/projectRegistry';
import PageHeader from '../components/PageHeader';
import { AppCard } from '../components/AppCard';
import '../components/PageHeader.css';
import '../pages/AppsPage.css';

type ProjectsPageProps = {
  projects: ProjectRegistryEntry[];
};

export function ProjectsPage({ projects }: ProjectsPageProps) {
  const handleSelectProject = (project: ProjectRegistryEntry) => {
    window.open(project.url, '_blank');
  };

  return (
    <section className="shell__appsPanel">
      <section className="books__section">
        <PageHeader 
          title="Projects" 
          subtitle="Explore interactive projects and tools"
        />

        {projects.length > 0 ? (
          <div className="shell__appGrid">
            {projects.map(project => (
              <AppCard
                key={project.name}
                type="button"
                title={project.displayName}
                description={project.description}
                previewImage={project.previewImage}
                previewAlt={project.previewAlt}
                onClick={() => handleSelectProject(project)}
                externalLink={true}
              />
            ))}
          </div>
        ) : (
          <div className="shell__appsEmpty">
            <p className="shell__appsEmptyText">
              No projects available at the moment
            </p>
          </div>
        )}
      </section>
    </section>
  );
}
