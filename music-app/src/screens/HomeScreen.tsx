import { View, Text, FlatList, Button } from "react-native";
import { useEffect, useState } from "react";
import { searchTracksFromBackend } from "../services/api";
import TrackCard from "../components/TrackCard";
import AddToPlaylistModal from "../components/AddToPlaylistModal";

export default function HomeScreen() {
  const [tracks, setTracks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedTrack, setSelectedTrack] = useState<any | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);

    try {
      const data = await searchTracksFromBackend("top hits");

      const formatted = data.map((t: any) => ({
        id: t.id,
        name: t.name,
        artist: t.artists?.[0]?.name ?? "Unknown",
        preview: t.preview_url,
        image: t.album?.images?.[0]?.url,
      }));

      setTracks(formatted);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function openAddToPlaylist(track: any) {
    setSelectedTrack(track);
    setModalVisible(true);
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}> POPULAR TRACKS</Text>

      {loading && <Text>Loading...</Text>}

      <FlatList
        data={tracks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TrackCard track={item} />}
      />

      <AddToPlaylistModal
        visible={modalVisible}
        track={selectedTrack}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}
