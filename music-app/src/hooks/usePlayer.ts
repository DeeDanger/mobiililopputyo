//TÄMÄ EI OLE TOIMIVA, KOSKA PREVIEW EI TOIMI MINKÄÄN KAPPALEEN KANSSA, JOTEN PLAY-NÄPPÄIN EI NÄY MISSÄÄN.

import { useState } from "react";
import { playPreview, pausePreview, resumePreview } from "../services/player";

export default function usePlayer() {
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function toggle(track: any) {
    if (!track.preview) return;

    if (currentTrackId === track.id) {
      if (isPlaying) {
        await pausePreview();
        setIsPlaying(false);
      } else {
        await resumePreview();
        setIsPlaying(true);
      }
    } else {
      await playPreview(track.preview);
      setCurrentTrackId(track.id);
      setIsPlaying(true);
    }
  }

  return { toggle, currentTrackId, isPlaying };
}
