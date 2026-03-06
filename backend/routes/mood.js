const express = require("express");
const axios = require("axios");
const Sentiment = require("sentiment");
require("dotenv").config();

const sentiment = new Sentiment();
const router = express.Router();

function detectMood(text) {
    const score = sentiment.analyze(text).score;

    if (score > 2) {
        return "Happy";
    }
    if (score < -2) {
        return "Terrible";
    }
    return "Relaxed";
}

router.post("/", async (req, res) => {
    try {
        const mood = detectMood(req.body.text);

        const YOUTUBE_API = process.env.API_KEY;

       const query = {
        Happy: "Aavan Jaavan ",
        Terrible: "Agar Tum Saath Ho",
        Relaxed: "Abhi na jao chod kar"
       };

        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query[mood]}&key=${YOUTUBE_API}&maxResults=5&type=video`;

        const response = await axios.get(url);

        res.json(response.data.items);
    } catch (error) {
        res.status(500).json({ error: "Error fetching YouTube videos" });
    }
});

module.exports = router;