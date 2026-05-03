import axios from "axios";

const API_URL = "http://192.168.1.200:3001"; // sun backend IP

export async function searchTracksFromBackend(query: string) {
  const response = await axios.get(
    `${API_URL}/search?q=${encodeURIComponent(query)}`,
  );

  return response.data;
}
