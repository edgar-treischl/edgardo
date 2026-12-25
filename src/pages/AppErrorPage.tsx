import { useCallback } from 'react';
import { ERROR_ILLUSTRATION } from '../assets';
import './AppErrorPage.css';

type AppErrorPageProps = {
  appName: string;
  displayName: string;
  error: string;
  version?: string;
  email?: string;
  onRetry: () => void;
};

/**
 * Error page component displayed when a remote app fails to load.
 * Provides user-friendly error messages, troubleshooting tips, and recovery actions.
 * Styled to match the app's design system using design tokens.
 */
export function AppErrorPage({
  displayName,
  error,
  version,
  email,
  onRetry,
}: AppErrorPageProps) {
  const handleContactSupport = useCallback(() => {
    if (!email) return;
    
    const subject = encodeURIComponent(`Error loading app: ${displayName}`);
    const body = encodeURIComponent(
      `I encountered an error while loading ${displayName} (v${version || 'unknown'}).\n\n` +
      `Error: ${error}\n\n` +
      `Browser: ${navigator.userAgent}\n` +
      `Time: ${new Date().toISOString()}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }, [email, displayName, version, error]);

  return (
    <div className="app-error-page">
      <div className="app-error-bg" />
      
      <div className="app-error-wrapper">
        <div className="app-error-container">
          {/* Illustration Section */}
          <div className="app-error-illustration">
            <img 
              src={ERROR_ILLUSTRATION} 
              alt="Error illustration"
              className="app-error-illustration-img"
            />
          </div>
          
          {/* Content Section */}
          <div className="app-error-content">
            <h1 className="app-error-title">
              <span className="app-error-app-name">{displayName}</span><br />
              ist nicht verfügbar
            </h1>
            
            <div className="app-error-message-box">
              <p className="app-error-message">Fehler: {error}</p>
              {version && (
                <p className="app-error-metadata">
                  Version: <strong>v{version}</strong>
                </p>
              )}
            </div>

            <div className="app-error-suggestions">
              <p className="app-error-suggestions-title">Was nun?</p>
              <ul className="app-error-suggestions-list">
                <li>Team wird nicht automatisch über das Problem informiert.</li>
                <li>Versuche es erneut, indem du auf den Button unten klickst.</li>
              </ul>
            </div>

            <div className="app-error-actions">
              <button onClick={onRetry} className="app-error-button app-error-button--primary">
                Erneut laden
              </button>
              {email && (
                <button onClick={handleContactSupport} className="app-error-button app-error-button--tertiary">
                  Edgar kontaktieren
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
