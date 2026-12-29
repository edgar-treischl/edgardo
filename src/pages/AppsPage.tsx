import type { AppRegistryEntry } from '../platform/appRegistry';
import PageHeader from '../components/PageHeader';
import { AppCard } from '../components/AppCard';
import '../components/PageHeader.css';
import '../styles/components/ShellHome.css';

type AppsPageProps = {
  apps: AppRegistryEntry[];
  onLoadApp: (name: string) => void;
};

export function AppsPage({ apps, onLoadApp }: AppsPageProps) {
  return (
    <section className="shell__appsPanel">
      <section className="books__section">
        <PageHeader 
          title="Remote Apps" 
          subtitle="Explore and launch integrated applications"
        />

        {apps.length > 0 ? (
          <div className="shell__appGrid">
            {apps.map(app => (
              <AppCard
                key={app.name}
                type="link"
                href={app.route}
                title={app.displayName}
                description={app.description}
                previewImage={app.previewImage}
                previewAlt={app.previewAlt}
                onClick={() => onLoadApp(app.name)}
              />
            ))}
          </div>
        ) : (
          <div className="shell__appsEmpty">
            <p className="shell__appsEmptyText">
              No apps available at the moment
            </p>
          </div>
        )}
      </section>
    </section>
  );
}

