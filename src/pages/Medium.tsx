/**
 * Medium Page
 *
 * Displays Edgar's Medium publications via embedded iframe.
 */
export default function MediumPage() {
  return (
    <div className="shell__panel">
      <div className="shell__panelBody">
        <iframe
          src="https://edgar-treischl.github.io/Medium/"
          title="Medium Publications"
          className="shell__panelIframe"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>
    </div>
  );
}
