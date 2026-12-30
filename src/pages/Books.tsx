import BookPreview from '../components/BookPreview';
import PageHeader from '../components/PageHeader';
import { PRACTICE_R_COVER, WIRKUNGSEVALUATION_COVER } from '../assets';
import './Books.css';

interface Book {
  id?: string;
  title: string;
  cover: string;
  summary: string;
  publisher: string;
  year: string;
  genre: string;
  purchaseUrl: string;
  subtitle?: string;
  details?: React.ReactNode;
}

interface BooksProps {
  onViewBook?: (page: 'practice-r') => void;
}

const books: Book[] = [
  {
    id: 'practice-r',
    title: "Practice R",
    cover: PRACTICE_R_COVER,
    summary: "Many students learn to analyze data using commercial packages, even though there is an open-source software with cutting-edge possibilities: R, a programming language with countless cool features for applied empirical research.",
    publisher: "De Gruyter Oldenbourg",
    year: "2023",
    genre: "Programming",
    purchaseUrl: "https://www.amazon.de/Practice-R-interactive-textbook-English-ebook/dp/B0BZMHXC1Z/ref=sr_1_1?__mk_de_DE=ÅMÅŽÕÑ&crid=FPEY7A50BRDI&dib=eyJ2IjoiMSJ9.Xo5dusO-Fu_bjSWvR3jMJbo42cdWy4QhkRa3YOdLofs.z4aNrSim3e1fIvhL2YjwraLdItDbDeYS1X5hMjaouZQ&dib_tag=se&keywords=Practice%2BR%2BTreischl&qid=1798547640&sprefix=practice%2Br%2Btreischl%2Caps%2C151&sr=8-1&th=1"
  },
  {
    title: "Wirkungsevaluation",
    cover: WIRKUNGSEVALUATION_COVER,
    summary: "Evaluationen stellen auf die kausalen Wirkungen einer Maßnahme ab. Das Lehrbuch führt in die entsprechenden theoretischen und methodischen Grundlagen der Wirkungsevaluation ein und illustriert diese anhand ausgewählter Beispiele.",
    publisher: "Beltz Juventa",
    year: "2020",
    genre: "Evaluation",
    purchaseUrl: "https://www.amazon.de/Wirkungsevaluation-Grundlagen-standardisierter-nichtstandardisierter-Sozialforschung-ebook/dp/B084KMMTFR/?_encoding=UTF8&pd_rd_w=Bz9D6&content-id=amzn1.sym.7308f6f7-d8e3-4b2c-b4e0-cb4226d5340e&pf_rd_p=7308f6f7-d8e3-4b2c-b4e0-cb4226d5340e&pf_rd_r=703-6360167-2339033&pd_rd_wg=qQcMy&pd_rd_r=5f65439c-26cf-4989-baa4-b31bc6a76fb7&th=1"
  }
];

export default function Books({ onViewBook }: BooksProps) {
  const handleBookClick = (bookId?: string) => {
    if (bookId === 'practice-r' && onViewBook) {
      onViewBook('practice-r');
    }
  };

  return (
    <div className="shell__panel books-panel">
      <section className="books__section">
        <PageHeader 
          title="Published Books" 
          subtitle="Discover published works and research contributions."
        />

        <div className="books__grid">
          {books.map((book, index) => (
            <BookPreview 
              key={index} 
              book={book} 
              onViewBook={() => handleBookClick(book.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}