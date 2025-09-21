# PlantCare Frontend

React-based frontend application for the PlantCare plant disease detection system.

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm start
```

### Build
```bash
npm run build
```

## Features

### Components
- **Animations**: Falling leaves, tree backgrounds, farm-themed login animations
- **Authentication**: Login/signup forms with validation
- **Dashboard**: Main navigation hub with feature cards
- **Disease Recognition**: Image upload and analysis interface
- **History**: Scan history with filtering and pagination
- **Weather**: Real-time weather and risk assessment
- **Chatbot**: AI assistant with conversation interface

### Styling
- Tailwind CSS with custom eco-friendly theme
- Responsive design for all screen sizes
- Custom animations and transitions
- Glass morphism effects

### State Management
- React hooks for local state
- Custom hooks for API calls and authentication
- Context API for global user state

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads
```

## Available Scripts

- `npm start` - Development server
- `npm run build` - Production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App
