# Copilot Instructions for PlantCare Codebase

## Big Picture Architecture
- **Monorepo** with `backend` (Node.js/Express, FastAPI ML) and `frontend` (React/Tailwind).
- **Disease prediction**: User uploads image via frontend → Express API (`/api/disease/analyze`) → forwards to FastAPI ML service (`predict.py`) → returns prediction.
- **MongoDB** for user, disease, and chat data. Models in `backend/models/`.
- **Chatbot, weather, and authentication** are separate API routes/controllers.

## Developer Workflows
- **Backend**
  - Install: `npm install` in `backend/`
  - Start Express: `npm run dev` (dev) or `npm start` (prod)
  - Start ML API: `python predict.py` (requires TensorFlow, FastAPI, Uvicorn)
  - Environment: Copy `.env.example` to `.env` and configure
  - Uploads: Images saved to `backend/uploads/`
- **Frontend**
  - Install: `npm install` in `frontend/`
  - Start: `npm start`
  - Build: `npm run build`

## Project-Specific Patterns
- **Image upload**: Use `multer` middleware in Express (`routes/disease.js`).
- **ML integration**: Express controller (`diseaseController.js`) sends image to FastAPI (`predict.py`) via HTTP POST with multipart form.
- **Error handling**: API errors return JSON `{ error: ... }`.
- **Auth**: JWT-based, see `backend/middleware/auth.js` and `controllers/authController.js`.
- **Frontend API calls**: Use hooks in `frontend/src/hooks/` and services in `frontend/src/services/`.
- **Styling**: Tailwind config in `frontend/tailwind.config.js`.

## Integration Points
- **ML Service**: Must be running on `localhost:8000` for predictions to work.
- **Database**: MongoDB connection string in `.env` (`MONGO_URI`).
- **Frontend/Backend**: CORS must allow requests from frontend (`CLIENT_URL`).

## Examples
- **Disease Prediction Flow**:
  1. Frontend: User uploads image in DiseaseRecognition page
  2. Backend: `/api/disease/analyze` route saves image, calls ML service
  3. ML: `predict.py` returns top 3 predictions
  4. Backend: Responds with prediction JSON
  5. Frontend: Displays results
- **Adding a new plant type**: Update `CLASS_NAMES` in `predict.py` and ensure frontend supports new type

## Key Files/Directories
- `backend/controllers/diseaseController.js`: ML API integration
- `backend/routes/disease.js`: Image upload route
- `backend/predict.py`: FastAPI ML service
- `frontend/src/pages/DiseaseRecognition.jsx`: Main UI for prediction
- `frontend/src/services/disease.js`: API client for disease endpoints

## Troubleshooting
- If prediction fails, check:
  - ML service is running (`python predict.py`)
  - Image is saved in `backend/uploads/`
  - CORS and port settings
  - Dependencies: TensorFlow, FastAPI, Uvicorn

---
For unclear or missing conventions, ask maintainers for clarification before making major changes.