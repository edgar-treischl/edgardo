import BookPreview from '../components/BookPreview';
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
    summary: "Many students learn to analyze data using commercial packages, even though there is an open-source software with cutting-edge possibilities: R, a programming language with countless cool features for applied empirical research. Practice R introduces R to social science students, inspiring them to consider R as an excellent choice. In a non-technical pragmatic way, this book covers all typical steps of applied empirical research. Learn how to prepare, analyze, and visualize data in R. Discover how to collect data, generate reports, or automate error-prone tasks.",
    publisher: "De Gruyter Oldenbourg",
    year: "2023",
    genre: "Programming",
    purchaseUrl: "https://www.amazon.de/Practice-R-interactive-textbook-English-ebook/dp/B0BZMHXC1Z/ref=sr_1_1?__mk_de_DE=ÅMÅŽÕÑ&crid=FPEY7A50BRDI&dib=eyJ2IjoiMSJ9.Xo5dusO-Fu_bjSWvR3jMJbo42cdWy4QhkRa3YOdLofs.z4aNrSim3e1fIvhL2YjwraLdItDbDeYS1X5hMjaouZQ&dib_tag=se&keywords=Practice%2BR%2BTreischl&qid=1798547640&sprefix=practice%2Br%2Btreischl%2Caps%2C151&sr=8-1&th=1"
  },
  {
    title: "Wirkungsevaluation",
    cover: WIRKUNGSEVALUATION_COVER,
    summary: "Evaluationen stellen auf die kausalen Wirkungen einer Maßnahme ab. Das Lehrbuch führt in die entsprechenden theoretischen und methodischen Grundlagen der Wirkungsevaluation ein und illustriert diese anhand ausgewählter Beispiele. Ziel des Buches ist es dabei, einen praktischen Bezug zum Ablauf einer Evaluation und den einzelnen Entscheidungsschritten herzustellen, aber auch mögliche Fallstricke unterschiedlicher Evaluationsverfahren aufzuzeigen. Die Lektüre ist daher sowohl für Evaluationsforscher/innen als auch Nutzer/innen, Auftraggebende und Betroffene einer Evaluation ertragreich.",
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
        <div className="books__header">
          <h1 className="books__title">My Published Books</h1>
          <p className="books__subtitle">Discover my published works and research contributions.</p>
        </div>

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