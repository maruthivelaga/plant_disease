const axios = require('axios');

// Enhanced mock weather data with more variety
const getMockWeatherData = () => {
  const locations = ['Farm Valley', 'Green Acres', 'Sunset Ranch', 'Valley View Farm'];
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Overcast'];
  
  return {
    location: locations[Math.floor(Math.random() * locations.length)],
    current: {
      temperature: Math.round(18 + Math.random() * 15), // 18-33°C
      humidity: Math.round(45 + Math.random() * 40), // 45-85%
      windSpeed: Math.round(5 + Math.random() * 20), // 5-25 km/h
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      pressure: Math.round(1000 + Math.random() * 30), // 1000-1030 hPa
      uvIndex: Math.round(1 + Math.random() * 10), // 1-11
      visibility: Math.round(8 + Math.random() * 7), // 8-15 km
      dewPoint: Math.round(10 + Math.random() * 15) // 10-25°C
    },
    forecast: Array.from({ length: 7 }, (_, i) => ({
      day: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `Day ${i + 1}`,
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString(),
      high: Math.round(20 + Math.random() * 12),
      low: Math.round(12 + Math.random() * 8),
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: Math.round(50 + Math.random() * 35),
      windSpeed: Math.round(5 + Math.random() * 15),
      precipChance: Math.round(Math.random() * 100)
    })),
    hourlyForecast: Array.from({ length: 24 }, (_, i) => ({
      time: `${String((new Date().getHours() + i) % 24).padStart(2, '0')}:00`,
      temperature: Math.round(18 + Math.random() * 10),
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: Math.round(50 + Math.random() * 30),
      precipChance: Math.round(Math.random() * 60)
    })),
    diseaseRisk: {
      level: Math.random() > 0.6 ? 'High' : Math.random() > 0.3 ? 'Moderate' : 'Low',
      factors: [
        'Humidity levels',
        'Temperature fluctuations', 
        'Wind patterns',
        'Precipitation forecast'
      ].slice(0, Math.floor(2 + Math.random() * 3)),
      recommendations: [
        'Monitor plants for early disease symptoms',
        'Ensure proper air circulation',
        'Adjust watering schedule based on humidity',
        'Consider preventive treatments',
        'Check soil drainage after rain'
      ].slice(0, Math.floor(2 + Math.random() * 4))
    },
    airQuality: {
      index: Math.round(25 + Math.random() * 75), // 25-100
      level: Math.random() > 0.7 ? 'Good' : Math.random() > 0.4 ? 'Moderate' : 'Poor',
      pollutants: ['PM2.5', 'PM10', 'O3', 'NO2']
    }
  };
};

// @desc    Get current weather
// @route   GET /api/weather/current
// @access  Public
const getCurrentWeather = async (req, res) => {
  try {
    const { lat, lon, location } = req.query;

    // Generate dynamic mock data
    const weatherData = getMockWeatherData();

    res.json({
      success: true,
      data: weatherData,
      timestamp: new Date().toISOString()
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
// @access  Public
const getDiseaseRisk = async (req, res) => {
  try {
    const { plantType, location } = req.query;

    const weatherData = getMockWeatherData();

    // Enhanced disease risk calculation
    let riskLevel = 'Low';
    let riskScore = 0;
    let riskFactors = [];
    let recommendations = [];

    // Humidity factor
    if (weatherData.current.humidity > 85) {
      riskScore += 30;
      riskFactors.push('Very high humidity (>85%)');
      recommendations.push('Improve ventilation and air circulation');
    } else if (weatherData.current.humidity > 70) {
      riskScore += 20;
      riskFactors.push('High humidity levels');
      recommendations.push('Monitor for fungal diseases');
    }

    // Temperature factor
    if (weatherData.current.temperature > 30) {
      riskScore += 15;
      riskFactors.push('High temperature stress');
      recommendations.push('Ensure adequate watering');
    } else if (weatherData.current.temperature < 15) {
      riskScore += 10;
      riskFactors.push('Cool temperatures may slow plant growth');
    }

    // Wind factor
    if (weatherData.current.windSpeed > 20) {
      riskScore += 10;
      riskFactors.push('High wind speeds');
      recommendations.push('Protect plants from wind damage');
    }

    // Forecast factor
    const rainDays = weatherData.forecast.filter(day => 
      day.condition.toLowerCase().includes('rain') || day.precipChance > 70
    ).length;

    if (rainDays >= 3) {
      riskScore += 25;
      riskFactors.push('Extended rainy period forecast');
      recommendations.push('Ensure proper drainage and reduce watering');
    } else if (rainDays >= 1) {
      riskScore += 10;
      riskFactors.push('Rain expected in forecast');
    }

    // Determine risk level
    if (riskScore >= 50) riskLevel = 'High';
    else if (riskScore >= 25) riskLevel = 'Moderate';
    else riskLevel = 'Low';

    // Plant-specific recommendations
    const plantSpecificRecommendations = {
      tomato: ['Watch for blight and wilt diseases', 'Ensure good soil drainage'],
      potato: ['Monitor for late blight', 'Avoid overhead watering'],
      cucumber: ['Check for powdery mildew', 'Maintain air circulation'],
      corn: ['Watch for rust diseases', 'Monitor soil moisture levels']
    };

    if (plantType && plantSpecificRecommendations[plantType]) {
      recommendations.push(...plantSpecificRecommendations[plantType]);
    }

    res.json({
      success: true,
      data: {
        plantType: plantType || 'general',
        location: location || weatherData.location,
        riskLevel,
        riskScore,
        riskFactors,
        recommendations: [...new Set(recommendations)], // Remove duplicates
        weatherConditions: weatherData.current,
        forecast: weatherData.forecast.slice(0, 3), // Next 3 days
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
