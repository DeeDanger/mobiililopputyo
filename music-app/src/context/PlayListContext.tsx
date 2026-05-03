import { createContext, useContext, useState } from "react";

type Track = {
  id: string;
  name: string;
  artist: string;
  preview?: string | null;
  image?: string;
};

type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};

type PlaylistContextType = {
  playlists: Playlist[];
  createPlaylist: (name: string) => void;
  deletePlaylist: (playlistId: string) => void;
  addToPlaylist: (playlistId: string, track: Track) => void;
  removeFromPlaylist: (playlistId: string, trackId: string) => void;
};

const PlaylistContext = createContext<PlaylistContextType | null>(null);

export function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  function createPlaylist(name: string) {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      tracks: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
  }

  function deletePlaylist(playlistId: string) {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== playlistId),
    );
  }

  function addToPlaylist(playlistId: string, track: Track) {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        const alreadyExists = playlist.tracks.some((t) => t.id === track.id);
        if (alreadyExists) return playlist;

        return {
          ...playlist,
          tracks: [...playlist.tracks, track],
        };
      }),
    );
  }

  function removeFromPlaylist(playlistId: string, trackId: string) {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        return {
          ...playlist,
          tracks: playlist.tracks.filter((track) => track.id !== trackId),
        };
      }),
    );
  }

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        createPlaylist,
        deletePlaylist,
        addToPlaylist,
        removeFromPlaylist,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylists() {
  const context = useContext(PlaylistContext);

  if (!context) {
    throw new Error("usePlaylists must be used inside PlaylistProvider");
  }

  return context;
}
