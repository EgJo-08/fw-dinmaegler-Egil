"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  getAuthToken,
  getServerAuthToken,
  subscribeToAuthChanges,
} from "../../lib/auth";
import {
  addFavorite,
  getFavoriteHomeId,
  getFavorites,
  removeFavorite,
} from "../../lib/favorites";

function HeartIcon({ filled }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function useFavoriteState(homeId) {
  const token = useSyncExternalStore(
    subscribeToAuthChanges,
    getAuthToken,
    getServerAuthToken,
  );
  const isLoggedIn = Boolean(token);
  const homeIdString = String(homeId);
  const [favoriteState, setFavoriteState] = useState({
    token: null,
    homeId: null,
    isFavorite: false,
    errorMessage: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const isLoading =
    isLoggedIn &&
    (favoriteState.token !== token || favoriteState.homeId !== homeIdString);
  const isFavorite =
    favoriteState.token === token &&
    favoriteState.homeId === homeIdString &&
    favoriteState.isFavorite;
  const errorMessage =
    favoriteState.token === token && favoriteState.homeId === homeIdString
      ? favoriteState.errorMessage
      : "";

  useEffect(() => {
    if (!token) {
      return;
    }

    const controller = new AbortController();

    async function loadFavoriteStatus() {
      try {
        const favorites = await getFavorites(token, controller.signal);

        if (!controller.signal.aborted) {
          setFavoriteState({
            token,
            homeId: homeIdString,
            isFavorite: favorites.some(
              (favorite) => getFavoriteHomeId(favorite) === homeIdString,
            ),
            errorMessage: "",
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setFavoriteState({
            token,
            homeId: homeIdString,
            isFavorite: false,
            errorMessage:
              error instanceof Error
                ? error.message
                : "Favoritstatus kunne ikke hentes.",
          });
        }
      }
    }

    loadFavoriteStatus();

    return () => controller.abort();
  }, [homeIdString, token]);

  async function handleToggle() {
    if (!token) {
      return;
    }

    setIsSaving(true);

    try {
      if (isFavorite) {
        await removeFavorite(homeId, token);
        setFavoriteState({
          token,
          homeId: homeIdString,
          isFavorite: false,
          errorMessage: "",
        });
      } else {
        await addFavorite(homeId, token);
        setFavoriteState({
          token,
          homeId: homeIdString,
          isFavorite: true,
          errorMessage: "",
        });
      }
    } catch (error) {
      setFavoriteState({
        token,
        homeId: homeIdString,
        isFavorite,
        errorMessage:
          error instanceof Error
            ? error.message
            : "Favoritten kunne ikke opdateres.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return {
    isLoggedIn,
    isFavorite,
    isLoading,
    isSaving,
    errorMessage,
    onToggle: handleToggle,
  };
}

export default function FavoriteButton({ favorite }) {
  const { isLoggedIn, isFavorite, isLoading, isSaving, errorMessage, onToggle } =
    favorite;

  return (
    <div className="home-detail__favorite">
      {isLoggedIn ? (
        <button
          className="home-detail__action"
          type="button"
          aria-label={
            isFavorite ? "Fjern fra favoritter" : "Tilføj til favoritter"
          }
          aria-pressed={isFavorite}
          disabled={isLoading || isSaving}
          onClick={onToggle}
          title={isFavorite ? "Fjern fra favoritter" : "Tilføj til favoritter"}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      ) : (
        <Link
          className="home-detail__action"
          href="/login"
          aria-label="Log ind for at gemme som favorit"
          title="Log ind for at gemme som favorit"
        >
          <HeartIcon filled={false} />
        </Link>
      )}
      {errorMessage && (
        <p className="home-detail__favorite-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
