"use client";

import Link from "next/link";
import { Download, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { MediaItem } from "../lib/data";
import { getCustomMovies, getRemovedMovieIds } from "../lib/adminStore";

type WatchClientProps = {
  id: string;
  media: MediaItem | null;
};

export function WatchClient({ id, media }: WatchClientProps) {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(media);

  useEffect(() => {
    const customMovie = getCustomMovies().find((movie) => movie.id === id);
    const removedIds = getRemovedMovieIds();

    if (customMovie) {
      setActiveMedia(customMovie);
      return;
    }

    if (media && !removedIds.includes(media.id)) {
      setActiveMedia(media);
      return;
    }

    setActiveMedia(null);
  }, [id, media]);

  if (!activeMedia) {
    return (
      <main className="page-shell not-found-panel">
        <h1>Movie not found</h1>
        <Link className="download-btn" href="/movies">
          Back to movies
        </Link>
      </main>
    );
  }

  return (
    <main className="watch-page">
      <section className="watch-hero">
        <img className="watch-backdrop" src={activeMedia.backdrop} alt="" />
        <div className="watch-overlay" />
        <div className="watch-copy">
          <p className="eyebrow">{activeMedia.type}</p>
          <h1>{activeMedia.title}</h1>
          <div className="meta">
            <span className="pill">{activeMedia.year}</span>
            <span className="pill">{activeMedia.genre}</span>
            <span className="pill">{activeMedia.vj}</span>
          </div>
          <p>{activeMedia.description}</p>
          <div className="hero-actions">
            <button className="download-btn" type="button">
              <Play size={18} />
              Play
            </button>
            <button className="ghost-btn" type="button">
              <Download size={18} />
              Download Now
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
