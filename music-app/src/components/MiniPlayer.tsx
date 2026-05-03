import { View, Text, TouchableOpacity, Image } from "react-native";
import { usePlayer } from "../context/PlayerContext";

export default function MiniPlayer() {
  const { currentTrack, isPlaying, play, stop } = usePlayer();

  if (!currentTrack) return null;

  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#1e1e1e",
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#333",
      }}
    >
      {currentTrack.image && (
        <Image
          source={{ uri: currentTrack.image }}
          style={{ width: 50, height: 50, borderRadius: 6 }}
        />
      )}

      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={{ color: "#fff" }} numberOfLines={1}>
          {currentTrack.name}
        </Text>
        <Text style={{ color: "#aaa" }} numberOfLines={1}>
          {currentTrack.artist}
        </Text>
      </View>

      <TouchableOpacity onPress={() => play(currentTrack)}>
        <Text style={{ color: "#1DB954", fontSize: 22, marginRight: 16 }}>
          {isPlaying ? "⏸" : "▶️"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={stop}>
        <Text style={{ color: "#fff", fontSize: 20 }}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}
