import { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useFavorites } from "../context/FavoritesContext";
import { usePlaylists } from "../context/PlayListContext";
import { usePlayer } from "../context/PlayerContext";
import AddToPlaylistModal from "./AddToPlaylistModal";

export default function TrackCard({ track }: any) {
  const { play, currentTrack, isPlaying } = usePlayer();
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const { playlists } = usePlaylists();

  const [modalVisible, setModalVisible] = useState(false);

  const isCurrent = currentTrack?.id === track.id;
  const isFavorite = favorites.some((f: any) => f.id === track.id);

  function openPlaylistModal() {
    if (playlists.length === 0) {
      alert("Create a playlist first");
      return;
    }

    setModalVisible(true);
  }

  return (
    <>
      <View
        style={{
          backgroundColor: "#1e1e1e",
          padding: 12,
          borderRadius: 12,
          marginBottom: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {track.image && (
          <Image
            source={{ uri: track.image }}
            style={{ width: 55, height: 55, borderRadius: 8 }}
          />
        )}
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={{ color: "#fff", fontWeight: "bold" }} numberOfLines={1}>
            {track.name}
          </Text>

          <Text style={{ color: "#aaa" }} numberOfLines={1}>
            {track.artist}
          </Text>

          <View style={{ flexDirection: "row", marginTop: 8, gap: 8 }}>
            <TouchableOpacity
              onPress={() =>
                isFavorite ? removeFavorite(track.id) : addFavorite(track)
              }
            >
              <Text style={{ color: "#1DB954" }}>
                {isFavorite ? "💔 Remove" : "❤️ Favorite"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={openPlaylistModal}>
              <Text style={{ color: "#1DB954" }}>➕Add To Playlist</Text>
            </TouchableOpacity>
          </View>
        </View>

        {track.preview ? (
          <TouchableOpacity onPress={() => play(track)}>
            <Text style={{ color: "#1DB954", fontSize: 24 }}>
              {isCurrent && isPlaying ? "⏸" : "▶️"}
            </Text>
          </TouchableOpacity>
        ) : (
          <Text style={{ color: "#777" }}>No preview</Text>
        )}
      </View>

      <AddToPlaylistModal
        visible={modalVisible}
        track={track}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}

// Preview ei näytä toimivan minkään kappaleen kohdalla, jonka vuoksi No Preview näkyy kaikkialla.
