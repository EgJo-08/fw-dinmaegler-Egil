"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  getAuthToken,
  getServerAuthToken,
  subscribeToAuthChanges,
} from "../../lib/auth";
import {
  getFavoriteHomeId,
  getFavoriteHomeRecord,
  getFavorites,
} from "../../lib/favorites";
import { homesApiUrl } from "../../lib/homes";
import { HomeCard } from "./HomeListings";
import "./FavoritesPage.css";

async function getHomesFromFavorites(token, signal) {
  const favorites = await getFavorites(token, signal);
  const favoriteHomes = favorites.map(getFavoriteHomeRecord);

  if (
    favoriteHomes.every(
      (home) => home && typeof home === "object" && home.slug && home.address1,
    )
  ) {
    return favoriteHomes;
  }

  const favoriteIds = new Set(
    favorites.map(getFavoriteHomeId).filter((id) => id !== null),
  );

  if (favoriteIds.size === 0 && favorites.length > 0) {
    throw new Error("Boligerne i favoritlisten kunne ikke genkendes.");
  }

  const response = await fetch(homesApiUrl, { signal });

  if (!response.ok) {
    throw new Error("Boligerne kunne ikke hentes. Prøv igen senere.");
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Boligdataene har et ugyldigt format.");
  }

  return result.data.filter((home) => favoriteIds.has(String(home.id)));
}

export default function FavoritesPage() {
  const token = useSyncExternalStore(
    subscribeToAuthChanges,
    getAuthToken,
    getServerAuthToken,
  );
  const isLoggedIn = Boolean(token);
  const [favoritesState, setFavoritesState] = useState({
    token: null,
    homes: [],
    errorMessage: "",
  });
  const isLoading = isLoggedIn && favoritesState.token !== token;
  const homes = favoritesState.token === token ? favoritesState.homes : [];
  const errorMessage =
    favoritesState.token === token ? favoritesState.errorMessage : "";

  useEffect(() => {
    if (!token) {
      return;
    }

    const controller = new AbortController();

    async function loadFavoriteHomes() {
      try {
        const favoriteHomes = await getHomesFromFavorites(
          token,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setFavoritesState({ token, homes: favoriteHomes, errorMessage: "" });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setFavoritesState({
            token,
            homes: [],
            errorMessage:
              error instanceof Error
                ? error.message
                : "Favoritterne kunne ikke hentes.",
          });
        }
      }
    }

    loadFavoriteHomes();

    return () => controller.abort();
  }, [token]);

  return (
    <main>
      <section className="home-listings" aria-labelledby="favorites-title">
        <div className="home-listings__inner">
          <div className="home-listings__heading">
            <h1 className="home-listings__title" id="favorites-title">
              Mine favoritter
            </h1>
            <p className="home-listings__subtitle">
              Dine gemte boliger samlet ét sted.
            </p>
          </div>

          {!isLoggedIn ? (
            <div className="favorites-page__prompt">
              <p>Log ind for at se og gemme dine favoritboliger.</p>
              <Link className="home-listings__view-all" href="/login">
                Log ind
              </Link>
            </div>
          ) : isLoading ? (
            <p className="home-listings__message" role="status">
              Henter dine favoritter...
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
              Du har ikke gemt nogen favoritter endnu.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
