import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register } from '../services/auth';
import { validateSignupForm } from '../utils/validation';
import { LoadingSpinner } from '../components/common/Loading';
import { 
  AnimatedWindmill, 
  AnimatedSun, 
  FloatingClouds, 
  RollingHills 
} from '../components/animations/LoginAnimations';

const Signup = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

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
    const validation = validateSignupForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsLoading(true);

    try {
      const { confirmPassword, ...registrationData } = formData;
      const response = await register(registrationData);
      onSignup(response.user, response.token);
      toast.success('Welcome to PlantCare! 🌱');
      navigate('/dashboard');
    } catch (error) {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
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
      <AnimatedWindmill />

      {/* Field Rows Background */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 1200 800">
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x="0"
              y={100 + i * 80}
              width="1200"
              height="40"
              fill={i % 2 === 0 ? '#10b981' : '#84cc16'}
              opacity="0.3"
            />
          ))}
        </svg>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-lime-200/30 via-emerald-200/20 to-amber-200/30"></div>

      {/* Flying Birds */}
      <div className="absolute top-20 right-1/4 animate-float opacity-60" style={{animationDuration: '4s'}}>
        <svg width="30" height="20" viewBox="0 0 30 20" className="text-gray-700">
          <path d="M5 10 Q15 5 25 10 Q15 15 5 10" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M8 8 Q12 6 16 8" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M14 12 Q18 14 22 12" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center animate-slideInDown">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 shadow-lg">
                <span className="text-6xl">🚜</span>
              </div>
            </div>
            <h2 className="text-4xl font-bold gradient-text mb-2">
              Join PlantCare Community
            </h2>
            <p className="text-emerald-700 text-lg font-medium">
              Start your smart farming journey today
            </p>
          </div>

          {/* Signup Form */}
          <div className="glass-effect rounded-2xl p-8 shadow-2xl animate-slideInUp">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <div className="relative">
                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    className={`form-input ${errors.username ? 'border-red-500' : ''}`}
                    placeholder="farmer_john"
                    value={formData.username}
                    onChange={handleChange}
                  />
                  <span className="absolute right-3 top-3 text-emerald-500">👤</span>
                </div>
                {errors.username && <p className="form-error">{errors.username}</p>}
              </div>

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
                    placeholder="your@email.com"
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
                    autoComplete="new-password"
                    required
                    className={`form-input ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <span className="absolute right-3 top-3 text-emerald-500">🔒</span>
                </div>
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    className={`form-input ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  <span className="absolute right-3 top-3 text-emerald-500">✓</span>
                </div>
                {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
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
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <span className="mr-2">🌱</span>
                      Create Account
                    </>
                  )}
                </button>
              </div>

              <div className="text-center">
                <p className="text-sm text-emerald-700">
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    className="font-medium text-emerald-600 hover:text-emerald-500 underline decoration-wavy"
                  >
                    Sign in here 🌾
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Features Preview */}
          <div className="glass-effect rounded-xl p-4 animate-fadeIn">
            <p className="text-sm font-medium text-emerald-700 mb-3 text-center">
              🎁 What you'll get:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-emerald-600">
              <div className="flex items-center">
                <span className="mr-1">🔍</span>
                Disease Detection
              </div>
              <div className="flex items-center">
                <span className="mr-1">🌤️</span>
                Weather Insights
              </div>
              <div className="flex items-center">
                <span className="mr-1">🤖</span>
                AI Farm Assistant
              </div>
              <div className="flex items-center">
                <span className="mr-1">📊</span>
                Crop Analytics
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-5xl animate-bounce-gentle opacity-60">🌽</div>
      <div className="absolute bottom-20 right-20 text-4xl animate-float opacity-70" style={{animationDelay: '2s'}}>🐛</div>
      <div className="absolute top-1/2 right-10 text-3xl animate-pulse-slow opacity-50">🍀</div>
      <div className="absolute bottom-40 left-20 text-5xl animate-sway opacity-60">🌻</div>
      <div className="absolute top-1/4 left-1/4 text-4xl animate-float opacity-50" style={{animationDelay: '3s'}}>🌾</div>
    </div>
  );
};

export default Signup;
