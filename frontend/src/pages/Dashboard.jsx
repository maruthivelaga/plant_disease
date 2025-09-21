import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardCard from '../components/dashboard/DashboardCard';
import { getHistory } from '../services/disease';
import { getCurrentWeather } from '../services/weather';
import TreeBackground from '../components/animations/TreeBackground';
import { formatDate } from '../utils/helpers';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalScans: 0,
    recentScans: 0,
    weatherRisk: 'Loading...'
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Load recent disease scans
      const historyResponse = await getHistory({ limit: 10 });
      const recentScansThisWeek = historyResponse.detections.filter(scan => {
        const scanDate = new Date(scan.createdAt);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return scanDate > weekAgo;
      });

      // Load weather data
      try {
        const weatherResponse = await getCurrentWeather();
        setStats({
          totalScans: historyResponse.totalRecords || 0,
          recentScans: recentScansThisWeek.length,
          weatherRisk: weatherResponse.diseaseRisk?.level || 'Moderate'
        });
      } catch (weatherError) {
        setStats(prev => ({
          ...prev,
          totalScans: historyResponse.totalRecords || 0,
          recentScans: recentScansThisWeek.length
        }));
      }

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good morning';
    if (hour < 17) return '☀️ Good afternoon';
    return '🌙 Good evening';
  };

  const dashboardCards = [
    {
      title: 'Disease Recognition',
      description: 'Upload plant images for AI-powered disease detection and get instant analysis with treatment recommendations.',
      icon: '🔍',
      route: '/disease-recognition',
      color: 'emerald',
      stats: `${stats.totalScans} total scans`
    },
    {
      title: 'Scan History',
      description: 'View your previous plant disease detections, track treatment progress, and analyze patterns over time.',
      icon: '📊',
      route: '/history',
      color: 'blue',
      stats: `${stats.recentScans} this week`
    },
    {
      title: 'Weather Insights',
      description: 'Get weather-based disease risk assessments and forecasts to prevent crop problems before they start.',
      icon: '🌤️',
      route: '/weather',
      color: 'amber',
      stats: `${stats.weatherRisk} risk`
    },
    {
      title: 'AI Farm Assistant',
      description: 'Chat with our intelligent farming assistant for expert advice on crop care, disease prevention, and best practices.',
      icon: '🤖',
      route: '/chatbot',
      color: 'purple',
      stats: 'Always available'
    },
    {
      title: 'About PlantCare',
      description: 'Learn more about our mission, technology, and how we help farmers improve crop health and yields.',
      icon: 'ℹ️',
      route: '/about',
      color: 'lime',
      stats: 'Learn more'
    }
  ];

  return (
    <div className="page-container relative">
      <TreeBackground />

      <div className="content-container relative z-10">
        {/* Welcome Header */}
        <div className="text-center mb-12 animate-slideInDown">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              {getCurrentGreeting()}, {user?.username || 'Farmer'}! 
            </h1>
            <p className="text-xl text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              Welcome to your smart farming dashboard. Monitor your crops, detect diseases early, 
              and get expert guidance to maximize your harvest. 🌱
            </p>
          </motion.div>
        </div>

        {/* Quick Stats */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">📈</div>
              <div className="text-2xl font-bold text-emerald-600">{stats.totalScans}</div>
              <div className="text-sm text-emerald-700">Total Plant Scans</div>
            </div>
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-2xl font-bold text-amber-600">{stats.recentScans}</div>
              <div className="text-sm text-emerald-700">Scans This Week</div>
            </div>
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">🌡️</div>
              <div className="text-2xl font-bold text-purple-600">{stats.weatherRisk}</div>
              <div className="text-sm text-emerald-700">Disease Risk Level</div>
            </div>
          </motion.div>
        )}

        {/* Main Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-emerald-600 mb-8 text-center">
            🚀 Explore PlantCare Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {dashboardCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <DashboardCard {...card} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="glass-effect rounded-xl p-8"
        >
          <h3 className="text-xl font-bold text-emerald-600 mb-6 text-center">
            🌟 Today's Farming Tips
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🔍</span>
              <div>
                <h4 className="font-semibold text-emerald-700 mb-1">Early Detection</h4>
                <p className="text-sm text-emerald-600">
                  Check your plants regularly and upload photos at the first sign of unusual symptoms.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-2xl">💧</span>
              <div>
                <h4 className="font-semibold text-emerald-700 mb-1">Smart Watering</h4>
                <p className="text-sm text-emerald-600">
                  Water early morning to reduce disease risk and improve plant health.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-2xl">🌤️</span>
              <div>
                <h4 className="font-semibold text-emerald-700 mb-1">Weather Monitoring</h4>
                <p className="text-sm text-emerald-600">
                  Use weather insights to prevent diseases before they occur.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-2xl">🤖</span>
              <div>
                <h4 className="font-semibold text-emerald-700 mb-1">AI Assistant</h4>
                <p className="text-sm text-emerald-600">
                  Ask our chatbot for personalized advice on crop care and disease management.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Last Updated */}
        <div className="text-center mt-8 text-sm text-emerald-600 opacity-70">
          Dashboard last updated: {formatDate(new Date())}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
