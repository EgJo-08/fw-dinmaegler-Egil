import contactBackground from "../../../images/giant-building-with-sun 2.png";
import ContactForm from "./ContactForm";
import "./ContactPage.css";

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M6.6 2.8 9.2 2c.8-.2 1.6.2 1.9 1l1.2 3.2c.3.7 0 1.5-.6 1.9l-1.6 1.2a15 15 0 0 0 4.6 4.6l1.2-1.6c.4-.6 1.2-.9 1.9-.6l3.2 1.2c.8.3 1.2 1.1 1 1.9l-.8 2.6c-.2.7-.9 1.2-1.7 1.2C10 18.6 5.4 14 5.4 8.5c0-.8.5-1.5 1.2-1.7Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.3L20.2 7H3.8l8.2 5.3Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" fill="currentColor" />
    </svg>
  );
}

export default function ContactPage() {
  const mapUrl =
    "https://www.google.com/maps?q=St%C3%A6ndertorvet%2078%2C%204000%20Roskilde&output=embed";

  return (
    <main className="contact-page">
      <div
        className="contact-page__banner"
        style={{
          backgroundImage: `linear-gradient(rgb(20 37 56 / 82%), rgb(20 37 56 / 82%)), url("${contactBackground.src}")`,
        }}
      >
        <h1>Kontakt os</h1>
      </div>

      <div className="contact-page__content">
        <header className="contact-page__intro">
          <h2>Vi sidder klar til at besvare dine spørgsmål</h2>
          <p>
            Der kan opstå tvivl om mange ting, når man gerne vil eller er i gang
            med at sælge sin bolig.
            <br />
            Vores medarbejdere sidder klar alle ugens dage til at svare på dine
            spørgsmål.
          </p>
        </header>

        <div className="contact-page__columns">
          <ContactForm
            recipientName="Din Mægler"
            recipientEmail="4000@dinmaegler.com"
            showNewsletterOptIn
          />

          <aside className="contact-page__info" aria-label="Kontaktinformation">
            <a className="contact-page__info-item" href="tel:+4570704000">
              <span className="contact-page__icon">
                <PhoneIcon />
              </span>
              <strong>Ring til os</strong>
              <span>+45 7070 4000</span>
            </a>
            <a
              className="contact-page__info-item"
              href="mailto:4000@dinmaegler.com"
            >
              <span className="contact-page__icon">
                <EmailIcon />
              </span>
              <strong>Send en mail</strong>
              <span>4000@dinmaegler.com</span>
            </a>
            <a
              className="contact-page__info-item"
              href="https://www.google.com/maps/search/?api=1&query=St%C3%A6ndertorvet%2078%2C%204000%20Roskilde"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-page__icon">
                <LocationIcon />
              </span>
              <strong>Besøg butikken</strong>
              <span>Stændertorvet 78, 4000 Roskilde</span>
            </a>
          </aside>
        </div>
      </div>

      <div className="contact-page__map">
        <iframe
          title="Find Din Mægler på Stændertorvet 78 i Roskilde"
          src={mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </main>
  );
}
