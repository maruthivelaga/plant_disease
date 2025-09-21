# PlantCare Backend

Node.js/Express backend API for the PlantCare plant disease detection system.

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation
```bash
npm install
mkdir uploads
```

### Environment Setup
```bash
cp .env.example .env
# Configure your environment variables
```

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Disease Detection Endpoints
- `POST /api/disease/analyze` - Upload and analyze plant image
- `GET /api/disease/history` - Get detection history
- `PUT /api/disease/:id/status` - Update detection status
- `DELETE /api/disease/:id` - Delete detection

### Weather Endpoints
- `GET /api/weather/current` - Get current weather
- `GET /api/weather/risk` - Get disease risk assessment

### Chat Endpoints
- `POST /api/chat/message` - Send message to AI assistant
- `GET /api/chat/history` - Get chat history

## Database Schema

### User Model
- username, email, password
- profile information
- role-based access

### Disease Model
- image storage and metadata
- AI analysis results
- treatment recommendations
- location and weather data

### Chat Model
- conversation history
- AI responses
- session management

## Security Features

- JWT authentication
- Password hashing with bcrypt
- File upload validation
- Rate limiting
- CORS protection
- Helmet security headers

## Environment Variables

```env
MONGO_URI=mongodb://localhost:27017/plant-disease-db
JWT_SECRET=your-jwt-secret
JWT_EXPIRE=30d
PORT=5000
CLIENT_URL=http://localhost:3000
```
