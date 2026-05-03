import { useState } from "react";
import { searchTracksFromBackend } from "../services/api";

export default function useSpotify() {
  const [tracks, setTracks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function searchTracks(query: string) {
    if (!query.trim()) return;

    setLoading(true);

    try {
      const data = await searchTracksFromBackend(query);

      const formatted = data.map((track: any) => ({
        id: track.id,
        name: track.name,
        artist: track.artists?.[0]?.name ?? "Unknown artist",
        preview: track.preview_url,
        image: track.album?.images?.[0]?.url,
      }));

      setTracks(formatted);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return { tracks, searchTracks, loading };
}
