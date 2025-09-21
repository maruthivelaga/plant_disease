import numpy as np
import tensorflow as tf
from keras.layers import TFSMLayer
from fastapi import FastAPI, UploadFile, Form
from fastapi.responses import JSONResponse
from PIL import Image
import uvicorn
import io

# Load SavedModel as TFSMLayer
saved_model_dir = "model"
model = TFSMLayer(saved_model_dir, call_endpoint="serving_default")

# Full 38 class labels
CLASS_NAMES = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy"
]

app = FastAPI()

@app.post("/predict")
async def predict(file: UploadFile, plant_type: str = Form(...)):
    try:
        # Read and preprocess image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        image = image.resize((224, 224))   # Adjust size to model input
        img_array = np.array(image) / 255.0
        img_array = np.expand_dims(img_array, axis=0).astype(np.float32)

        # Run prediction
        preds = model(img_array)
        probs = tf.nn.softmax(preds).numpy()[0]

        # Top prediction
        top_idx = np.argmax(probs)
        top_label = CLASS_NAMES[top_idx]
        top_conf = float(probs[top_idx])

        # Top 3 predictions
        top_3_idx = np.argsort(probs)[-3:][::-1]
        top_3 = [
            {"class": CLASS_NAMES[i], "confidence": float(probs[i])}
            for i in top_3_idx
        ]

        result = {
            "plant_type": plant_type,
            "best_prediction": {"class": top_label, "confidence": top_conf},
            "top_3_predictions": top_3
        }

        return JSONResponse(content=result)

    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
