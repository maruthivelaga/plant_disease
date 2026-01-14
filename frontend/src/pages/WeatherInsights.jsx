import React, { useState, useEffect } from "react";
import axios from "axios";
import TreeBackground from '../components/animations/TreeBackground';

export default function WeatherInsights() {
  const [weatherData, setWeatherData] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPlantType, setSelectedPlantType] = useState('tomato');
  const [activeTab, setActiveTab] = useState('current');

  // Fetch weather data
  const fetchWeatherData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const [weatherRes, riskRes] = await Promise.all([
        axios.get('/api/weather/current'),
        axios.get(`/api/weather/risk?plantType=${selectedPlantType}`)
      ]);

      setWeatherData(weatherRes.data.data);
      setRiskData(riskRes.data.data);
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError('Failed to fetch weather data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
    const interval = setInterval(fetchWeatherData, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, [selectedPlantType]);

  const getWeatherIcon = (condition) => {
    const icons = {
      'sunny': '☀️',
      'partly cloudy': '⛅',
      'cloudy': '☁️',
      'overcast': '☁️',
      'light rain': '🌦️',
      'rain': '🌧️',
      'heavy rain': '⛈️',
      'snow': '❄️',
      'fog': '🌫️'
    };
    return icons[condition?.toLowerCase()] || '🌤️';
  };

  const getRiskColor = (level) => {
    const colors = {
      'low': 'from-green-400 to-green-600',
      'moderate': 'from-yellow-400 to-orange-500',
      'high': 'from-red-400 to-red-600'
    };
    return colors[level?.toLowerCase()] || 'from-gray-400 to-gray-600';
  };

  const getRiskTextColor = (level) => {
    const colors = {
      'low': 'text-green-700',
      'moderate': 'text-orange-700',
      'high': 'text-red-700'
    };
    return colors[level?.toLowerCase()] || 'text-gray-700';
  };

  if (isLoading) {
    return (
      <div className="page-container relative">
        <TreeBackground />
        <div className="content-container relative z-10 flex justify-center items-center min-h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container relative">
        <TreeBackground />
        <div className="content-container relative z-10">
          <div className="text-center text-red-600">
            <p className="text-xl font-semibold">⚠️ {error}</p>
            <button 
              onClick={fetchWeatherData}
              className="mt-4 btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container relative min-h-screen">
      <TreeBackground />
      
      <div className="content-container relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-slideInDown">
          <h1 className="section-title">🌤️ Weather Insights</h1>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Monitor weather conditions and disease risk for optimal plant care
          </p>
        </div>

        {/* Plant Type Selector */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-xl font-semibold text-emerald-600 mb-4">Select Plant Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {['tomato', 'potato', 'corn', 'cucumber', 'pepper', 'apple'].map((plant) => (
              <button
                key={plant}
                onClick={() => setSelectedPlantType(plant)}
                className={`p-3 rounded-xl font-medium transition-all ${
                  selectedPlantType === plant
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                {plant.charAt(0).toUpperCase() + plant.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-lg">
            {['current', 'forecast', 'hourly'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Weather Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Weather Display */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'current' && weatherData && (
              <div className="card animate-slideInLeft">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-emerald-600 mb-2">
                    📍 {weatherData.location}
                  </h2>
                  <p className="text-gray-600">Current Conditions</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Main Weather */}
                  <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 text-white text-center">
                    <div className="text-6xl mb-4">
                      {getWeatherIcon(weatherData.current.condition)}
                    </div>
                    <div className="text-5xl font-bold mb-2">
                      {weatherData.current.temperature}°C
                    </div>
                    <div className="text-xl opacity-90">
                      {weatherData.current.condition}
                    </div>
                  </div>

                  {/* Weather Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 rounded-xl p-4 text-center">
                      <div className="text-2xl mb-2">💧</div>
                      <div className="text-sm text-gray-600">Humidity</div>
                      <div className="text-xl font-bold text-emerald-600">
                        {weatherData.current.humidity}%
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-xl p-4 text-center">
                      <div className="text-2xl mb-2">💨</div>
                      <div className="text-sm text-gray-600">Wind Speed</div>
                      <div className="text-xl font-bold text-blue-600">
                        {weatherData.current.windSpeed} km/h
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 rounded-xl p-4 text-center">
                      <div className="text-2xl mb-2">🌡️</div>
                      <div className="text-sm text-gray-600">Pressure</div>
                      <div className="text-xl font-bold text-purple-600">
                        {weatherData.current.pressure} hPa
                      </div>
                    </div>
                    
                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                      <div className="text-2xl mb-2">☀️</div>
                      <div className="text-sm text-gray-600">UV Index</div>
                      <div className="text-xl font-bold text-orange-600">
                        {weatherData.current.uvIndex}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'forecast' && weatherData?.forecast && (
              <div className="card animate-slideInLeft">
                <h3 className="text-xl font-semibold text-emerald-600 mb-6">7-Day Forecast</h3>
                <div className="space-y-4">
                  {weatherData.forecast.map((day, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-3xl">
                          {getWeatherIcon(day.condition)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{day.day}</div>
                          <div className="text-sm text-gray-600">{day.date}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-sm text-gray-600">High/Low</div>
                          <div className="font-bold">
                            <span className="text-red-500">{day.high}°</span>
                            <span className="text-gray-400 mx-1">/</span>
                            <span className="text-blue-500">{day.low}°</span>
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Rain</div>
                          <div className="font-bold text-blue-600">{day.precipChance}%</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'hourly' && weatherData?.hourlyForecast && (
              <div className="card animate-slideInLeft">
                <h3 className="text-xl font-semibold text-emerald-600 mb-6">24-Hour Forecast</h3>
                <div className="overflow-x-auto">
                  <div className="flex space-x-4 pb-4" style={{width: 'max-content'}}>
                    {weatherData.hourlyForecast.map((hour, index) => (
                      <div 
                        key={index}
                        className="flex-shrink-0 bg-gradient-to-b from-emerald-50 to-blue-50 rounded-xl p-4 text-center min-w-24"
                      >
                        <div className="text-sm text-gray-600 mb-2">{hour.time}</div>
                        <div className="text-2xl mb-2">{getWeatherIcon(hour.condition)}</div>
                        <div className="font-bold text-gray-800">{hour.temperature}°</div>
                        <div className="text-xs text-blue-600 mt-1">{hour.precipChance}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Disease Risk Panel */}
          <div className="space-y-6">
            {riskData && (
              <div className="card animate-slideInRight">
                <h3 className="text-xl font-semibold text-emerald-600 mb-6">
                  🦠 Disease Risk Assessment
                </h3>
                
                {/* Risk Level */}
                <div className={`bg-gradient-to-r ${getRiskColor(riskData.riskLevel)} rounded-xl p-6 text-white text-center mb-6`}>
                  <div className="text-3xl font-bold mb-2">
                    {riskData.riskLevel?.toUpperCase()} RISK
                  </div>
                  <div className="text-sm opacity-90">
                    for {riskData.plantType}
                  </div>
                </div>

                {/* Risk Factors */}
                {riskData.riskFactors && riskData.riskFactors.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">⚠️ Risk Factors</h4>
                    <div className="space-y-2">
                      {riskData.riskFactors.map((factor, index) => (
                        <div 
                          key={index}
                          className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg"
                        >
                          <span className="text-yellow-800">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {riskData.recommendations && riskData.recommendations.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">💡 Recommendations</h4>
                    <div className="space-y-2">
                      {riskData.recommendations.map((rec, index) => (
                        <div 
                          key={index}
                          className="bg-emerald-50 border-l-4 border-emerald-400 p-3 rounded-r-lg"
                        >
                          <span className="text-emerald-800">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Air Quality */}
            {weatherData?.airQuality && (
              <div className="card animate-slideInRight">
                <h3 className="text-xl font-semibold text-emerald-600 mb-4">
                  🌬️ Air Quality
                </h3>
                
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-gray-800">
                    {weatherData.airQuality.index}
                  </div>
                  <div className={`text-lg font-semibold ${
                    weatherData.airQuality.level === 'Good' ? 'text-green-600' :
                    weatherData.airQuality.level === 'Moderate' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {weatherData.airQuality.level}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {weatherData.airQuality.pollutants.map((pollutant, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-2 text-center text-sm">
                      {pollutant}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Refresh Button */}
            <button
              onClick={fetchWeatherData}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
            >
              🔄 Refresh Data
            </button>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
}
