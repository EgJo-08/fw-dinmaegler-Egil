"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFavoriteState } from "./FavoriteButton";
import HomeGallery from "./HomeGallery";
import { getHomeImageUrl, homesApiUrl } from "../../lib/homes";
import "./HomeDetail.css";

const currencyFormatter = new Intl.NumberFormat("da-DK");

function formatCurrency(value) {
  return value == null ? "—" : `${currencyFormatter.format(value)} kr.`;
}

function formatArea(value) {
  return value == null ? "—" : `${value} m²`;
}

function PropertyFacts({ home }) {
  const facts = [
    ["Boligareal", formatArea(home.livingspace)],
    ["Grundareal", formatArea(home.lotsize)],
    ["Rum/værelser", home.rooms || "—"],
    ["Kælder", formatArea(home.basementsize)],
    ["Byggeår", home.built || "—"],
    ["Ombygget", home.remodel || "—"],
    ["Energimærke", home.energylabel || "—"],
    ["Udbetaling", formatCurrency(home.payment)],
    ["Brutto pr. md.", formatCurrency(home.gross)],
    ["Netto pr. md.", formatCurrency(home.netto)],
    ["Ejerudgift", formatCurrency(home.cost)],
  ];

  return (
    <dl className="home-detail__facts" id="bolig-detaljer">
      {facts.map(([label, value]) => (
        <div className="home-detail__fact" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function AgentCard({ agent }) {
  if (!agent) {
    return null;
  }

  const agentImageUrl = getHomeImageUrl(agent.image?.path);

  return (
    <section className="home-detail__agent">
      <h2>Ansvarlig mægler</h2>
      <div className="home-detail__agent-card">
        {agentImageUrl && (
          <div className="home-detail__agent-image">
            <Image
              src={agentImageUrl}
              alt={agent.name || "Ansvarlig mægler"}
              fill
              sizes="(max-width: 700px) 100vw, 260px"
              unoptimized
            />
          </div>
        )}
        <div>
          <h3>{agent.name}</h3>
          <p className="home-detail__agent-title">{agent.title}</p>
          {agent.phone && (
            <a href={`tel:${agent.phone.replace(/\s/g, "")}`}>
              {agent.phone}
            </a>
          )}
          {agent.email && <a href={`mailto:${agent.email}`}>{agent.email}</a>}
        </div>
      </div>
    </section>
  );
}

function HomeDetailContent({ home }) {
  const favorite = useFavoriteState(home.id);
  const images = Array.isArray(home.images)
    ? home.images.filter((image) => getHomeImageUrl(image.path))
    : [];
  const heroImage = images[0];
  const heroImageUrl = getHomeImageUrl(heroImage?.path);
  const displayAddress = [home.address1, home.address2]
    .filter(Boolean)
    .join(", ");
  const mapQuery =
    typeof home.lat === "number" && typeof home.long === "number"
      ? `${home.lat},${home.long}`
      : `${displayAddress}, ${home.postalcode} ${home.city}`;
  const mapUrl = new URL("https://www.google.com/maps/search/");
  mapUrl.searchParams.set("api", "1");
  mapUrl.searchParams.set("query", mapQuery);

  return (
    <main className="home-detail-page">
      <div className="home-detail">
        <Link className="home-detail__back" href="/salg">
          &larr; Tilbage til boliger
        </Link>

        <div className="home-detail__hero">
          {heroImageUrl ? (
            <Image
              src={heroImageUrl}
              alt={`${home.type} på ${displayAddress}`}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 1120px"
              unoptimized
            />
          ) : (
            <div className="home-detail__image-placeholder" />
          )}
        </div>

        <div className="home-detail__summary">
          <div className="home-detail__address">
            <h1>{displayAddress}</h1>
            <p>
              {home.postalcode} {home.city}
            </p>
          </div>
          <HomeGallery
            image={heroImage}
            floorplan={home.floorplan}
            displayAddress={displayAddress}
            favorite={favorite}
            mapUrl={mapUrl.toString()}
          />
          <p className="home-detail__price">
            Kr. {currencyFormatter.format(home.price)}
          </p>
        </div>

        <PropertyFacts home={home} />

        <div className="home-detail__body">
          <section className="home-detail__description">
            <h2>Beskrivelse</h2>
            <p>{home.description}</p>
          </section>
          <AgentCard agent={home.agent} />
        </div>
      </div>
    </main>
  );
}

export default function HomeDetail({ slug }) {
  const [home, setHome] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadHome() {
      try {
        const response = await fetch(
          `${homesApiUrl}/${encodeURIComponent(slug)}`,
          { signal: controller.signal },
        );

        if (response.status === 404) {
          setErrorMessage("Boligen blev ikke fundet.");
          return;
        }

        if (!response.ok) {
          throw new Error("Boligen kunne ikke hentes. Prøv igen senere.");
        }

        const result = await response.json();

        if (!result.data || result.data.slug !== slug) {
          setErrorMessage("Boligen blev ikke fundet.");
          return;
        }

        setHome(result.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Boligen kunne ikke hentes. Prøv igen senere.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadHome();

    return () => controller.abort();
  }, [slug]);

  if (isLoading) {
    return (
      <main className="home-detail-page">
        <p className="home-detail__state" role="status">
          Henter bolig...
        </p>
      </main>
    );
  }

  if (errorMessage || !home) {
    return (
      <main className="home-detail-page">
        <div className="home-detail__state">
          <p role={errorMessage ? "alert" : "status"}>
            {errorMessage || "Boligen blev ikke fundet."}
          </p>
          <Link className="home-detail__back" href="/salg">
            &larr; Tilbage til boliger
          </Link>
        </div>
      </main>
    );
  }

  return <HomeDetailContent home={home} />;
}
