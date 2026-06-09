import Link from "next/link";
import { Play } from "lucide-react";
import type { MediaItem } from "../lib/data";

type MovieCardProps = {
  item: MediaItem;
};

export function MovieCard({ item }: MovieCardProps) {
  return (
    <Link className="poster-card" href={`/watch/${item.id}`}>
      <div className="poster-art">
        <img src={item.image} alt={`${item.title} poster`} loading="lazy" />
        <span className="play-badge" aria-hidden="true">
          <Play size={16} fill="currentColor" />
        </span>
      </div>
      <div className="poster-info">
        <h3>{item.title}</h3>
        <p>
          {item.episode ?? item.year} - {item.vj}
        </p>
      </div>
    </Link>
  );
}
