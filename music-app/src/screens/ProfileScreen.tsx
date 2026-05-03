import { View, Text, Button, FlatList } from "react-native";
import TrackCard from "../components/TrackCard";
import { useFavorites } from "../context/FavoritesContext";

export default function ProfileScreen() {
  const { favorites } = useFavorites();

  return (
    <View style={{ padding: 16, flex: 1 }}>
      <Text style={{ fontSize: 20, marginBottom: 8, fontWeight: "bold" }}>
        👤 MY PROFILE
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 16 }}>
        Total favorites: {favorites.length}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>My Favorites</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No favorites yet</Text>}
        renderItem={({ item }) => <TrackCard track={item} />}
      />
    </View>
  );
}
