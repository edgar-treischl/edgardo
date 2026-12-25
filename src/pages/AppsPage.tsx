import type { AppRegistryEntry } from '../platform/appRegistry';
import { AppCard } from '../components/AppCard';
import '../styles/components/ShellHome.css';

type AppsPageProps = {
  apps: AppRegistryEntry[];
  onLoadApp: (name: string) => void;
};

export function AppsPage({ apps, onLoadApp }: AppsPageProps) {
  return (
    <section className="shell__appsPanel">
      <div className="shell__appsHeader">
        <div className="shell__appsHeaderContent">
          <h1 className="shell__appsTitle">Remote Apps</h1>
          <p className="shell__appsSubtitle">
            Explore and launch integrated applications
          </p>
        </div>
      </div>

      {apps.length > 0 ? (
        <div className="shell__appsContainer">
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
        </div>
      ) : (
        <div className="shell__appsEmpty">
          <p className="shell__appsEmptyText">
            No apps available at the moment
          </p>
        </div>
      )}
    </section>
  );
}

