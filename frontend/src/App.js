import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Import components
import Navbar from './components/common/Navbar';
import FallingLeaves from './components/animations/FallingLeaves';
import PrivateRoute from './components/auth/PrivateRoute';

// Import pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DiseaseRecognition from './pages/DiseaseRecognition';
import History from './pages/History';
import WeatherInsights from './pages/WeatherInsights';
import Chatbot from './pages/Chatbot';
import About from './pages/About';

// Import services
import { getCurrentUser } from './services/auth';

// Import styles
import './styles/globals.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await getCurrentUser();
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      localStorage.removeItem('token');
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-lime-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-lime-50 font-poppins">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#f0fdf4',
              color: '#166534',
              border: '1px solid #bbf7d0'
            }
          }}
        />

        {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}

        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : 
              <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/signup" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : 
              <Signup onSignup={handleLogin} />
            } 
          />

          {/* Protected Routes */}
          <Route element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/disease-recognition" element={<DiseaseRecognition user={user} />} />
            <Route path="/history" element={<History user={user} />} />
            <Route path="/weather" element={<WeatherInsights user={user} />} />
            <Route path="/chatbot" element={<Chatbot user={user} />} />
            <Route path="/about" element={<About />} />
          </Route>

          {/* Redirect root to appropriate page */}
          <Route 
            path="/" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
            } 
          />

          {/* 404 Route */}
          <Route 
            path="*" 
            element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-emerald-600 mb-4">404 - Page Not Found</h1>
                  <p className="text-gray-600">The page you are looking for does not exist.</p>
                </div>
              </div>
            } 
          />
        </Routes>

        {/* Falling leaves animation for authenticated pages */}
        {isAuthenticated && <FallingLeaves />}
      </div>
    </Router>
  );
}

export default App;
