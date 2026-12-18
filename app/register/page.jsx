"use client";
import "./register.css"
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import registerBackground from "../../images/register-background.png";

const registerUrl = "https://dinmaegler.up.railway.app/auth/register";

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setErrorMessage("Adgangskoderne er ikke ens.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(registerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const responseText = await response.text();
      let responseData = responseText;

      if (responseText) {
        try {
          responseData = JSON.parse(responseText);
        } catch {
          responseData = responseText;
        }
      }

      if (!response.ok) {
        const apiError =
          typeof responseData === "string"
            ? responseData
            : responseData?.message || responseData?.error;
        throw new Error(apiError || "Brugeren kunne ikke oprettes.");
      }

      setSuccess(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Der opstod en fejl. Prøv igen."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <article className="register-wrapper">
        <article className="register-header">
            <Image src={registerBackground} alt="background"/>
            <h2>opret bruger</h2>
        </article>
    <article className="register">
      <h2>Opret bruger hos Din Mægler</h2>

      {success ? (
        <p role="status">
          Bruger oprettet. <Link href="/login">Log ind her.</Link>
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-flex">
            <label htmlFor="name">Fulde navn</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Fulde navn"
              autoComplete="name"
              required
            />
          </div>

          <div className="form-flex">
            <label htmlFor="email">Email adresse</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email adresse"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-flex">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>

          <div className="form-flex">
            <label htmlFor="confirmPassword">Bekræft password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Bekræft password"
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>

          {errorMessage && <p role="alert">{errorMessage}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Opretter bruger..." : "Opret bruger"}
          </button>
        </form>
      )}
      </article>
    </article>
  );
}