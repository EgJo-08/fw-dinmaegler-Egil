"use client";

import { useId, useState } from "react";
import "./ContactForm.css";

export default function ContactForm({
  recipientName,
  recipientEmail,
  title,
  showNewsletterOptIn = false,
}) {
  const formId = useId();
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const wantsNewsletter = formData.get("newsletter") === "on";
    const recipient = recipientEmail || "4000@dinmaegler.com";
    const body = [
      `Navn: ${name}`,
      `Email: ${email}`,
      `Emne: ${subject}`,
      "",
      "Besked:",
      message,
      ...(wantsNewsletter ? ["", "Nyhedsbrev: Ja tak."] : []),
    ].join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(
      subject || `Besked til ${recipientName || "Din Mægler"}`,
    )}&body=${encodeURIComponent(body)}`;
    setFeedback("Din mailklient åbnes med beskeden klar til afsendelse.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {title && <h2 className="contact-form__title">{title}</h2>}
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor={`${formId}-name`}>Navn</label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Indtast dit navn"
            required
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor={`${formId}-email`}>Email</label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Indtast din email"
            required
          />
        </div>
      </div>
      <div className="contact-form__field">
        <label htmlFor={`${formId}-subject`}>Emne</label>
        <input
          id={`${formId}-subject`}
          name="subject"
          type="text"
          placeholder="Indtast emne"
          required
        />
      </div>
      <div className="contact-form__field">
        <label htmlFor={`${formId}-message`}>Besked</label>
        <textarea
          id={`${formId}-message`}
          name="message"
          placeholder="Skriv din besked her..."
          rows="5"
          required
        />
      </div>
      {showNewsletterOptIn && (
        <label className="contact-form__checkbox" htmlFor={`${formId}-newsletter`}>
          <input
            id={`${formId}-newsletter`}
            name="newsletter"
            type="checkbox"
          />
          <span>Ja tak, jeg vil gerne modtage Din Mæglers nyhedsbrev.</span>
        </label>
      )}
      <button className="contact-form__submit" type="submit">
        Send besked
      </button>
      {feedback && (
        <p className="contact-form__feedback" role="status">
          {feedback}
        </p>
      )}
    </form>
  );
}
