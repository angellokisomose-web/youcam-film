export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  year: string;
  cover: string;
  audioUrl: string;
  description: string;
};

export const defaultTracks: MusicTrack[] = [
  {
    id: "city-lights",
    title: "City Lights",
    artist: "Angello Waves",
    genre: "Afro Pop",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=700&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    description: "Bright Afro pop energy for late nights and weekend drives."
  },
  {
    id: "midnight-dance",
    title: "Midnight Dance",
    artist: "DJ Kampala",
    genre: "Dance",
    year: "2025",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    description: "A dance-floor track with warm bass and festival synths."
  },
  {
    id: "soft-rain",
    title: "Soft Rain",
    artist: "Luna Keys",
    genre: "R&B",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    description: "Slow, smooth vocals for quiet listening."
  },
  {
    id: "road-to-home",
    title: "Road To Home",
    artist: "Kato Soul",
    genre: "Acoustic",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    description: "A warm guitar-led song about family, distance, and return."
  }
];

export const musicGenres = ["All", "Afro Pop", "Dance", "R&B", "Acoustic", "Gospel", "Hip Hop", "Amapiano"];
