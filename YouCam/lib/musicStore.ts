import type { MusicTrack } from "./musicData";

export const CUSTOM_TRACKS_KEY = "youcam_custom_tracks";
export const REMOVED_TRACKS_KEY = "youcam_removed_track_ids";
export const MUSIC_EVENT = "youcam-music-changed";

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
  window.dispatchEvent(new Event(MUSIC_EVENT));
}

export function getCustomTracks() {
  return readJson<MusicTrack[]>(CUSTOM_TRACKS_KEY, []);
}

export function getRemovedTrackIds() {
  return readJson<string[]>(REMOVED_TRACKS_KEY, []);
}

export function getManagedTracks(defaultTracks: MusicTrack[]) {
  const removedIds = new Set(getRemovedTrackIds());
  return [...getCustomTracks(), ...defaultTracks.filter((track) => !removedIds.has(track.id))];
}

export function saveCustomTrack(track: MusicTrack) {
  const currentTracks = getCustomTracks().filter((item) => item.id !== track.id);
  writeJson(CUSTOM_TRACKS_KEY, [track, ...currentTracks]);
}

export function removeTrack(id: string, defaultTracks: MusicTrack[]) {
  writeJson(
    CUSTOM_TRACKS_KEY,
    getCustomTracks().filter((track) => track.id !== id)
  );

  if (defaultTracks.some((track) => track.id === id)) {
    writeJson(REMOVED_TRACKS_KEY, Array.from(new Set([...getRemovedTrackIds(), id])));
  }
}

export function restoreDefaultTracks() {
  writeJson(REMOVED_TRACKS_KEY, []);
}
