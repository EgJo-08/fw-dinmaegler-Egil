"use client";

import Image from "next/image";
import registerBackground from "../../images/register-background.png";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { notifyAuthChange } from "../lib/auth";
import "./login.css"

const loginUrl = "https://dinmaegler.up.railway.app/auth/login";

export default function LogIn() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email").trim();
    const password = formData.get("password");

    try {
      const response = await fetch(loginUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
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
        throw new Error(apiError || "Email eller password er forkert.");
      }

      const token = responseData?.user?.accessToken;

      if (typeof token !== "string" || !token) {
        throw new Error("Login lykkedes ikke: API'et returnerede ingen token.");
      }

      sessionStorage.setItem("authToken", token);
      notifyAuthChange();
      router.replace("/");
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
    <article className="login-wrapper">
      <article className="login-header">
        <Image src={registerBackground} alt="background" />
        <h2>log ind</h2>
      </article>
      <article className="login">
        <h1>Log ind på din konto</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-flex">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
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
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage && <p role="alert">{errorMessage}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logger ind..." : "Log ind"}
          </button>
        </form>
        <section className="social-login">
          <p>Log ind med</p>
          <div className="social-login-buttons">
            <button className="social-google">Google</button>
            <button className="social-facebook">Facebook</button>
            <button className="social-twitter">Twitter</button>
          </div>
        </section>
        <p className="login-register-link">
          Har du ikke en konto? <Link href="/register">Opret bruger.</Link>
        </p>
      </article>
    </article>
  );
}