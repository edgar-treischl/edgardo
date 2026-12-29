import { useState } from 'react';
import { PRACTICE_R_COVER } from '../assets';
import './PracticeRPage.css';

interface Quote {
  text: string;
  context: string;
}

export default function PracticeRPage() {
  const [selectedQuoteIndex, setSelectedQuoteIndex] = useState(0);

  const bookData = {
    title: 'Practice R',
    subtitle: 'An Interactive Textbook for Applied Social Science Research',
    author: 'Edgar Treischl',
    cover: PRACTICE_R_COVER,
    description: 'A comprehensive guide to learning R programming for social scientists and empirical researchers.',
    fullSummary: `Many students learn to analyze data using commercial packages, even though there is an open-source software with cutting-edge possibilities: R, a programming language with countless cool features for applied empirical research.

Practice R introduces R to social science students, inspiring them to consider R as an excellent choice. In a non-technical pragmatic way, this book covers all typical steps of applied empirical research. Learn how to prepare, analyze, and visualize data in R. Discover how to collect data, generate reports, or automate error-prone tasks.

The book is designed as an interactive textbook with hands-on examples and practical applications that reflect real-world research challenges. Whether you're preparing your first dataset, running statistical analyses, or creating publication-ready visualizations, Practice R provides the tools and knowledge to succeed.`,
    
    details: {
      pages: 'TBD',
      genre: 'Programming & Statistics',
      language: 'English',
      publisher: 'De Gruyter Oldenbourg',
      year: '2023',
      isbn: 'TBD'
    },

    quotes: [
      {
        text: 'R is not just a statistical software; it\'s a complete programming environment that empowers you to take control of your research workflow.',
        context: 'Introduction'
      },
      {
        text: 'Data preparation is often 80% of the work in applied research. R makes this tedious task manageable and even enjoyable.',
        context: 'Data Preparation Chapter'
      },
      {
        text: 'Visualization transforms numbers into understanding. With R\'s powerful plotting capabilities, you can communicate your findings effectively.',
        context: 'Data Visualization Chapter'
      },
      {
        text: 'Automation eliminates errors and saves time. Write your analysis once, and R will execute it perfectly every time.',
        context: 'Automation & Workflow Chapter'
      }
    ] as Quote[],

    keyFeatures: [
      'Hands-on examples with real datasets',
      'Step-by-step tutorials for all skill levels',
      'Focus on practical application over theory',
      'Reproducible research workflows',
      'Tips for publication-ready visualizations',
      'Common pitfalls and how to avoid them'
    ],

    purchaseUrl: 'https://www.amazon.de/Practice-R-interactive-textbook-English-ebook/dp/B0BZMHXC1Z/ref=sr_1_1?__mk_de_DE=ÅMÅŽÕÑ&crid=FPEY7A50BRDI&dib=eyJ2IjoiMSJ9.Xo5dusO-Fu_bjSWvR3jMJbo42cdWy4QhkRa3YOdLofs.z4aNrSim3e1fIvhL2YjwraLdItDbDeYS1X5hMjaouZQ&dib_tag=se&keywords=Practice%2BR%2BTreischl&qid=1798547640&sprefix=practice%2Br%2Btreischl%2Caps%2C151&sr=8-1&th=1',
    price: '€24.99'
  };

  return (
    <div className="shell__panel practice-r-panel">
      {/* HERO SECTION */}
      <section className="practice-r__hero">
        <div className="practice-r__hero-content">
          <div className="practice-r__cover-wrapper">
            <img
              src={bookData.cover}
              alt={`Cover of ${bookData.title}`}
              className="practice-r__cover-image"
            />
          </div>

          <div className="practice-r__hero-text">
            <div className="practice-r__badge">Published 2023</div>
            <h1 className="practice-r__title">{bookData.title}</h1>
            <p className="practice-r__subtitle">{bookData.subtitle}</p>
            <p className="practice-r__author">by {bookData.author}</p>
            <p className="practice-r__description">{bookData.description}</p>

            <div className="practice-r__cta-section">
              <a
                href={bookData.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="practice-r__purchase-btn"
              >
                Purchase on Amazon
              </a>
              <div className="practice-r__price">{bookData.price}</div>
            </div>

            <div className="practice-r__quick-info">
              <div className="practice-r__info-item">
                <span className="practice-r__info-label">Publisher</span>
                <span className="practice-r__info-value">{bookData.details.publisher}</span>
              </div>
              <div className="practice-r__info-item">
                <span className="practice-r__info-label">Language</span>
                <span className="practice-r__info-value">{bookData.details.language}</span>
              </div>
              <div className="practice-r__info-item">
                <span className="practice-r__info-label">Genre</span>
                <span className="practice-r__info-value">{bookData.details.genre}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="practice-r__section">
        <h2 className="practice-r__section-title">About This Book</h2>
        <div className="practice-r__summary">
          {bookData.fullSummary.split('\n\n').map((paragraph, index) => (
            <p key={index} className="practice-r__paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="practice-r__section practice-r__features-section">
        <h2 className="practice-r__section-title">Key Features</h2>
        <div className="practice-r__features-grid">
          {bookData.keyFeatures.map((feature, index) => (
            <div key={index} className="practice-r__feature-card">
              <div className="practice-r__feature-icon">✓</div>
              <p className="practice-r__feature-text">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTES SECTION */}
      <section className="practice-r__section practice-r__quotes-section">
        <h2 className="practice-r__section-title">Highlighted Passages</h2>
        
        <div className="practice-r__quotes-container">
          <div className="practice-r__quote-display">
            <div className="practice-r__quote-mark">"</div>
            <blockquote className="practice-r__quote">
              {bookData.quotes[selectedQuoteIndex].text}
            </blockquote>
            <p className="practice-r__quote-context">
              — {bookData.quotes[selectedQuoteIndex].context}
            </p>
          </div>

          <div className="practice-r__quotes-nav">
            {bookData.quotes.map((_, index) => (
              <button
                key={index}
                className={`practice-r__quote-dot ${
                  index === selectedQuoteIndex ? 'practice-r__quote-dot--active' : ''
                }`}
                onClick={() => setSelectedQuoteIndex(index)}
                aria-label={`Show quote ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
