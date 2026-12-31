import type { ReactNode } from 'react';
import './AppCard.css';

type AppCardProps = {
  type: 'link' | 'button' | 'internal';
  title?: string;
  description?: string;
  previewImage?: string;
  previewAlt?: string;
  previewClass?: string;
  onClick?: () => void;
  href?: string;
  children?: ReactNode;
  externalLink?: boolean;
};

export function AppCard({
  type,
  title,
  description,
  previewImage,
  previewAlt,
  previewClass,
  onClick,
  href,
  children,
  externalLink = false
}: AppCardProps) {
  const baseClassName = 'shell__appCard';

  if (type === 'link') {
    return (
      <a
        className={baseClassName}
        href={href}
        onClick={event => {
          event.preventDefault();
          onClick?.();
        }}
      >
        {previewImage && (
          <div className="shell__appCardPreview">
            <img
              className="shell__appCardImage"
              src={previewImage}
              alt={previewAlt}
            />
          </div>
        )}
        <div className="shell__appCardBody">
          {title && <span className="shell__appCardLabel">{title}</span>}
          {description && <p className="shell__appCardCopy">{description}</p>}
        </div>
        <div className="shell__appCardArrow">→</div>
      </a>
    );
  }

  if (type === 'internal') {
    return (
      <button
        type="button"
        className={baseClassName}
        onClick={onClick}
      >
        <div className={`shell__appCardPreview ${previewClass || ''}`}>
          {title && <span className="shell__appCardPreviewTitle">{title}</span>}
        </div>
        <div className="shell__appCardBody">
          {description && <p className="shell__appCardCopy">{description}</p>}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={baseClassName}
      onClick={onClick}
    >
      {previewImage && (
        <div className="shell__appCardPreview">
          <img
            className="shell__appCardImage"
            src={previewImage}
            alt={previewAlt}
          />
        </div>
      )}
      <div className="shell__appCardBody">
        {title && <span className="shell__appCardLabel">{title}</span>}
        {description && <p className="shell__appCardCopy">{description}</p>}
        {children}
      </div>
      {externalLink && (
        <div className="shell__appCardExternalIcon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </div>
      )}
    </button>
  );
}
