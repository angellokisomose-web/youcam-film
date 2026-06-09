"use client";

import { useEffect, useState } from "react";
import type { MediaItem } from "../lib/data";
import { ADMIN_MOVIES_EVENT, getManagedMovies } from "../lib/adminStore";
import { MediaRow } from "./MediaRow";

type ManagedMediaRowProps = {
  title: string;
  eyebrow: string;
  items: MediaItem[];
  href?: string;
};

export function ManagedMediaRow({ title, eyebrow, items, href }: ManagedMediaRowProps) {
  const [managedItems, setManagedItems] = useState(items);

  useEffect(() => {
    function syncMovies() {
      setManagedItems(getManagedMovies(items));
    }

    syncMovies();
    window.addEventListener(ADMIN_MOVIES_EVENT, syncMovies);
    window.addEventListener("storage", syncMovies);

    return () => {
      window.removeEventListener(ADMIN_MOVIES_EVENT, syncMovies);
      window.removeEventListener("storage", syncMovies);
    };
  }, [items]);

  return <MediaRow eyebrow={eyebrow} title={title} items={managedItems} href={href} />;
}
