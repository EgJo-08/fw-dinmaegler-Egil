"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiBaseUrl, getHomeImageUrl } from "../../lib/homes";
import "./HomeAgents.css";

const agentsApiUrl = `${apiBaseUrl}/agents`;

function chooseRandomAgents(agents, count) {
  const shuffled = [...agents];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, count);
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

function AgentCard({ agent }) {
  const imageUrl = getHomeImageUrl(agent.image?.path);
  const linkedinUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(agent.name)}`;

  return (
    <article className="home-agent-card">
      <Link
        className="home-agent-card__profile"
        href={`/maeglere/${agent.slug}`}
        aria-label={`Se profilen for ${agent.name}`}
      >
        <div className="home-agent-card__image">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={agent.name}
              fill
              sizes="(max-width: 520px) 100vw, (max-width: 760px) 50vw, 240px"
              unoptimized
            />
          ) : (
            <div className="home-agent-card__image-placeholder" aria-hidden="true" />
          )}
        </div>
        <div className="home-agent-card__content">
          <h3>{agent.name}</h3>
          <p>{agent.title}</p>
        </div>
      </Link>
      <div className="home-agent-card__links">
        {agent.email && (
          <a
            href={`mailto:${agent.email}`}
            aria-label={`Send en email til ${agent.name}`}
            title={`Email ${agent.name}`}
          >
            <EmailIcon />
          </a>
        )}
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Find ${agent.name} på LinkedIn`}
          title={`LinkedIn: ${agent.name}`}
        >
          <LinkedInIcon />
        </a>
      </div>
    </article>
  );
}

export default function HomeAgents({ showAll = false }) {
  const [agents, setAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadAgents() {
      try {
        const response = await fetch(agentsApiUrl, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Medarbejderne kunne ikke hentes. Prøv igen senere.");
        }

        const result = await response.json();

        if (!result || !Array.isArray(result.data)) {
          throw new Error("Medarbejderdataene har et ugyldigt format.");
        }

        setAgents(showAll ? result.data : chooseRandomAgents(result.data, 3));
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Medarbejderne kunne ikke hentes. Prøv igen senere.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadAgents();

    return () => controller.abort();
  }, [showAll]);

  return (
    <section className="home-agents" aria-labelledby="home-agents-title">
      <div className="home-agents__inner">
        <div className="home-agents__heading">
          <h2 className="home-agents__title" id="home-agents-title">
            {showAll
              ? "Mød alle vores medarbejdere"
              : "Mød vores engagerede medarbejdere"}
          </h2>
          <p>
            Din Mægler er garant for altid veluddannet assistance i dit boligsalg.
            <br />
            Kontakt en af vores medarbejdere.
          </p>
        </div>

        {isLoading ? (
          <p className="home-agents__message" role="status">
            Henter medarbejdere...
          </p>
        ) : errorMessage ? (
          <p className="home-agents__message" role="alert">
            {errorMessage}
          </p>
        ) : agents.length > 0 ? (
          <div className="home-agents__grid">
            {agents.map((agent) => (
              <AgentCard key={agent.id || agent.slug} agent={agent} />
            ))}
          </div>
        ) : (
          <p className="home-agents__message">
            Der er ingen medarbejdere at vise lige nu.
          </p>
        )}

        {!showAll && (
          <div className="home-agents__actions">
            <Link className="home-agents__view-all" href="/maeglere">
              Se alle mæglere
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
