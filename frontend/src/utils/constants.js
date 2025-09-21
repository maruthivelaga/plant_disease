// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const UPLOAD_URL = process.env.REACT_APP_UPLOAD_URL || 'http://localhost:5000/uploads';

// Plant Types
export const PLANT_TYPES = [
  { value: 'tomato', label: 'Tomato', emoji: '🍅' },
  { value: 'potato', label: 'Potato', emoji: '🥔' },
  { value: 'corn', label: 'Corn', emoji: '🌽' },
  { value: 'wheat', label: 'Wheat', emoji: '🌾' },
  { value: 'rice', label: 'Rice', emoji: '🌾' },
  { value: 'pepper', label: 'Pepper', emoji: '🌶️' },
  { value: 'cucumber', label: 'Cucumber', emoji: '🥒' },
  { value: 'apple', label: 'Apple', emoji: '🍎' },
  { value: 'grape', label: 'Grape', emoji: '🍇' },
  { value: 'strawberry', label: 'Strawberry', emoji: '🍓' }
];

// Disease Status
export const DISEASE_STATUS = {
  DETECTED: 'detected',
  CONFIRMED: 'confirmed',
  TREATED: 'treated',
  RESOLVED: 'resolved'
};

// Disease Severity Levels
export const SEVERITY_LEVELS = {
  LOW: 'low',
  MODERATE: 'moderate',
  HIGH: 'high',
  SEVERE: 'severe'
};

// Severity Colors
export const SEVERITY_COLORS = {
  low: 'bg-green-100 text-green-800',
  moderate: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  severe: 'bg-red-100 text-red-800'
};

// Risk Level Colors
export const RISK_COLORS = {
  Low: 'bg-green-100 text-green-800',
  Moderate: 'bg-yellow-100 text-yellow-800',
  High: 'bg-red-100 text-red-800'
};

// File Upload Constraints
export const UPLOAD_CONSTRAINTS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ACCEPTED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
  ACCEPTED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif']
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 25, 50]
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  CHAT_SESSION: 'chat_session'
};

// Routes
export const ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  DISEASE_RECOGNITION: '/disease-recognition',
  HISTORY: '/history',
  WEATHER: '/weather',
  CHATBOT: '/chatbot',
  ABOUT: '/about'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  SERVER_ERROR: 'Server error. Please try again later.',
  FILE_TOO_LARGE: `File size must be less than ${UPLOAD_CONSTRAINTS.MAX_FILE_SIZE / (1024 * 1024)}MB`,
  INVALID_FILE_TYPE: 'Please select a valid image file (JPG, PNG, GIF)',
  REQUIRED_FIELD: 'This field is required'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  IMAGE_UPLOADED: 'Image analyzed successfully',
  MESSAGE_SENT: 'Message sent successfully',
  DATA_SAVED: 'Data saved successfully'
};
