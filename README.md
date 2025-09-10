# Crop Disease Predictor Web Application

A full-stack web application that helps farmers diagnose crop diseases by uploading images and receiving AI-powered predictions with treatment recommendations.

## Tech Stack

- **Frontend**: React with TailwindCSS
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **AI Service**: Python FastAPI + TensorFlow/PyTorch CNN

## Features

- 📸 Image upload with preview
- 🤖 AI-powered disease detection
- 📊 Confidence scoring
- 💡 Treatment recommendations
- 📝 History of past predictions

## Project Structure

```
crop-disease-detector/
├── frontend/          # React application
├── backend/           # Node.js Express API
├── ml_service/        # Python ML service
└── README.md
```

## Quick Start

1. **Start MongoDB** (ensure MongoDB is running locally)

2. **Start ML Service**:
   ```bash
   cd ml_service
   pip install -r requirements.txt
   python app.py
   ```

3. **Start Backend**:
   ```bash
   cd backend
   npm install
   node server.js
   ```

4. **Start Frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

5. **Access Application**: Open http://localhost:3000

## API Endpoints

### Node.js Backend
- `POST /api/upload` - Upload image for disease prediction
- `GET /api/results` - Fetch prediction history

### Python ML Service
- `POST /predict` - Process image and return disease prediction

## Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (running locally or MongoDB Atlas)
- **Git** (for cloning)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd crop-disease-detector
```

### 2. Setup Backend (Node.js)
```bash
cd backend
npm install
```

### 3. Setup Frontend (React)
```bash
cd ../frontend
npm install
```

### 4. Setup ML Service (Python)
```bash
cd ../ml_service
pip install -r requirements.txt
python model_trainer.py  # Creates the initial model
```

### 5. Environment Configuration

The `.env` files are already configured with default values. Update them if needed:

**Backend (.env)**:
```env
MONGODB_URI=mongodb://localhost:27017/crop-disease-detector
PORT=5000
ML_SERVICE_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
```

**ML Service (.env)**:
```env
PORT=8000
HOST=0.0.0.0
MODEL_PATH=./models/crop_disease_model.h5
```

## Running the Application

### Option 1: Manual Startup (Recommended for Development)

1. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

2. **Start ML Service** (Terminal 1):
   ```bash
   cd ml_service
   python app.py
   ```
   ✅ ML Service running on http://localhost:8000

3. **Start Backend** (Terminal 2):
   ```bash
   cd backend
   npm start
   ```
   ✅ Backend API running on http://localhost:5000

4. **Start Frontend** (Terminal 3):
   ```bash
   cd frontend
   npm start
   ```
   ✅ Frontend running on http://localhost:3000

### Option 2: Quick Test (Windows)
Create a `start.bat` file:
```batch
@echo off
echo Starting Crop Disease Detector...
start cmd /k "cd ml_service && python app.py"
timeout /t 3
start cmd /k "cd backend && npm start"
timeout /t 3
start cmd /k "cd frontend && npm start"
echo All services started!
```

## Usage Guide

### 1. Upload Image
- Navigate to http://localhost:3000
- Click "Upload Image" tab
- Drag & drop or select a crop image
- Click "Detect Disease" button

### 2. View Results
- Disease prediction with confidence score
- Treatment recommendations
- Prevention tips
- Analysis details

### 3. History
- View all past predictions
- Summary statistics
- Expandable details for each prediction

## Supported Diseases

- ✅ **Healthy** - No disease detected
- 🦠 **Bacterial Blight** - Bacterial infection
- 🍃 **Leaf Spot** - Fungal leaf disease
- ⚪ **Powdery Mildew** - White fungal growth
- 🟤 **Rust** - Rust-colored fungal spots
- 🌿 **Mosaic Virus** - Viral infection

## API Documentation

### Backend Endpoints

#### POST /api/upload
Upload crop image for disease detection
```bash
curl -X POST -F "image=@crop.jpg" http://localhost:5000/api/upload
```

#### GET /api/results
Get prediction history
```bash
curl http://localhost:5000/api/results
```

#### GET /api/diseases
Get available diseases and remedies
```bash
curl http://localhost:5000/api/diseases
```

### ML Service Endpoints

#### POST /predict
Direct prediction endpoint
```bash
curl -X POST -F "file=@crop.jpg" http://localhost:8000/predict
```

#### GET /health
Health check
```bash
curl http://localhost:8000/health
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running: `mongod`
   - Check connection string in backend/.env

2. **ML Service Not Starting**
   - Install dependencies: `pip install -r requirements.txt`
   - Run model creation: `python model_trainer.py`

3. **Frontend Build Issues**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version: `node --version`

4. **CORS Issues**
   - Verify FRONTEND_URL in backend/.env
   - Check if all services are running on correct ports

### Port Configuration
- Frontend: 3000
- Backend: 5000  
- ML Service: 8000
- MongoDB: 27017

## Development Notes

### Model Training
The current model is a demo version. For production:
1. Collect labeled crop disease dataset
2. Update `model_trainer.py` with actual training data
3. Train model: `python model_trainer.py`
4. Replace model file in `ml_service/models/`

### Database Schema
```javascript
{
  filename: String,
  originalName: String,
  imageUrl: String,
  prediction: {
    disease: String,
    confidence: Number
  },
  remedies: [String],
  prevention: [String],
  timestamp: Date,
  processingTime: String,
  modelVersion: String,
  imageSize: String
}
```

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## License

This project is licensed under the MIT License.
