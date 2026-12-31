import { useState } from 'react';
import type { ProjectRegistryEntry } from '../platform/projectRegistry';
import PageHeader from '../components/PageHeader';
import { AppCard } from '../components/AppCard';
import '../components/PageHeader.css';
import '../pages/AppsPage.css';

type ProjectsPageProps = {
  projects: ProjectRegistryEntry[];
  onLoadProject: (name: string) => void;
};

export function ProjectsPage({ projects, onLoadProject }: ProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectRegistryEntry | null>(null);

  const handleSelectProject = (project: ProjectRegistryEntry) => {
    setSelectedProject(project);
    onLoadProject(project.name);
  };

  if (selectedProject) {
    return (
      <div className="shell__panel">
        <div className="shell__panelBody">
          <iframe
            key={selectedProject.url}
            src={selectedProject.url}
            title={selectedProject.displayName}
            className="shell__panelIframe"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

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
