import { View, TextInput, FlatList, ActivityIndicator } from "react-native";
import { useState } from "react";
import useSpotify from "../hooks/useSpotify";
import TrackCard from "../components/TrackCard";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const { tracks, searchTracks, loading } = useSpotify();

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        placeholder="Search music..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => searchTracks(query)}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
        }}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={tracks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TrackCard track={item} />}
        />
      )}
    </View>
  );
}
