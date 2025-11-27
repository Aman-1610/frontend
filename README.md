# Fraud Detection Platform

## Quick Start

### 1. Prerequisites
- Docker & Docker Compose
- Python 3.9+ (for local ML training)
- Node.js 18+ (for local frontend dev)

### 2. Setup
1.  **Install Backend Dependencies** (Optional, for local dev):
    ```bash
    cd backend
    pip install -r requirements.txt
    ```
2.  **Train the Model**:
    ```bash
    cd ml_engine
    pip install pandas numpy scikit-learn
    python train_model.py
    ```
    *This will generate `model.pkl` in the `backend/` directory.*

3.  **Run with Docker**:
    ```bash
    docker-compose up --build
    ```
    - Frontend: [http://localhost:3000](http://localhost:3000)
    - Backend Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### 3. Development
- **Frontend**: `cd frontend && npm run dev`
- **Backend**: `cd backend && uvicorn main:app --reload`

## Features
- Real-time Fraud Prediction API
- Interactive Dashboard
- Synthetic Data Generation for Testing
