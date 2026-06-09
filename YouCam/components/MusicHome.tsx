"use client";

import { Pause, Play, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { defaultTracks, musicGenres, type MusicTrack } from "../lib/musicData";
import { getManagedTracks, MUSIC_EVENT } from "../lib/musicStore";

export function MusicHome() {
  const [tracks, setTracks] = useState<MusicTrack[]>(defaultTracks);
  const [activeTrack, setActiveTrack] = useState<MusicTrack>(defaultTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    function syncTracks() {
      const nextTracks = getManagedTracks(defaultTracks);
      setTracks(nextTracks);
      setActiveTrack((current) => nextTracks.find((track) => track.id === current.id) ?? nextTracks[0] ?? defaultTracks[0]);
    }

    syncTracks();
    window.addEventListener(MUSIC_EVENT, syncTracks);
    window.addEventListener("storage", syncTracks);

    return () => {
      window.removeEventListener(MUSIC_EVENT, syncTracks);
      window.removeEventListener("storage", syncTracks);
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) {
      return;
    }

    if (isPlaying) {
      void audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [activeTrack, isPlaying]);

  const filteredTracks = useMemo(() => {
    const search = query.trim().toLowerCase();
    return tracks.filter((track) => {
      const matchesGenre = genre === "All" || track.genre === genre;
      const matchesSearch = `${track.title} ${track.artist} ${track.genre}`.toLowerCase().includes(search);
      return matchesGenre && matchesSearch;
    });
  }, [genre, query, tracks]);

  function playTrack(track: MusicTrack) {
    if (track.id === activeTrack.id) {
      setIsPlaying((current) => !current);
      return;
    }

    setActiveTrack(track);
    setIsPlaying(true);
  }

  return (
    <main className="music-page">
      <section className="music-hero">
        <div className="music-hero-copy">
          <p className="eyebrow">Music Streaming</p>
          <h1>YouCam Music</h1>
          <p>Listen to tracks, discover artists, and let an administrator add fresh music from the dashboard.</p>
          <div className="hero-actions">
            <button className="download-btn" type="button" onClick={() => playTrack(activeTrack)}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? "Pause" : "Play"} Featured
            </button>
            <a className="ghost-btn" href="/admin">
              Admin Dashboard
            </a>
          </div>
        </div>
        <div className="now-playing-panel">
          <img src={activeTrack.cover} alt={`${activeTrack.title} cover`} />
          <div>
            <p className="eyebrow">Now Playing</p>
            <h2>{activeTrack.title}</h2>
            <p>{activeTrack.artist}</p>
          </div>
          <audio ref={audioRef} src={activeTrack.audioUrl} controls />
        </div>
      </section>

      <section className="music-toolbar" aria-label="Music filters">
        <label className="music-search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search songs or artists" />
        </label>
        <div className="directory">
          {musicGenres.map((item) => (
            <button className={`chip ${genre === item ? "active" : ""}`} key={item} onClick={() => setGenre(item)} type="button">
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Library //</p>
            <h2>Tracks</h2>
          </div>
          <span className="pill">{filteredTracks.length} songs</span>
        </div>
        <div className="track-grid">
          {filteredTracks.map((track) => (
            <article className={`track-card ${track.id === activeTrack.id ? "active" : ""}`} key={track.id}>
              <img src={track.cover} alt={`${track.title} cover`} />
              <div className="track-info">
                <h3>{track.title}</h3>
                <p>{track.artist} - {track.genre}</p>
                <span>{track.description}</span>
              </div>
              <button className="track-play-btn" type="button" onClick={() => playTrack(track)} aria-label={`Play ${track.title}`}>
                {isPlaying && track.id === activeTrack.id ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
