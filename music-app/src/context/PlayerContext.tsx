import { createContext, useContext, useState } from "react";
import { Audio } from "expo-av";

const PlayerContext = createContext<any>(null);

export function PlayerProvider({ children }: any) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function play(track: any) {
    if (!track.preview) {
      alert("No preview available");
      return;
    }

    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        await sound?.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound?.playAsync();
        setIsPlaying(true);
      }
      return;
    }

    if (sound) {
      await sound.unloadAsync();
    }

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: track.preview },
      { shouldPlay: true },
    );

    newSound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        setIsPlaying(false);
      }
    });

    setSound(newSound);
    setCurrentTrack(track);
    setIsPlaying(true);
  }

  async function stop() {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
    }

    setCurrentTrack(null);
    setIsPlaying(false);
  }

  return (
    <PlayerContext.Provider value={{ play, stop, currentTrack, isPlaying }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return context;
}
