import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { FavoritesProvider } from "./src/context/FavoritesContext";
import { PlaylistProvider } from "./src/context/PlayListContext";
import { PlayerProvider } from "./src/context/PlayerContext";

export default function App() {
  return (
    <PlayerProvider>
      <PlaylistProvider>
        <FavoritesProvider>
          <NavigationContainer
            theme={{
              dark: true,
              colors: {
                background: "#76b781",
                card: "#1e1e1e",
                text: "#fff",
                border: "#222",
                primary: "#1DB954",
                notification: "",
              },
              fonts: {
                regular: {
                  fontFamily: "System",
                  fontWeight: "400",
                },
                medium: {
                  fontFamily: "System",
                  fontWeight: "500",
                },
                bold: {
                  fontFamily: "System",
                  fontWeight: "700",
                },
                heavy: {
                  fontFamily: "System",
                  fontWeight: "900",
                },
              },
            }}
          >
            <AppNavigator />
          </NavigationContainer>
        </FavoritesProvider>
      </PlaylistProvider>
    </PlayerProvider>
  );
}
