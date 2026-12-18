"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getHomeImageUrl, homesApiUrl } from "../../lib/homes";
import "./HomeListings.css";

const currencyFormatter = new Intl.NumberFormat("da-DK");
const energyLabelColors = {
  A: "#18a987",
  B: "#f4c842",
  C: "#f08c3d",
  D: "#ed5357",
  E: "#e9484d",
  F: "#d8343d",
  G: "#bd252e",
};

function chooseRandomHomes(homes, count) {
  const shuffled = [...homes];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, count);
}

function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("da-DK");
}

function matchesHomeSearch(home, query) {
  const terms = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);

  if (terms.length === 0) {
    return true;
  }

  const searchableText = [
    home.address1,
    home.address2,
    home.postalcode,
    home.city,
    home.type,
    home.energylabel,
    home.description,
    home.rooms,
    home.price,
    home.cost,
    home.livingspace,
  ]
    .filter((value) => value != null)
    .map(normalizeSearchText)
    .join(" ");

  return terms.every((term) => searchableText.includes(term));
}

export function HomeCard({ home }) {
  const imageUrl = getHomeImageUrl(
    home.thumbnail?.path || home.images?.[0]?.path,
  );

  return (
    <Link className="home-card-link" href={`/salg/${home.slug}`}>
      <article className="home-card">
        <div className="home-card__image">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={`${home.type} på ${home.address1}`}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              unoptimized
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />
          )}
        </div>
        <div className="home-card__content">
          <h3 className="home-card__address">
            {home.address1}
            {home.address2 ? `, ${home.address2}` : ""}
          </h3>
          <p className="home-card__location">
            {home.postalcode} {home.city}
          </p>
          <p className="home-card__summary">
            {home.type} · Ejerudgift: {currencyFormatter.format(home.cost)} kr.
          </p>
          <div className="home-card__footer">
            <div className="home-card__features">
              <span
                className="home-card__energy-label"
                style={{
                  "--energy-label-color":
                    energyLabelColors[home.energylabel] || "#758096",
                }}
                aria-label={`Energimærke ${home.energylabel}`}
              >
                {home.energylabel}
              </span>
              <span>
                {home.rooms} værelser · {home.livingspace} m²
              </span>
            </div>
            <p className="home-card__price">
              Kr. {currencyFormatter.format(home.price)}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function HomeListings({ limit = 4, showAll = false }) {
  const [homes, setHomes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const query = showAll
      ? new URLSearchParams(window.location.search).get("q")?.trim() || ""
      : "";

    async function loadHomes() {
      try {
        const response = await fetch(homesApiUrl, { signal: controller.signal });

        if (!response.ok) {
          throw new Error("Boligerne kunne ikke hentes. Prøv igen senere.");
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
          throw new Error("Boligdataene har et ugyldigt format.");
        }

        setSearchTerm(query);

        const availableHomes = showAll
          ? result.data.filter((home) => matchesHomeSearch(home, query))
          : result.data;

        setHomes(
          showAll
            ? availableHomes
            : chooseRandomHomes(availableHomes, limit),
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Boligerne kunne ikke hentes. Prøv igen senere.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadHomes();

    return () => controller.abort();
  }, [limit, showAll]);

  return (
    <section className="home-listings" aria-labelledby="home-listings-title">
      <div className="home-listings__inner">
        <div className="home-listings__heading">
          <h2 className="home-listings__title" id="home-listings-title">
            {searchTerm
              ? "Søgeresultater"
              : showAll
                ? "Alle boliger"
                : "Udvalgte Boliger"}
          </h2>
          <p className="home-listings__subtitle">
            {searchTerm
              ? isLoading
                ? `Søger efter “${searchTerm}”...`
                : `Vi fandt ${homes.length} ${
                    homes.length === 1 ? "bolig" : "boliger"
                  } med søgningen “${searchTerm}”.`
              : "Se vores udvalg af boliger til salg, og find dit næste hjem."}
          </p>
        </div>

        {isLoading ? (
          <p className="home-listings__message" role="status">
            Henter boliger...
          </p>
        ) : errorMessage ? (
          <p className="home-listings__message" role="alert">
            {errorMessage}
          </p>
        ) : homes.length > 0 ? (
          <div className="home-listings__grid">
            {homes.map((home) => (
              <HomeCard key={home.id} home={home} />
            ))}
          </div>
        ) : (
          <p className="home-listings__message">
            {searchTerm
              ? `Vi fandt ingen boliger, der matcher “${searchTerm}”. Prøv en anden søgning.`
              : "Der er ingen boliger til salg lige nu."}
          </p>
        )}

        {!showAll ? (
          <div className="home-listings__actions">
            <Link className="home-listings__view-all" href="/salg">
              Se alle boliger
            </Link>
          </div>
        ) : searchTerm ? (
          <div className="home-listings__actions">
            <Link className="home-listings__view-all" href="/salg">
              Vis alle boliger
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
