const express = require("express");
const axios = require("axios");
const router = express.Router();

const WEATHER_API = "e08b0456c01c480fa1d15416252004"; // OpenWeather API key

// Current weather
router.get("/current/:city", async (req, res) => {
  try {
    const { city } = req.params;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API}&units=metric`;
    const { data } = await axios.get(url);

    res.json({
      city: data.name,
      temp: data.main.temp,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch current weather" });
  }
});

// 5-day forecast
router.get("/forecast/:city", async (req, res) => {
  try {
    const { city } = req.params;
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${WEATHER_API}&units=metric`;
    const { data } = await axios.get(url);

    // group by day
    const forecast = {};
    data.list.forEach(item => {
      const date = item.dt_txt.split(" ")[0];
      if (!forecast[date]) forecast[date] = [];
      forecast[date].push(item);
    });

    const daily = Object.entries(forecast).map(([date, arr]) => {
      const avgTemp = (arr.reduce((s, v) => s + v.main.temp, 0) / arr.length).toFixed(1);
      return {
        date,
        avgTemp,
        condition: arr[0].weather[0].main,
        icon: arr[0].weather[0].icon,
      };
    });

    res.json(daily.slice(0, 5)); // next 5 days
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch forecast" });
  }
});

// Advisories (if supported by API)
router.get("/alerts/:lat/:lon", async (req, res) => {
  try {
    const { lat, lon } = req.params;
    const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${WEATHER_API}&units=metric`;
    const { data } = await axios.get(url);
    res.json(data.alerts || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});

module.exports = router;
