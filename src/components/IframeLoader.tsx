import { useState } from 'react';
import './IframeLoader.css';

/**
 * Iframe Loader Component
 *
 * Loads and displays arbitrary URLs in a sandboxed iframe.
 * Some sites cannot be embedded if they set X-Frame-Options or
 * Content-Security-Policy headers that prevent framing.
 */
export function IframeLoader() {
  const [urlInput, setUrlInput] = useState('');
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFrameLoading, setIsFrameLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUrl = urlInput.trim();

    try {
      const parsedUrl = new URL(trimmedUrl);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error('Only http/https URLs are allowed.');
      }
      setError(null);
      setIsFrameLoading(true);
      setLoadedUrl(parsedUrl.toString());
    } catch {
      setError('Please enter a valid URL (e.g., https://example.com).');
      setLoadedUrl(null);
    }
  };

  const handleReset = () => {
    setUrlInput('');
    setLoadedUrl(null);
    setError(null);
    setIsFrameLoading(false);
  };

  if (loadedUrl) {
    return (
      <div className="iframeLoader__container">
        <button onClick={handleReset} className="iframeLoader__backButton">
          ← Back
        </button>

        <div className="iframeLoader__frameWrapper">
          {isFrameLoading && (
            <div className="iframeLoader__overlay">Loading…</div>
          )}
          <iframe
            key={loadedUrl}
            src={loadedUrl}
            title="Iframe Preview"
            className="iframeLoader__frame"
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => setIsFrameLoading(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="iframeLoader__container">
      <div className="iframeLoader__content">
        <div className="iframeLoader__textContent">
          <h2 className="iframeLoader__title">Iframe Loader</h2>
          <p className="iframeLoader__subtitle">
            Load any URL as an embedded iframe to preview external pages or dashboards.
          </p>

          <form onSubmit={handleSubmit} className="iframeLoader__form">
            <label htmlFor="iframeUrl" className="iframeLoader__label">
              URL
            </label>
            <input
              id="iframeUrl"
              type="text"
              className="iframeLoader__input"
              placeholder="https://example.com"
              value={urlInput}
              onChange={(event) => setUrlInput(event.target.value)}
            />
            {error && <span className="iframeLoader__error">{error}</span>}
            <p className="iframeLoader__hint">
              Note: Some sites cannot be embedded due to security headers
              (<code>X-Frame-Options</code>, <code>Content-Security-Policy</code>).
            </p>

            <button type="submit" className="iframeLoader__submitButton">
              Load URL
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
