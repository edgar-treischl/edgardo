/**
 * Medium Page
 *
 * Displays Edgar's Medium publications via embedded iframe.
 */
export default function MediumPage() {
  const primaryColor = '#0098d4';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', paddingTop: 0 }}>
      {/* Minimalist open button on the right */}
      <div style={{ padding: '0.5rem 1rem', background: '#fafbfc', display: 'flex', justifyContent: 'flex-end' }}>
        <a
          href="https://edgar-treischl.github.io/Medium/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.8rem',
            background: primaryColor,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '0.85rem',
            fontWeight: 500,
            cursor: 'pointer',
            textDecoration: 'none',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.9';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        >
          <span>Open</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>

      {/* Iframe container */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
          background: '#fff',
        }}
      >
        <iframe
          src="https://edgar-treischl.github.io/Medium/"
          title="Medium Publications"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>
    </div>
  );
}
