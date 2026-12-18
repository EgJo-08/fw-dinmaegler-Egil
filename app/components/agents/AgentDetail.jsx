"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ContactForm from "../contact/ContactForm";
import { apiBaseUrl, getHomeImageUrl } from "../../lib/homes";
import "./AgentDetail.css";

const agentsApiUrl = `${apiBaseUrl}/agents`;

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

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5.2 7.3a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 9h3.7v12H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.7v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.3V9Z" />
    </svg>
  );
}

function AgentProfile({ agent }) {
  const imageUrl = getHomeImageUrl(agent.image?.path);
  const linkedinUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(agent.name)}`;

  return (
    <main className="agent-detail-page">
      <article className="agent-detail">
        <Link className="agent-detail__back" href="/maeglere">
          &larr; Alle mæglere
        </Link>

        <header className="agent-detail__header">
          <div className="agent-detail__image">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={agent.name}
                fill
                sizes="(max-width: 600px) 40vw, 220px"
                unoptimized
              />
            ) : (
              <div className="agent-detail__image-placeholder" />
            )}
            <div className="agent-detail__social">
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  aria-label={`Email ${agent.name}`}
                >
                  <EmailIcon />
                </a>
              )}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Find ${agent.name} på LinkedIn`}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="agent-detail__identity">
            <h1>{agent.name}</h1>
            <p className="agent-detail__title">{agent.title}</p>
            <div className="agent-detail__contact-links">
              {agent.phone && (
                <a href={`tel:${agent.phone.replace(/\s/g, "")}`}>
                  <PhoneIcon />
                  <span>{agent.phone}</span>
                </a>
              )}
              {agent.email && (
                <a href={`mailto:${agent.email}`}>
                  <EmailIcon />
                  <span>{agent.email}</span>
                </a>
              )}
            </div>
          </div>
        </header>

        <section className="agent-detail__about">
          <h2>Om {agent.name}</h2>
          <p>{agent.description}</p>
        </section>

        <ContactForm
          title={`Kontakt ${agent.name}`}
          recipientName={agent.name}
          recipientEmail={agent.email}
        />
      </article>
    </main>
  );
}

export default function AgentDetail({ slug }) {
  const [agent, setAgent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadAgent() {
      try {
        const response = await fetch(
          `${agentsApiUrl}/${encodeURIComponent(slug)}`,
          { signal: controller.signal },
        );

        if (response.status === 404) {
          setErrorMessage("Medarbejderen blev ikke fundet.");
          return;
        }

        if (!response.ok) {
          throw new Error("Medarbejderen kunne ikke hentes. Prøv igen senere.");
        }

        const result = await response.json();

        if (!result?.data || result.data.slug !== slug) {
          setErrorMessage("Medarbejderen blev ikke fundet.");
          return;
        }

        setAgent(result.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Medarbejderen kunne ikke hentes. Prøv igen senere.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadAgent();

    return () => controller.abort();
  }, [slug]);

  if (isLoading) {
    return (
      <main className="agent-detail-page">
        <p className="agent-detail__state" role="status">
          Henter medarbejder...
        </p>
      </main>
    );
  }

  if (errorMessage || !agent) {
    return (
      <main className="agent-detail-page">
        <div className="agent-detail__state">
          <p role={errorMessage ? "alert" : "status"}>
            {errorMessage || "Medarbejderen blev ikke fundet."}
          </p>
          <Link className="agent-detail__back" href="/maeglere">
            &larr; Alle mæglere
          </Link>
        </div>
      </main>
    );
  }

  return <AgentProfile agent={agent} />;
}
