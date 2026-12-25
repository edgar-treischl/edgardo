import "../styles/components/BlockSpinner.css";
import type { CSSProperties } from 'react';

export default function BlocksSpinner({ size = 48, color = "var(--color-highlight)" }) {
  const spinnerStyle: CSSProperties & Record<string, string> = {
    "--size": `${size}px`,
    "--color": color,
  } as CSSProperties & Record<string, string>;

  return (
    <svg
      className="blocks-spinner"
      style={spinnerStyle}
      viewBox="0 0 24 24"
      fill="currentColor"
      role="status"
      aria-label="Loading"
    >
      {/* Top-left block */}
      <rect x="3" y="3" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--1" />
      
      {/* Top-center block */}
      <rect x="9.5" y="3" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--2" />
      
      {/* Top-right block */}
      <rect x="16" y="3" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--3" />
      
      {/* Middle-left block */}
      <rect x="3" y="9.5" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--4" />
      
      {/* Middle-center block */}
      <rect x="9.5" y="9.5" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--2" />
      
      {/* Middle-right block */}
      <rect x="16" y="9.5" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--1" />
      
      {/* Bottom-left block */}
      <rect x="3" y="16" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--3" />
      
      {/* Bottom-center block */}
      <rect x="9.5" y="16" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--4" />
      
      {/* Bottom-right block */}
      <rect x="16" y="16" width="5" height="5" className="blocks-spinner__block blocks-spinner__block--2" />
    </svg>
  );
}