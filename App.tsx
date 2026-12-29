import { lazy, Suspense, useRef, useState, useLayoutEffect } from 'react';
import './src/components/MinimalShell.css';
import Home from './src/pages/Home';
import About from './src/pages/About';
import Books from './src/pages/Books';
import PracticeRPage from './src/pages/PracticeRPage';
import { AppsPage } from './src/pages/AppsPage';
import { AppErrorPage } from './src/pages/AppErrorPage';
import { appRegistry } from './src/platform/appRegistry';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { LoadingOverlay } from './src/components/LoadingOverlay';
import { AboutIcon, AppsIcon, BooksIcon } from './src/assets';

const COMPACT_HYSTERESIS_PX = 24;

interface UserProfile {
  initials: string;
  name: string;
  role: string;
}

type CurrentPage = 'home' | 'about' | 'apps' | 'books' | 'practice-r';

const federatedApps = appRegistry.map(entry => ({
  entry,
  Component: lazy(entry.loader),
}));

export default function App() {
  const [user] = useState<UserProfile>({
    initials: 'ET',
    name: 'Edgar Treischl',
    role: 'Data Scientist',
  });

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

  const handleLogout = () => {
    alert('Logout functionality not implemented in this mock');
  };

  const handleLoadApp = (appName: string) => {
    const app = federatedApps.find(({ entry }) => entry.name === appName);
    if (!app) {
      throw new Error(`Unknown app: ${appName}`);
    }
    setAppError(null);
    setActiveApp(app);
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
      {/* Header with adaptive layout */}
      <header className={`shell__header ${isCompact ? 'shell__header--compact' : ''}`}>
        <div className="shell__header-inner" ref={headerBarRef}>
          {/* Brand Button */}
          <button
            className="shell__header-brand-button"
            onClick={() => navigateToPage('home')}
            title="Home"
          >
            <div className="shell__header-brand-logo">E</div>
            <span className="shell__header-brand-text">edgardo</span>
          </button>

          {/* Burger Menu Button (shown in compact mode) */}
          <button
            className={`shell__header-burger-button ${isMobileNavOpen ? 'shell__header-burger-button--active' : ''}`}
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            title="Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Navigation with Icons */}
          <nav className="shell__header-nav">
            <ul className="shell__header-nav-list">
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'about' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => navigateToPage('about')}
                  title="About"
                >
                  <AboutIcon className="shell__header-nav-icon" />
                  <span>About</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'books' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => navigateToPage('books')}
                  title="Books"
                >
                  <BooksIcon className="shell__header-nav-icon" />
                  <span>Books</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'apps' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => navigateToPage('apps')}
                  title="Apps"
                >
                  <AppsIcon className="shell__header-nav-icon" />
                  <span>Apps</span>
                </button>
              </li>
            </ul>
          </nav>

          {/* Right Actions Area */}
          <div className="shell__header-actions">
            <div className="shell__header-user-menu">
              <button
                className="shell__header-user-menu-button"
                title={user.name}
              >
                {user.initials}
              </button>
            </div>

            <button
              className="shell__header-logout-btn"
              onClick={handleLogout}
              title="Logout"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Hidden Measurer for Responsive Breakpoint Detection */}
        <div className="shell__header-measurer" ref={measureRef}>
          <div className="shell__header-brand-logo">E</div>
          <nav className="shell__header-nav">
            <ul className="shell__header-nav-list">
              <li>
                <button className="shell__header-nav-tab">
                  <AboutIcon className="shell__header-nav-icon" />
                  <span>About</span>
                </button>
              </li>
              <li>
                <button className="shell__header-nav-tab">
                  <BooksIcon className="shell__header-nav-icon" />
                  <span>Books</span>
                </button>
              </li>
              <li>
                <button className="shell__header-nav-tab">
                  <AppsIcon className="shell__header-nav-icon" />
                  <span>Apps</span>
                </button>
              </li>
            </ul>
          </nav>
          <div className="shell__header-actions">
            <button className="shell__header-user-menu-button">ET</button>
            <button className="shell__header-logout-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileNavOpen && (
          <div
            className="shell__header-mobile-nav-overlay"
            onClick={() => setIsMobileNavOpen(false)}
          />
        )}

        {/* Mobile Navigation Drawer */}
        {isMobileNavOpen && (
          <div className="shell__header-mobile-nav">
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'about' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => navigateToPage('about')}
            >
              <AboutIcon className="shell__header-mobile-nav-icon" />
              <span>About</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'books' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => navigateToPage('books')}
            >
              <BooksIcon className="shell__header-mobile-nav-icon" />
              <span>Books</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'apps' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => navigateToPage('apps')}
            >
              <AppsIcon className="shell__header-mobile-nav-icon" />
              <span>Apps</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="shell__content-area">
        {currentPage === 'home' && <Home onNavigate={navigateToPage} />}
        {currentPage === 'about' && <About />}
        {currentPage === 'books' && <Books onViewBook={navigateToPage} />}
        {currentPage === 'practice-r' && <PracticeRPage />}
        {currentPage === 'apps' && !activeApp && !appError && (
          <AppsPage apps={appRegistry} onLoadApp={handleLoadApp} />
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
