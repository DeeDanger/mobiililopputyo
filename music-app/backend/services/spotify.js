import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

if (!CLIENT_ID || !CLIENT_SECRET) {
  throw new Error("Missing Spotify env variables");
}

let accessToken = "";
let expiresAt = 0;

async function getAccessToken() {
  const response = await axios.post(
    "https://accounts.spotify.com/api/token",
    "grant_type=client_credentials",
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization:
          "Basic " +
          Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64"),
      },
    },
  );

  accessToken = response.data.access_token;
  expiresAt = Date.now() + response.data.expires_in * 1000;
}

function tokenValid() {
  return accessToken && Date.now() < expiresAt;
}

export async function searchTracksApi(query) {
  if (!query) return [];

  if (!tokenValid()) {
    await getAccessToken();
  }

  const response = await axios.get(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  return response.data.tracks.items;
}
