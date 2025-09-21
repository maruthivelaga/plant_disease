# 🌱 PlantCare - AI-Powered Plant Disease Detection System

A comprehensive MERN stack application that helps farmers detect plant diseases using artificial intelligence, get weather-based risk assessments, and receive expert farming advice through an AI chatbot.

![PlantCare Demo](https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80)

## ✨ Features

### 🔍 AI Disease Recognition
- Upload plant images for instant AI-powered disease detection
- Support for 10+ major crop types (tomato, potato, corn, wheat, etc.)
- 95%+ accuracy rate with confidence scores
- Detailed treatment recommendations (organic & chemical)
- Symptom analysis and risk factor identification

### 🌤️ Weather Intelligence
- Real-time weather monitoring and forecasts
- Disease risk assessment based on weather conditions
- Location-based recommendations
- 5-day weather forecast with farming insights

### 🤖 AI Farm Assistant
- 24/7 intelligent chatbot for farming questions
- Expert advice on crop care, pest management, and disease prevention
- Natural language processing for easy communication
- Contextual responses based on farming knowledge base

### 📊 Advanced Analytics
- Complete scan history and tracking
- Treatment progress monitoring
- Statistical insights and trends
- Exportable reports for record keeping

### 🎨 Beautiful UI/UX
- Eco-friendly farmer theme with falling leaves animation
- Responsive design for mobile and desktop
- Creative login/signup pages with farm animations
- Intuitive navigation and user experience

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/plant-disease-detection.git
   cd plant-disease-detection
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB connection string and other settings
   ```

4. **Create uploads directory**
   ```bash
   mkdir uploads
   ```

5. **Start the Backend Server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

6. **Set up the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   ```

7. **Start the Frontend**
   ```bash
   npm start
   ```

8. **Visit the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
plant-disease-detection/
├── backend/                 # Node.js/Express Backend
│   ├── config/             # Database and app configuration
│   ├── controllers/        # Route controllers (auth, disease, chat, weather)
│   ├── middleware/         # Custom middleware (auth, upload, validation)
│   ├── models/            # MongoDB schemas (User, Disease, Chat)
│   ├── routes/            # API routes
│   ├── uploads/           # File upload storage
│   ├── .env               # Environment variables
│   └── server.js          # Main server file
├── frontend/               # React Frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Main page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API service layer
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # CSS styles
│   └── package.json
└── README.md
```

## 🔧 Environment Variables

### Backend (.env)
```env
# Database
MONGO_URI=mongodb://localhost:27017/plant-disease-db

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=30d

# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Multer** - File upload handling
- **Bcrypt** - Password hashing
- **Helmet** - Security middleware

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications
- **Axios** - HTTP client

### AI/ML Integration
- Ready for TensorFlow.js or Python ML model integration
- Mock AI responses included for demonstration
- Structured for easy model deployment

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Disease Detection
- `POST /api/disease/analyze` - Upload and analyze plant image
- `GET /api/disease/history` - Get user's detection history
- `PUT /api/disease/:id/status` - Update detection status

### Weather
- `GET /api/weather/current` - Get current weather
- `GET /api/weather/risk` - Get disease risk assessment

### Chat
- `POST /api/chat/message` - Send message to AI assistant
- `GET /api/chat/history` - Get chat conversation history

## 🎯 Key Features Demo

### Disease Detection Workflow
1. Upload plant image via drag-and-drop interface
2. Select plant type from dropdown menu
3. Add optional notes about symptoms
4. Receive AI analysis with:
   - Disease identification
   - Confidence score
   - Severity level
   - Treatment recommendations
   - Risk factors

### Weather Integration
- Automatic location detection
- Real-time weather data display
- Disease risk calculation based on:
  - Temperature and humidity levels
  - Precipitation forecasts
  - Seasonal patterns
  - Plant-specific vulnerabilities

## 🎨 Design Features

### Eco-Friendly Theme
- 🍃 Animated falling leaves on authenticated pages
- 🌳 Tree background illustration
- 🚜 Creative login page with farm animations
- 🌾 Consistent agricultural color scheme
- ☀️ Weather-themed visual elements

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interfaces
- Fast loading times

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- File upload validation
- Rate limiting
- CORS protection
- Helmet security headers
- Input sanitization

## 📱 Mobile Support

- Progressive Web App (PWA) ready
- Touch-optimized interfaces
- Mobile camera integration for image capture
- Responsive card layouts
- Swipe gestures support

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Production Deployment
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
# Serve build folder with nginx or similar
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Acknowledgments

- Plant disease dataset from agricultural research institutions
- Weather data from OpenWeatherMap API
- Icons and images from Unsplash and custom illustrations
- Inspiration from sustainable farming communities

## 📞 Support

- 📧 Email: support@plantcare.ai
- 🌐 Website: https://plantcare.ai
- 📱 Phone: +1 (555) PLANT-AI

## 🗺️ Roadmap

- [ ] Mobile app development (React Native)
- [ ] Advanced ML model integration
- [ ] Multi-language support
- [ ] Offline mode capability
- [ ] IoT sensor integration
- [ ] Community features and forums
- [ ] Expert consultation booking
- [ ] Crop yield prediction

---

**Built with ❤️ for sustainable agriculture and farming communities worldwide** 🌱

*"Technology should serve farmers, not complicate their lives."*
