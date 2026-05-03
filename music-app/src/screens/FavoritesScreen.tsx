import { View, Text, FlatList, Button } from "react-native";
import { useFavorites } from "../context/FavoritesContext";
import TrackCard from "../components/TrackCard";

export default function FavoritesScreen() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20 }}>❤️ Favorites</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No favorites yet</Text>}
        renderItem={({ item }) => <TrackCard track={item} />}
      />
    </View>
  );
}
