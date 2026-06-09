"use client";

import type { FormEvent } from "react";
import { Disc3, Music, Plus, RotateCcw, Save, ShieldCheck, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AdminLogo } from "../../components/AdminLogo";
import { Footer } from "../../components/Footer";
import { Navbar } from "../../components/Navbar";
import { defaultTracks, musicGenres, type MusicTrack } from "../../lib/musicData";
import { getManagedTracks, removeTrack, restoreDefaultTracks, saveCustomTrack } from "../../lib/musicStore";

const defaultCover = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=700&q=80";
const defaultAudio = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminPage() {
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tracks, setTracks] = useState<MusicTrack[]>(defaultTracks);
  const [message, setMessage] = useState("Login to manage music.");

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("Afro Pop");
  const [year, setYear] = useState("2026");
  const [cover, setCover] = useState(defaultCover);
  const [audioUrl, setAudioUrl] = useState(defaultAudio);
  const [description, setDescription] = useState("");

  const trackCount = useMemo(() => tracks.length, [tracks]);

  useEffect(() => {
    refreshTracks();
  }, []);

  function refreshTracks() {
    setTracks(getManagedTracks(defaultTracks));
  }

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (adminEmail === "admin@youcam.com" && adminPassword === "admin123") {
      setIsLoggedIn(true);
      setMessage("Administrator logged in.");
      return;
    }

    setMessage("Use admin@youcam.com and password admin123.");
  }

  function handleAddTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const id = slugify(`${artist}-${title}`);
    if (!id || !artist.trim() || !audioUrl.trim()) {
      setMessage("Add title, artist, and audio URL before saving.");
      return;
    }

    saveCustomTrack({
      id,
      title,
      artist,
      genre,
      year,
      cover: cover || defaultCover,
      audioUrl: audioUrl || defaultAudio,
      description: description || "New administrator-added track."
    });

    setTitle("");
    setArtist("");
    setDescription("");
    refreshTracks();
    setMessage(`${title} was added to the music library.`);
  }

  function handleRemoveTrack(id: string, trackTitle: string) {
    removeTrack(id, defaultTracks);
    refreshTracks();
    setMessage(`${trackTitle} was removed from the music library.`);
  }

  function handleRestore() {
    restoreDefaultTracks();
    refreshTracks();
    setMessage("Default tracks were restored.");
  }

  return (
    <>
      <Navbar />
      <AdminLogo />
      <main className="admin-page">
        <section className="admin-hero">
          <div>
            <p className="eyebrow">Administrator</p>
            <h1>Manage Music</h1>
            <p>Add songs, remove tracks, and control what listeners see on the YouCam Music homepage.</p>
          </div>
          <form className="admin-login-panel" onSubmit={handleLogin}>
            <ShieldCheck size={28} />
            <h2>Admin Login</h2>
            <label>
              Email
              <input value={adminEmail} onChange={(event) => setAdminEmail(event.target.value)} type="email" />
            </label>
            <label>
              Password
              <input value={adminPassword} onChange={(event) => setAdminPassword(event.target.value)} type="password" />
            </label>
            <button className="download-btn" type="submit">
              Sign In
            </button>
            <p className="admin-message">{message}</p>
          </form>
        </section>

        {isLoggedIn ? (
          <section className="admin-grid">
            <form className="admin-form" onSubmit={handleAddTrack}>
              <div className="section-head compact">
                <div>
                  <p className="eyebrow">New Song</p>
                  <h2>Add Music</h2>
                </div>
                <span className="pill">{trackCount} songs</span>
              </div>

              <div className="form-grid">
                <label>
                  Song Title
                  <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="City Nights" />
                </label>
                <label>
                  Artist
                  <input value={artist} onChange={(event) => setArtist(event.target.value)} placeholder="Artist name" />
                </label>
                <label>
                  Genre
                  <select value={genre} onChange={(event) => setGenre(event.target.value)}>
                    {musicGenres.filter((item) => item !== "All").map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Year
                  <input value={year} onChange={(event) => setYear(event.target.value)} placeholder="2026" />
                </label>
              </div>

              <label>
                Cover Image URL
                <input value={cover} onChange={(event) => setCover(event.target.value)} placeholder="https://example.com/cover.jpg" />
              </label>
              <label>
                Audio File URL
                <input value={audioUrl} onChange={(event) => setAudioUrl(event.target.value)} placeholder="https://example.com/song.mp3" />
              </label>
              <label>
                Description
                <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} />
              </label>

              <button className="download-btn" type="submit">
                <Save size={18} />
                Save Song
              </button>
            </form>

            <aside className="admin-sidebar">
              <div className="admin-stat">
                <Disc3 size={22} />
                <div>
                  <strong>Music Library</strong>
                  <span>{trackCount} visible songs</span>
                </div>
              </div>
              <button className="ghost-btn" type="button" onClick={handleRestore}>
                <RotateCcw size={18} />
                Restore Default Songs
              </button>
              <div className="admin-movie-list">
                {tracks.map((track) => (
                  <div className="admin-movie-item" key={track.id}>
                    <div>
                      <strong>{track.title}</strong>
                      <span>{track.artist} - {track.genre}</span>
                    </div>
                    <button type="button" onClick={() => handleRemoveTrack(track.id, track.title)} aria-label={`Remove ${track.title}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </aside>
          </section>
        ) : (
          <section className="admin-locked panel">
            <Plus size={22} />
            <Music size={22} />
            <p>Sign in above to add or remove music.</p>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
