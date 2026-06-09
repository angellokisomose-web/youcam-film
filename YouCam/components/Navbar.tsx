"use client";

import Link from "next/link";
import { Music2, Search, Shield } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [query, setQuery] = useState("");

  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark">Y</span>
        <span>YouCam Music</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/">Home</Link>
        <Link href="/">Songs</Link>
        <Link href="/">Artists</Link>
        <Link href="/admin">Admin</Link>
      </nav>
      <div className="header-actions">
        <label className="search">
          <span className="sr-only">Search titles</span>
          <Search size={17} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="Search songs, artists, genres"
          />
        </label>
        <button className="login-btn" type="button" aria-label="Login">
          <Music2 size={18} />
          <span>Login</span>
        </button>
        <Link className="admin-shortcut" href="/admin" aria-label="Administrator">
          <Shield size={18} />
        </Link>
      </div>
    </header>
  );
}
