import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { usePlaylists } from "../context/PlayListContext";

export default function PlaylistsScreen() {
  const { playlists, createPlaylist, deletePlaylist, removeFromPlaylist } =
    usePlaylists();

  const [name, setName] = useState("");

  function handleCreatePlaylist() {
    if (!name.trim()) return;

    createPlaylist(name.trim());
    setName("");
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        placeholder="Playlist name"
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
        }}
      />

      <Button title="Create Playlist" onPress={handleCreatePlaylist} />

      <FlatList
        data={playlists}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={{ marginTop: 16 }}>No playlists yet</Text>
        }
        renderItem={({ item }) => (
          <View style={{ marginTop: 20 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {item.name}
            </Text>

            <Text>{item.tracks.length} tracks</Text>

            <TouchableOpacity
              onPress={() => deletePlaylist(item.id)}
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#ff4d4d",
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 6,
                marginTop: 6,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>Delete</Text>
            </TouchableOpacity>

            {item.tracks.map((track) => (
              <View key={track.id} style={{ marginLeft: 10, marginTop: 8 }}>
                <Text>
                  • {track.name} - {track.artist}
                </Text>

                <TouchableOpacity
                  onPress={() => removeFromPlaylist(item.id, track.id)}
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: "#444",
                    paddingVertical: 4,
                    paddingHorizontal: 8,
                    borderRadius: 6,
                    marginTop: 4,
                  }}
                >
                  <Text style={{ color: "#fff", fontSize: 12 }}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}
