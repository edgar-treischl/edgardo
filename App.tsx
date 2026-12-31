import { lazy, Suspense, useRef, useState, useLayoutEffect } from 'react';
import './src/components/MinimalShell.css';
import './src/styles/shell.css';
import Home from './src/pages/Home';
import About from './src/pages/About';
import Books from './src/pages/Books';
import Contact from './src/pages/Contact';
import PracticeRPage from './src/pages/PracticeRPage';
import MediumPage from './src/pages/Medium';
import { AppsPage } from './src/pages/AppsPage';
import { ProjectsPage } from './src/pages/ProjectsPage';
import { AppErrorPage } from './src/pages/AppErrorPage';
import { appRegistry } from './src/platform/appRegistry';
import { projectRegistry } from './src/platform/projectRegistry';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { LoadingOverlay } from './src/components/LoadingOverlay';
import { NavBar } from './src/components/NavBar';

const COMPACT_HYSTERESIS_PX = 24;

type CurrentPage = 'home' | 'about' | 'contact' | 'apps' | 'projects' | 'books' | 'practice-r' | 'medium';

const federatedApps = appRegistry.map(entry => ({
  entry,
  Component: lazy(entry.loader),
}));

export default function App() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>('home');
  const [activeApp, setActiveApp] = useState<(typeof federatedApps)[number] | null>(null);
  const [appError, setAppError] = useState<{ app: (typeof federatedApps)[number]; error: Error } | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const isCompactRef = useRef(false);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const requiredWidthRef = useRef(0);

  const navigateToPage = (page: CurrentPage) => {
    setActiveApp(null);
    setAppError(null);
    setCurrentPage(page);
    setIsMobileNavOpen(false);
  };

  const handleLoadApp = (appName: string) => {
    const app = federatedApps.find(({ entry }) => entry.name === appName);
    if (!app) {
      throw new Error(`Unknown app: ${appName}`);
    }
    setAppError(null);
    setActiveApp(app);
  };

  const handleLoadProject = () => {
    // Projects are loaded directly via iframe in ProjectsPage
    // No additional action needed here
  };

  const handleAppError = (error: Error, app: (typeof federatedApps)[number]) => {
    setActiveApp(null);
    setAppError({ app, error });
  };

  const handleRetryApp = () => {
    if (appError?.app) {
      setAppError(null);
      setActiveApp(appError.app);
    }
  };

  // Adaptive layout: switch to burger menu when content doesn't fit
  useLayoutEffect(() => {
    const headerBar = headerBarRef.current;
    const measure = measureRef.current;
    if (!headerBar || !measure) return;

    let frame = 0;

    const evaluate = () => {
      frame = 0;
      const required = measure.getBoundingClientRect().width;
      if (required > 0) {
        requiredWidthRef.current = required;
      }

      const threshold = requiredWidthRef.current;
      if (threshold <= 0) return;

      const available = headerBar.getBoundingClientRect().width;
      const next = isCompactRef.current
        ? available < threshold + COMPACT_HYSTERESIS_PX
        : available < threshold;

      if (next === isCompactRef.current) return;

      isCompactRef.current = next;
      setIsCompact(next);

      if (!next) {
        setIsMobileNavOpen(false);
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(evaluate);
    };

    evaluate();

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(headerBar);
    resizeObserver.observe(measure);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="shell__wrapper">
      <NavBar
        currentPage={currentPage}
        onNavigate={navigateToPage}
        isCompact={isCompact}
        isMobileNavOpen={isMobileNavOpen}
        onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
        headerBarRef={headerBarRef}
        measureRef={measureRef}
      />

      {/* Main Content Area */}
      <main className="shell__content-area">
        {currentPage === 'home' && <Home onNavigate={navigateToPage} />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'books' && <Books onViewBook={navigateToPage} />}
        {currentPage === 'practice-r' && <PracticeRPage />}
        {currentPage === 'medium' && <MediumPage />}
        {currentPage === 'apps' && !activeApp && !appError && (
          <AppsPage apps={appRegistry} onLoadApp={handleLoadApp} />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage projects={projectRegistry} onLoadProject={handleLoadProject} />
        )}
        {appError && (
          <section className="shell__remotePanel">
            <AppErrorPage
              appName={appError.app.entry.name}
              displayName={appError.app.entry.displayName}
              error={appError.error.message}
              version={appError.app.entry.version}
              email={appError.app.entry.email}
              onRetry={handleRetryApp}
            />
          </section>
        )}
        {activeApp && !appError && (
          <section className="shell__remotePanel">
            <ErrorBoundary
              key={activeApp.entry.name}
              fallback={error => {
                handleAppError(error, activeApp);
                return null;
              }}
            >
              <Suspense fallback={<LoadingOverlay appName={activeApp.entry.displayName} message="Initializing remote application..." />}>
                <activeApp.Component />
              </Suspense>
            </ErrorBoundary>
          </section>
        )}
      </main>
    </div>
  );
}
