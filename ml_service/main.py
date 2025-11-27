from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import TransactionCreate
import random

app = FastAPI(title="Fraud Detection API", version="1.0.0")

# CORS Configuration
origins = [
    "http://localhost:3000",  # Frontend
    "http://localhost:8080",  # Backend (Spring Boot)
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Fraud Detection API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

import pickle
import numpy as np
import os

# Load model on startup
model = None
MODEL_PATH = "model.pkl"

@app.on_event("startup")
def load_model():
    global model
    try:
        if os.path.exists(MODEL_PATH):
            with open(MODEL_PATH, "rb") as f:
                model = pickle.load(f)
            print("Model loaded successfully.")
        else:
            print("Model file not found. Using dummy predictions.")
    except Exception as e:
        print(f"Error loading model: {e}")

@app.post("/predict")
def predict_fraud(transaction: TransactionCreate):
    global model
    
    # Prepare features for the model
    # Features must match training data: ['amount', 'merchant', 'category', 'distance', 'hour']
    # We need to encode categorical variables (merchant, category) if the model expects numbers.
    # For this demo, the synthetic training data was all numerical. 
    # Let's assume the model was trained on [amount, distance, hour, 0, 0] for simplicity 
    # or we need to update training to handle these.
    
    # To make this robust for the demo without complex encoding pipelines in backend:
    # We will use the numerical features and ignore text for the simple Random Forest we trained.
    # The synthetic data in train_model.py was: make_classification(n_features=5...)
    # It didn't actually use the column names 'merchant' or 'category' for logic, just random numbers.
    
    # Let's construct a feature vector. 
    # We'll map string length to a number just to have *some* variance from the text inputs.
    features = np.array([[
        transaction.amount,
        len(transaction.merchant), # Simple hash/encoding
        len(transaction.category), # Simple hash/encoding
        transaction.distance_from_home,
        transaction.hour_of_day
    ]])
    
    if model:
        try:
            # Predict class (0 or 1)
            prediction = model.predict(features)[0]
            # Predict probability
            risk_score = model.predict_proba(features)[0][1] # Probability of class 1 (Fraud)
            is_fraud = bool(prediction == 1)
        except Exception as e:
            print(f"Prediction error: {e}")
            # Fallback
            risk_score = 0.0
            is_fraud = False
    else:
        # Fallback if model not loaded
        risk_score = 0.1
        is_fraud = False
    
    return {
        "is_fraud": is_fraud,
        "risk_score": round(float(risk_score), 2),
        "verdict": "Fraud" if is_fraud else "Safe"
    }
