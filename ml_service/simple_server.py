#!/usr/bin/env python3
"""
Simplified ML Service with minimal dependencies
"""

import os
import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Crop Disease ML Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = None
class_names = []

@app.on_event("startup")
async def startup_event():
    global model, class_names
    try:
        models_dir = "./models"
        if not os.path.exists(models_dir):
            os.makedirs(models_dir)
            logger.warning("⚠️ No models directory found. Created empty models/ directory.")
            logger.info("📝 Add your .h5 model files to the models/ directory and restart the service.")
            return
        
        import glob
        model_files = glob.glob(os.path.join(models_dir, "*.h5"))
        
        if not model_files:
            logger.warning("⚠️ No .h5 model files found in models/ directory.")
            logger.info("📝 Add your trained model files (.h5) to the models/ directory and restart the service.")
            return
        
        model_path = model_files[0]
        model = tf.keras.models.load_model(model_path)
        model_name = os.path.splitext(os.path.basename(model_path))[0]
        
        logger.info(f"✅ Model loaded: {model_name}")
        logger.info(f"📁 File: {model_path}")
        logger.info(f"🔢 Input shape: {model.input_shape}")
        logger.info(f"🎯 Output shape: {model.output_shape}")
        
        num_classes = model.output_shape[-1] if len(model.output_shape) > 1 else 1
        class_names = [f"Class_{i}" for i in range(num_classes)]
        logger.info(f"📋 Classes: {num_classes} (using generic names - update in code for specific labels)")
        
    except Exception as e:
        logger.error(f"❌ Failed to load model: {e}")
        logger.info("💡 Make sure your model file is a valid TensorFlow/Keras .h5 file")

@app.get("/")
async def root():
    return {
        "message": "Crop Disease ML Service",
        "status": "running",
        "model_loaded": model is not None
    }

@app.get("/models")
async def get_models():
    if model is None:
        return {
            "models": [],
            "total": 0,
            "message": "No models loaded. Add .h5 files to models/ directory and restart service."
        }
    
    models_dir = "./models"
    import glob
    model_files = glob.glob(os.path.join(models_dir, "*.h5"))
    model_names = [os.path.splitext(os.path.basename(f))[0] for f in model_files]
    
    return {
        "models": model_names,
        "total": len(model_names)
    }

@app.post("/predict/{model_name}")
async def predict_with_model(model_name: str, file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        
        image = image.resize((224, 224))
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        img_array = np.array(image).astype(np.float32) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        predictions = model.predict(img_array, verbose=0)
        predicted_class = np.argmax(predictions[0])
        confidence = float(predictions[0][predicted_class]) * 100
        
        disease = class_names[predicted_class] if predicted_class < len(class_names) else f"Class_{predicted_class}"
        
        all_predictions = {}
        for i, class_name in enumerate(class_names):
            if i < len(predictions[0]):
                all_predictions[class_name] = float(predictions[0][i]) * 100
        
        return {
            "model_used": "tomato_disease_model",
            "disease": disease,
            "confidence": confidence,
            "predicted_class_index": int(predicted_class),
            "all_predictions": all_predictions,
            "total_classes": len(class_names)
        }
        
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting simplified ML service on port 8000")
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
