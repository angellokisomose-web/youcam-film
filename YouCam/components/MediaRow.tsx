import Link from "next/link";
import type { MediaItem } from "../lib/data";
import { MovieCard } from "./MovieCard";

type MediaRowProps = {
  title: string;
  eyebrow: string;
  items: MediaItem[];
  href?: string;
};

export function MediaRow({ title, eyebrow, items, href }: MediaRowProps) {
  return (
    <section className="content-section">
      <div className="section-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {href ? (
          <Link className="text-link" href={href}>
            View all
          </Link>
        ) : null}
      </div>
      <div className="poster-grid">
        {items.map((item) => (
          <MovieCard item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
}
