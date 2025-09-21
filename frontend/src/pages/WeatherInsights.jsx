import React, { useState, useEffect } from "react";
import API from "../utils/API";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [topDestinations, setTopDestinations] = useState([]);
  const [activeTab, setActiveTab] = useState("search");

  // Fetch top destinations from analytics
  useEffect(() => {
    const fetchTopDestinations = async () => {
      try {
        const res = await API.get("/analytics/top-destinations");
        setTopDestinations(res.data.slice(0, 3)); // top 3
      } catch (err) {
        console.error("Failed to fetch top destinations", err);
      }
    };
    fetchTopDestinations();
  }, []);

  const fetchWeather = async (cityName = city) => {
    try {
      const cur = await API.get(`/weather/current/${cityName}`);
      setCurrent(cur.data);

      const fore = await API.get(`/weather/forecast/${cityName}`);
      setForecast(fore.data);

      if (cur.data.coord) {
        const { lat, lon } = cur.data.coord;
        const al = await API.get(`/weather/alerts/${lat}/${lon}`);
        setAlerts(al.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getTravelStatus = (condition) => {
    if (["Clear", "Clouds"].includes(condition)) {
      return <span className="bg-green-100 text-green-700 px-2 py-1 rounded">✅ Good to Travel</span>;
    } else if (["Rain", "Drizzle", "Snow"].includes(condition)) {
      return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">⚠️ Caution</span>;
    } else {
      return <span className="bg-red-100 text-red-700 px-2 py-1 rounded">❌ Avoid</span>;
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">🌍 Weather Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 border-b">
        <button
          onClick={() => setActiveTab("search")}
          className={`pb-2 px-4 font-medium ${
            activeTab === "search" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
        >
          Search
        </button>
        <button
          onClick={() => setActiveTab("top")}
          className={`pb-2 px-4 font-medium ${
            activeTab === "top" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
        >
          Top Destinations
        </button>
      </div>

      {/* Search Tab */}
      {activeTab === "search" && (
        <>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => fetchWeather(city)}
              className="px-5 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Get Weather
            </button>
          </div>

          {current && (
            <div className="bg-white rounded-2xl shadow p-6 w-full max-w-sm">
              <h2 className="text-xl font-semibold text-gray-700 mb-3">
                {current.city}
              </h2>
              <div className="flex items-center gap-4">
                <img
                  alt="weather-icon"
                  src={`https://openweathermap.org/img/wn/${current.icon}@2x.png`}
                  className="w-16 h-16"
                />
                <div>
                  <p className="text-2xl font-bold">{current.temp}°C</p>
                  <p className="text-gray-600">{current.condition}</p>
                  <p className="text-sm text-gray-500">
                    💧 {current.humidity}% | 💨 {current.wind} m/s
                  </p>
                  <div className="mt-2">{getTravelStatus(current.condition)}</div>
                </div>
              </div>
            </div>
          )}

          {/* Forecast Chart */}
          {forecast.length > 0 && (
            <div className="bg-white rounded-2xl shadow p-6 w-full">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                5-Day Forecast
              </h3>
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={forecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#374151" />
                    <YAxis stroke="#374151" />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="avgTemp"
                      stroke="#2563eb"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Alerts */}
          {alerts.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 shadow">
              <h3 className="text-lg font-bold text-red-700 mb-3">
                ⚠️ Weather Alerts
              </h3>
              {alerts.map((alert, idx) => (
                <div key={idx} className="mb-4">
                  <p className="font-semibold text-red-600">{alert.event}</p>
                  <p className="text-sm text-gray-700">{alert.description}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Top Destinations Tab */}
      {activeTab === "top" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topDestinations.map((dest, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition cursor-pointer"
              onClick={() => fetchWeather(dest.name)}
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {dest.name}
              </h2>
              <p className="text-sm text-gray-500">
                Popularity: {dest.count} bookings
              </p>
              <p className="mt-2 text-blue-600">Click to view weather</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
