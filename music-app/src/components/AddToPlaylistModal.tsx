import {
  Modal,
  View,
  Text,
  Button,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { usePlaylists } from "../context/PlayListContext";

type Props = {
  visible: boolean;
  track: any | null;
  onClose: () => void;
};

export default function AddToPlaylistModal({ visible, track, onClose }: Props) {
  const { playlists, addToPlaylist } = usePlaylists();

  function handleAdd(playlistId: string) {
    if (!track) return;

    addToPlaylist(playlistId, track);
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.6)",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <View
          style={{
            backgroundColor: "#1e1e1e",
            padding: 20,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 20, marginBottom: 16 }}>
            Add to playlist
          </Text>

          {playlists.length === 0 ? (
            <Text style={{ color: "#fff", marginBottom: 16 }}>
              No playlists yet. Create one first.
            </Text>
          ) : (
            <FlatList
              data={playlists}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleAdd(item.id)}
                  style={{
                    padding: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: "#333",
                  }}
                >
                  <Text style={{ color: "#fff", fontSize: 16 }}>
                    {item.name}
                  </Text>
                  <Text style={{ color: "#aaa" }}>
                    {item.tracks.length} tracks
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}

          <Button title="Cancel" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
