import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FavoritesContext = createContext<any>(null);

const STORAGE_KEY = "favorites";

export function FavoritesProvider({ children }: any) {
  const [favorites, setFavorites] = useState<any[]>([]);

  // suosikkien lataaminen kun sovellus käynnistyy
  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setFavorites(JSON.parse(data));
      }
    } catch (error) {
      console.log("Error loading favorites", error);
    }
  }

  async function saveFavorites(data: any[]) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.log("Error saving favorites", error);
    }
  }

  function addFavorite(track: any) {
    if (favorites.find((item) => item.id === track.id)) return; // esto saman kappaleen uudelleen lisäämiselle

    const updated = [...favorites, track];
    setFavorites(updated);
    saveFavorites(updated);
  }

  function removeFavorite(id: string) {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    saveFavorites(updated);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
}
