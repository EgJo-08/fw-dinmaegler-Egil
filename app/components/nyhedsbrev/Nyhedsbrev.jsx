"use client";

import { useState } from "react";
import backgroundImage from "../../../images/giant-building-with-sun 2.png";
import "./Nyhedsbrev.css";

const subscribeUrl = "https://dinmaegler.up.railway.app/subscribers";

export default function Nyhedsbrev() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(subscribeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        const responseText = await response.text();
        let errorMessage = responseText;

        if (responseText) {
          try {
            const responseData = JSON.parse(responseText);
            errorMessage =
              responseData?.message || responseData?.error || responseText;
          } catch {
            errorMessage = responseText;
          }
        }

        throw new Error(
          response.status === 500
            ? "Tilmeldingen kunne ikke gennemføres. Du er muligvis allerede tilmeldt."
            : errorMessage || "Tilmeldingen kunne ikke gennemføres.",
        );
      }

      setEmail("");
      setFeedback({
        type: "success",
        message: "Tak for din tilmelding til vores nyhedsbrev!",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Der opstod en fejl. Prøv igen senere.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div
        className="newsletter__background"
        style={{
          backgroundImage: `linear-gradient(rgb(29 43 67 / 88%), rgb(29 43 67 / 88%)), url("${backgroundImage.src}")`,
        }}
        aria-hidden="true"
      />
      <div className="newsletter__content">
        <h2 className="newsletter__title" id="newsletter-title">
          Tilmeld dig vores nyhedsbrev og hold dig opdateret på boligmarkedet
        </h2>
        <div className="newsletter__form-wrapper">
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <label
              className="newsletter__visually-hidden"
              htmlFor="newsletter-email"
            >
              Din email adresse
            </label>
            <input
              className="newsletter__input"
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Indtast din email adresse"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setFeedback(null);
              }}
              required
              disabled={isSubmitting}
            />
            <button
              className="newsletter__submit"
              type="submit"
              aria-label="Tilmeld nyhedsbrev"
              disabled={isSubmitting}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 12h15m-7-7 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
          {feedback && (
            <p
              className={`newsletter__feedback newsletter__feedback--${feedback.type}`}
              role={feedback.type === "error" ? "alert" : "status"}
            >
              {feedback.message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
