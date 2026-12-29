import BlocksSpinner from './BlockSpinner';

interface LoadingOverlayProps {
  appName?: string;
  message?: string;
}

export function LoadingOverlay({ appName, message }: LoadingOverlayProps) {
  return (
    <div className="loading-overlay">
      <div className="loading-overlay__content">
        <BlocksSpinner size={64} />
        <div className="loading-overlay__text">
          <p className="loading-overlay__title">
            {appName ? `Loading ${appName}...` : 'Loading...'}
          </p>
          {message && (
            <p className="loading-overlay__message">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
