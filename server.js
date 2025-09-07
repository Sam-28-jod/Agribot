import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend in production
const buildPath = path.join(process.cwd(), "dist");
app.use(express.static(buildPath));

// Weather endpoint
app.get("/api/weather", async (req, res) => {
  const { lat = "20.5937", lon = "78.9629" } = req.query; // default to India
  try {
    const url = `http://api.weatherapi.com/v1/forecast.json?key=${process.env.WEATHER_API_KEY}&q=${lat},${lon}&days=3`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Weather fetch failed", details: err.message });
  }
});

// Crop health (AgroMonitoring NDVI history) - uses demo dates if not provided
app.get("/api/crop", async (req, res) => {
  const { lat = "20.5937", lon = "78.9629", start, end } = req.query;
  try {
    const s = start || Math.floor((Date.now()/1000) - 30*24*3600); // 30 days ago
    const e = end || Math.floor(Date.now()/1000);
    const url = `https://api.agromonitoring.com/agro/1.0/ndvi/history?lat=${lat}&lon=${lon}&start=${s}&end=${e}&appid=${process.env.AGRO_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Crop health fetch failed", details: err.message });
  }
});

// AI Assistant (Hugging Face inference)
// app.post("/api/assistant", async (req, res) => {
//   const { query } = req.body;
//   if (!query) return res.status(400).json({ error: "Missing query" });
//   try {
//     const response = await fetch("https://api-inference.huggingface.co/models/google/flan-t5-base", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.HF_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ inputs: query, parameters: { max_new_tokens: 200 } }),
//     });
//     const result = await response.json();
//     // Hugging Face returns array or object depending on model; normalize
//     if (Array.isArray(result) && result.length > 0 && result[0].generated_text) {
//       res.json({ reply: result[0].generated_text, raw: result });
//     } else if (result.generated_text) {
//       res.json({ reply: result.generated_text, raw: result });
//     } else if (result.error) {
//       res.status(500).json({ error: result.error, raw: result });
//     } else {
//       res.json({ reply: JSON.stringify(result), raw: result });
//     }
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "AI assistant failed", details: err.message });
//   }
// });

// Location (Nominatim)
app.get("/api/location", async (req, res) => {
  const { place } = req.query;
  if (!place) return res.status(400).json({ error: "Missing place" });
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Location fetch failed", details: err.message });
  }
});

// Fallback to index.html for SPA routes
app.get("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

app.listen(PORT, () => console.log(`✅ Express server running at http://localhost:${PORT}`));
