const axios = require('axios');

// Mock weather data (replace with actual weather API)
const getMockWeatherData = () => {
  return {
    location: 'Farm Valley',
    current: {
      temperature: 24,
      humidity: 78,
      windSpeed: 12,
      condition: 'Partly Cloudy',
      pressure: 1013
    },
    forecast: [
      { day: 'Today', high: 26, low: 18, condition: 'Partly Cloudy', humidity: 78 },
      { day: 'Tomorrow', high: 28, low: 20, condition: 'Sunny', humidity: 65 },
      { day: 'Day 3', high: 25, low: 17, condition: 'Light Rain', humidity: 85 },
      { day: 'Day 4', high: 23, low: 16, condition: 'Overcast', humidity: 80 },
      { day: 'Day 5', high: 27, low: 19, condition: 'Sunny', humidity: 60 }
    ],
    diseaseRisk: {
      level: 'Moderate',
      factors: ['High humidity levels', 'Temperature fluctuations', 'Upcoming rain'],
      recommendations: [
        'Monitor plants closely for fungal diseases',
        'Ensure good air circulation',
        'Avoid overhead watering',
        'Apply preventive fungicide if necessary'
      ]
    }
  };
};

// @desc    Get current weather
// @route   GET /api/weather/current
// @access  Private
const getCurrentWeather = async (req, res) => {
  try {
    const { lat, lon, location } = req.query;

    // In production, use actual weather API
    if (process.env.WEATHER_API_KEY) {
      // Example with OpenWeatherMap API
      // const response = await axios.get(`${process.env.WEATHER_API_URL}/weather`, {
      //   params: {
      //     lat: lat,
      //     lon: lon,
      //     appid: process.env.WEATHER_API_KEY,
      //     units: 'metric'
      //   }
      // });
      // const weatherData = response.data;
    }

    // For demo, return mock data
    const weatherData = getMockWeatherData();

    res.json({
      success: true,
      data: weatherData
    });

  } catch (error) {
    console.error('Get weather error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching weather data'
    });
  }
};

// @desc    Get disease risk assessment
// @route   GET /api/weather/risk
// @access  Private
const getDiseaseRisk = async (req, res) => {
  try {
    const { plantType, location } = req.query;

    const weatherData = getMockWeatherData();

    // Calculate disease risk based on weather conditions
    let riskLevel = 'Low';
    let riskFactors = [];
    let recommendations = [];

    if (weatherData.current.humidity > 80) {
      riskLevel = 'High';
      riskFactors.push('Very high humidity');
      recommendations.push('Improve air circulation around plants');
    } else if (weatherData.current.humidity > 65) {
      riskLevel = 'Moderate';
      riskFactors.push('Elevated humidity levels');
    }

    if (weatherData.current.temperature > 25 && weatherData.current.humidity > 70) {
      riskLevel = 'High';
      riskFactors.push('High temperature and humidity combination');
      recommendations.push('Monitor for fungal diseases');
    }

    // Check forecast for rain
    const rainInForecast = weatherData.forecast.some(day => 
      day.condition.toLowerCase().includes('rain')
    );

    if (rainInForecast) {
      riskFactors.push('Rain expected in forecast');
      recommendations.push('Ensure good drainage');
    }

    res.json({
      success: true,
      data: {
        plantType: plantType || 'general',
        location: location || 'Current location',
        riskLevel,
        riskFactors,
        recommendations,
        weatherConditions: weatherData.current,
        lastUpdated: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Get disease risk error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error calculating disease risk'
    });
  }
};

module.exports = {
  getCurrentWeather,
  getDiseaseRisk
};
