import { forwardRef } from 'react';
import { AboutIcon, AppsIcon, BooksIcon, ContactIcon, MediumIcon, ProjectsIcon } from '../assets';

type CurrentPage = 'home' | 'about' | 'contact' | 'apps' | 'projects' | 'books' | 'practice-r' | 'medium';

interface NavBarProps {
  currentPage: CurrentPage;
  onNavigate: (page: CurrentPage) => void;
  isCompact: boolean;
  isMobileNavOpen: boolean;
  onToggleMobileNav: () => void;
  headerBarRef: React.RefObject<HTMLDivElement | null>;
  measureRef: React.RefObject<HTMLDivElement | null>;
}

export const NavBar = forwardRef<HTMLDivElement, NavBarProps>(
  ({
    currentPage,
    onNavigate,
    isCompact,
    isMobileNavOpen,
    onToggleMobileNav,
    headerBarRef,
    measureRef,
  }) => {
    return (
      <header className={`shell__header ${isCompact ? 'shell__header--compact' : ''}`}>
        <div className="shell__header-inner" ref={headerBarRef}>
          {/* Brand Button */}
          <button
            className="shell__header-brand-button"
            onClick={() => onNavigate('home')}
            title="Home"
          >
            <div className="shell__header-brand-logo">ET</div>
            {/* Comment out: */}
             {/* <span className="shell__header-brand-text">edgardo</span> */}
          </button>

          {/* Burger Menu Button (shown in compact mode) */}
          <button
            className={`shell__header-burger-button ${isMobileNavOpen ? 'shell__header-burger-button--active' : ''}`}
            onClick={onToggleMobileNav}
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
                  onClick={() => onNavigate('about')}
                  title="About"
                >
                  <AboutIcon className="shell__header-nav-icon" />
                  <span>About</span>
                </button>
              </li>
                            <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'apps' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => onNavigate('apps')}
                  title="Apps"
                >
                  <AppsIcon className="shell__header-nav-icon" />
                  <span>Apps</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'books' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => onNavigate('books')}
                  title="Books"
                >
                  <BooksIcon className="shell__header-nav-icon" />
                  <span>Books</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'medium' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => onNavigate('medium')}
                  title="Medium"
                >
                  <MediumIcon className="shell__header-nav-icon" />
                  <span>Medium</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'projects' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => onNavigate('projects')}
                  title="Projects"
                >
                  <ProjectsIcon className="shell__header-nav-icon" />
                  <span>Projects</span>
                </button>
              </li>
              <li>
                <button
                  className={`shell__header-nav-tab ${currentPage === 'contact' ? 'shell__header-nav-tab--active' : ''}`}
                  onClick={() => onNavigate('contact')}
                  title="Contact"
                >
                  <ContactIcon className="shell__header-nav-icon" />
                  <span>Contact</span>
                </button>
              </li>
            </ul>
          </nav>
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
                  <MediumIcon className="shell__header-nav-icon" />
                  <span>Medium</span>
                </button>
              </li>
              <li>
                <button className="shell__header-nav-tab">
                  <ProjectsIcon className="shell__header-nav-icon" />
                  <span>Projects</span>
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
              <li>
                <button className="shell__header-nav-tab">
                  <ContactIcon className="shell__header-nav-icon" />
                  <span>Contact</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileNavOpen && (
          <div
            className="shell__header-mobile-nav-overlay"
            onClick={onToggleMobileNav}
          />
        )}

        {/* Mobile Navigation Drawer */}
        {isMobileNavOpen && (
          <div className="shell__header-mobile-nav">
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'about' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('about')}
            >
              <AboutIcon className="shell__header-mobile-nav-icon" />
              <span>About</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'medium' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('medium')}
            >
              <MediumIcon className="shell__header-mobile-nav-icon" />
              <span>Medium</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'projects' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('projects')}
            >
              <ProjectsIcon className="shell__header-mobile-nav-icon" />
              <span>Projects</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'books' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('books')}
            >
              <BooksIcon className="shell__header-mobile-nav-icon" />
              <span>Books</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'apps' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('apps')}
            >
              <AppsIcon className="shell__header-mobile-nav-icon" />
              <span>Apps</span>
            </button>
            <button
              className={`shell__header-mobile-nav-item ${currentPage === 'contact' ? 'shell__header-mobile-nav-item--active' : ''}`}
              onClick={() => onNavigate('contact')}
            >
              <ContactIcon className="shell__header-mobile-nav-icon" />
              <span>Contact</span>
            </button>
          </div>
        )}
      </header>
    );
  }
);

NavBar.displayName = 'NavBar';
