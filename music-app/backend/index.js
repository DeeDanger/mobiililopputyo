import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { searchTracksApi } from "./services/spotify.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.json([]);
    }

    const tracks = await searchTracksApi(query);
    res.json(tracks);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Spotify API error" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
