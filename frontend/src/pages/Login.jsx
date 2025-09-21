import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login } from '../services/auth';
import { validateLoginForm } from '../utils/validation';
import { LoadingSpinner } from '../components/common/Loading';
import { 
  AnimatedTractor, 
  AnimatedSun, 
  FloatingClouds, 
  RollingHills 
} from '../components/animations/LoginAnimations';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const validation = validateLoginForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await login(formData);
      onLogin(response.user, response.token);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden eco-gradient">
      {/* Background Animations */}
      <RollingHills />
      <FloatingClouds />
      <AnimatedSun />
      <AnimatedTractor />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/30 via-lime-200/20 to-amber-200/30"></div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center animate-slideInDown">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 shadow-lg">
                <span className="text-6xl">🌱</span>
              </div>
            </div>
            <h2 className="text-4xl font-bold gradient-text mb-2">
              Welcome to PlantCare
            </h2>
            <p className="text-emerald-700 text-lg font-medium">
              Your AI-Powered Farming Assistant
            </p>
          </div>

          {/* Login Form */}
          <div className="glass-effect rounded-2xl p-8 shadow-2xl animate-slideInUp">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="farmer@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <span className="absolute right-3 top-3 text-emerald-500">📧</span>
                </div>
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className={`form-input ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <span className="absolute right-3 top-3 text-emerald-500">🔒</span>
                </div>
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner className="mr-2" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <span className="mr-2">🚀</span>
                      Sign In
                    </>
                  )}
                </button>
              </div>

              <div className="text-center">
                <p className="text-sm text-emerald-700">
                  Don't have an account?{' '}
                  <Link 
                    to="/signup" 
                    className="font-medium text-emerald-600 hover:text-emerald-500 underline decoration-wavy"
                  >
                    Create one here 🌾
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Demo Credentials */}
          <div className="glass-effect rounded-xl p-4 text-center animate-fadeIn">
            <p className="text-sm text-emerald-700 mb-2 font-medium">
              🎯 Demo Credentials
            </p>
            <div className="text-xs text-emerald-600 space-y-1">
              <p><strong>Email:</strong> farmer@example.com</p>
              <p><strong>Password:</strong> password123</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-6xl animate-bounce-gentle opacity-60">🌻</div>
      <div className="absolute bottom-20 right-20 text-4xl animate-float opacity-70" style={{animationDelay: '1s'}}>🦋</div>
      <div className="absolute top-1/2 right-10 text-3xl animate-pulse-slow opacity-50">🌿</div>
      <div className="absolute bottom-40 left-20 text-5xl animate-sway opacity-60">🌾</div>
    </div>
  );
};

export default Login;
