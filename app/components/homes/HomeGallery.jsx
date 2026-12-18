"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FavoriteButton from "./FavoriteButton";
import { getHomeImageUrl } from "../../lib/homes";

function ImageIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="8.5" cy="9" r="1.5" fill="currentColor" />
      <path
        d="m4 17 5-5 3 3 3-4 5 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m12 3 9 5-9 5-9-5 9-5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m3 12 9 5 9-5M3 16l9 5 9-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function HomeGallery({
  image,
  floorplan,
  displayAddress,
  favorite,
  mapUrl,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState("image");
  const dialogRef = useRef(null);
  const previousOverflowRef = useRef(null);
  const activeImage = activeView === "floorplan" ? floorplan : image;
  const activeImageUrl = getHomeImageUrl(activeImage?.path);
  const hasImage = Boolean(getHomeImageUrl(image?.path));
  const hasFloorplan = Boolean(getHomeImageUrl(floorplan?.path));

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!isOpen) {
      if (dialog.open) {
      dialog.close();
      }

      return;
    }

    previousOverflowRef.current = {
      body: document.body.style.overflow,
      documentElement: document.documentElement.style.overflow,
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
      dialog.close();
      }

      if (previousOverflowRef.current) {
      document.body.style.overflow = previousOverflowRef.current.body;
      document.documentElement.style.overflow =
        previousOverflowRef.current.documentElement;
      previousOverflowRef.current = null;
      }
    };
  }, [isOpen]);

  function openViewer(view) {
    const imageToShow = view === "floorplan" ? floorplan : image;

    if (!getHomeImageUrl(imageToShow?.path)) {
      return;
    }

    setActiveView(view);
    setIsOpen(true);
  }

  function closeViewer() {
    setIsOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeViewer();
    }
  }

  return (
    <>
      <nav className="home-detail__actions" aria-label="Bolighandlinger">
        <button
          className="home-detail__action"
          type="button"
          aria-label="Vis hovedbillede"
          title="Hovedbillede"
          disabled={!hasImage}
          onClick={() => openViewer("image")}
        >
          <ImageIcon />
        </button>
        <button
          className="home-detail__action"
          type="button"
          aria-label="Vis plantegning"
          title="Plantegning"
          disabled={!hasFloorplan}
          onClick={() => openViewer("floorplan")}
        >
          <LayersIcon />
        </button>
        <a
          className="home-detail__action"
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Vis boligen på Google Maps"
          title="Vis på Google Maps"
        >
          <MapIcon />
        </a>
        <FavoriteButton favorite={favorite} />
      </nav>

      <dialog
        className="home-gallery"
        ref={dialogRef}
        aria-label={`${activeView === "floorplan" ? "Plantegning" : "Hovedbillede"} for ${displayAddress}`}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClose={closeViewer}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeViewer();
          }
        }}
      >
        <div className="home-gallery__content">
          <button
            className="home-gallery__close"
            type="button"
            aria-label="Luk visning"
            onClick={closeViewer}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {activeImageUrl ? (
            <div className="home-gallery__viewer">
              <Image
                src={activeImageUrl}
                alt={
                  activeView === "floorplan"
                    ? `Plantegning for ${displayAddress}`
                    : `Hovedbillede af ${displayAddress}`
                }
                fill
                sizes="(max-width: 900px) 96vw, 1000px"
                unoptimized
              />
            </div>
          ) : (
            <p className="home-gallery__empty">Billedet er ikke tilgængeligt.</p>
          )}

          <div className="home-gallery__toolbar">
            <button
              className="home-detail__action"
              type="button"
              aria-label="Vis hovedbillede"
              aria-pressed={activeView === "image"}
              disabled={!hasImage}
              onClick={() => setActiveView("image")}
            >
              <ImageIcon />
            </button>
            <button
              className="home-detail__action"
              type="button"
              aria-label="Vis plantegning"
              aria-pressed={activeView === "floorplan"}
              disabled={!hasFloorplan}
              onClick={() => setActiveView("floorplan")}
            >
              <LayersIcon />
            </button>
            <a
              className="home-detail__action"
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Vis boligen på Google Maps"
              title="Vis på Google Maps"
            >
              <MapIcon />
            </a>
            <FavoriteButton favorite={favorite} />
          </div>
        </div>
      </dialog>
    </>
  );
}
