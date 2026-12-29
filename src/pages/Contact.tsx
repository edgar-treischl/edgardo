import ContactForm from '../components/ContactForm';
import { WRITER_IMAGE } from '../assets';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section - Writer Imagery + Introduction */}
      <section className="contact__heroSection">
        <div className="contact__heroContainer">
          {/* Left Column: Headline & Description */}
          <div className="contact__heroContent">
            <h1 className="contact__heroTitle">
              Let's Connect
            </h1>
            <p className="contact__heroDescription">
              I enjoy discussing data science and platform architecture. Reach out with ideas or questions.
            </p>
          </div>

          {/* Right Column: Writer Image */}
          <div className="contact__heroVisual">
            <div className="contact__writerContainer">
              <img
                src={WRITER_IMAGE}
                alt="Edgar in a contemplative moment"
                className="contact__writerImage"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact__formSection">
        <div className="contact__formContainer">
          <div className="contact__formIntro">
            <h2 className="contact__formTitle">
              Write a note
            </h2>
            <p className="contact__formMeta">
              A few lines are enough. I read every message myself and
              usually reply within a couple of days.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
