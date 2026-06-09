"use client";

import Link from "next/link";
import { Download, Play } from "lucide-react";
import { useState } from "react";
import type { MediaItem } from "../lib/data";

type HeroSliderProps = {
  items: MediaItem[];
};

export function HeroSlider({ items }: HeroSliderProps) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <section className="hero" aria-label="Featured movies">
      <div className="hero-stage">
        {items.map((slide, index) => (
          <article
            className={`hero-slide ${index === active ? "active" : ""}`}
            key={slide.id}
            style={{ backgroundImage: `url(${slide.backdrop})` }}
          >
            <div className="hero-copy">
              <div className="meta">
                <span className="pill">{slide.year}</span>
                <span className="pill">{slide.type}</span>
                <span className="pill">{slide.vj}</span>
              </div>
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
              <div className="hero-actions">
                <Link className="download-btn" href={`/watch/${slide.id}`}>
                  <Play size={18} />
                  Watch Now
                </Link>
                <Link className="ghost-btn" href={`/watch/${slide.id}`}>
                  <Download size={18} />
                  Download
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="hero-controls" aria-label={`${item.title} featured controls`}>
        {items.map((slide, index) => (
          <button
            className={`dot ${index === active ? "active" : ""}`}
            key={slide.id}
            onClick={() => setActive(index)}
            type="button"
            aria-label={`Show ${slide.title}`}
          />
        ))}
      </div>
    </section>
  );
}
