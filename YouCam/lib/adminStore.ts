import type { MediaItem } from "./data";

export const CUSTOM_MOVIES_KEY = "youcam_custom_movies";
export const REMOVED_MOVIES_KEY = "youcam_removed_movie_ids";
export const ADMIN_MOVIES_EVENT = "youcam-admin-movies-changed";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(ADMIN_MOVIES_EVENT));
}

export function getCustomMovies() {
  return readJson<MediaItem[]>(CUSTOM_MOVIES_KEY, []);
}

export function getRemovedMovieIds() {
  return readJson<string[]>(REMOVED_MOVIES_KEY, []);
}

export function getManagedMovies(baseMovies: MediaItem[]) {
  const removedIds = new Set(getRemovedMovieIds());
  const visibleBaseMovies = baseMovies.filter((movie) => !removedIds.has(movie.id));
  return [...getCustomMovies(), ...visibleBaseMovies];
}

export function saveCustomMovie(movie: MediaItem) {
  const currentMovies = getCustomMovies().filter((item) => item.id !== movie.id);
  writeJson(CUSTOM_MOVIES_KEY, [movie, ...currentMovies]);
}

export function removeMovie(id: string, baseMovies: MediaItem[]) {
  const customMovies = getCustomMovies().filter((movie) => movie.id !== id);
  writeJson(CUSTOM_MOVIES_KEY, customMovies);

  if (baseMovies.some((movie) => movie.id === id)) {
    const removedIds = Array.from(new Set([...getRemovedMovieIds(), id]));
    writeJson(REMOVED_MOVIES_KEY, removedIds);
  }
}

export function restoreBaseMovies() {
  writeJson(REMOVED_MOVIES_KEY, []);
}
