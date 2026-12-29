import React from "react";
import "./BookPreview.css";

interface BookProps {
  id?: string;
  title: string;
  cover: string;
  summary: string;
  publisher: string;
  year: string;
  genre: string;
  purchaseUrl?: string;
  subtitle?: string;
  details?: React.ReactNode;
}

interface BookPreviewProps {
  book: BookProps;
  onViewBook?: () => void;
}

export default function BookPreview({ book, onViewBook }: BookPreviewProps) {
  if (!book) return null;

  const handleActionClick = (e: React.MouseEvent) => {
    if (book.id === 'practice-r' && onViewBook) {
      e.preventDefault();
      onViewBook();
    }
  };

  return (
    <article className="book-preview">
      <div className="book-preview__cover-container">
        <img src={book.cover} alt={`Cover of ${book.title}`} className="book-preview__cover" />
      </div>

      <div className="book-preview__content">
        <h2 className="book-preview__title">{book.title}</h2>

        {book.subtitle && (
          <p className="book-preview__subtitle">
            {book.subtitle}
          </p>
        )}

        <div className="book-preview__meta">
          <span>{book.year}</span>
          {book.genre && <span>{book.genre}</span>}
        </div>

        <p className="book-preview__summary">
          {book.summary}
        </p>

        {book.details && (
          <div className="book-preview__details">
            {book.details}
          </div>
        )}

        {book.purchaseUrl && (
          book.id === 'practice-r' ? (
            <button
              className="book-preview__button"
              onClick={handleActionClick}
            >
              View Details
            </button>
          ) : (
            <a
              className="book-preview__button"
              href={book.purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Purchase
            </a>
          )
        )}
      </div>
    </article>
  );
}
