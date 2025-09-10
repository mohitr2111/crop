# Crop Disease Detector - Node.js Backend

Clean, modern Express.js backend for the Crop Disease Detector application.

## Features

- **Express.js** - Fast, unopinionated web framework
- **File Upload** - Multer for handling image uploads
- **Security** - Helmet, CORS, rate limiting
- **ML Integration** - Proxy to Python ML service
- **Error Handling** - Comprehensive error management
- **Logging** - Morgan for request logging

## API Endpoints

### Health Check
```
GET /api/health
```

### Models
```
GET /api/models
```
Get available ML models from the ML service.

### Prediction
```
POST /api/model/:modelName/predict
```
Upload image and get disease prediction from specified model.

### File Upload (Legacy)
```
POST /api/upload
```
Upload image file.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Start production server:
```bash
npm start
```

## Environment Variables

- `PORT` - Server port (default: 5001)
- `ML_SERVICE_URL` - ML service URL (default: http://localhost:8000)
- `NODE_ENV` - Environment (development/production)

## File Structure

```
backend/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env               # Environment variables
├── uploads/           # Uploaded images
└── README.md          # This file
```
