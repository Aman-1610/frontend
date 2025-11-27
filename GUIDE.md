# Fraud Detection Platform - Implementation Guide

## 1. Project Overview
**Goal**: Build a real-time AI-powered fraud detection system.
**Key Components**:
1.  **Frontend**: Interactive Dashboard for monitoring transactions and alerts.
2.  **Backend API**: Handles user auth, transaction processing, and serves the ML model.
3.  **ML Engine**: The brain that predicts if a transaction is fraudulent.
4.  **Database**: Stores users, transactions, and logs.

## 2. Technology Stack
*   **Frontend**: Next.js (React) + Tailwind CSS + Shadcn UI (for premium aesthetics).
*   **Backend**: FastAPI (Python). Python is chosen for seamless integration with AI/ML libraries.
*   **Database**: PostgreSQL (Robust relational DB).
*   **ML Libraries**: Scikit-learn, Pandas, NumPy.
*   **Deployment**: Docker & Docker Compose.

## 3. Project Structure
```
/sanskriti
├── /backend            # FastAPI Server
│   ├── /app
│   │   ├── /api        # API Endpoints (Auth, Transactions)
│   │   ├── /core       # Config, Security
│   │   ├── /models     # Database Models
│   │   ├── /schemas    # Pydantic Schemas (Validation)
│   │   └── /services   # Business Logic & ML Inference
│   ├── main.py         # Entry point
│   ├── requirements.txt
│   └── Dockerfile
├── /frontend           # Next.js Dashboard
│   ├── /app            # Pages & Layouts
│   ├── /components     # Reusable UI Components
│   ├── /lib            # Utilities (API clients)
│   ├── package.json
│   └── Dockerfile
├── /ml_engine          # Model Training
│   ├── train_model.py  # Script to train and save model
│   ├── dataset.csv     # Training data
│   └── model.pkl       # Serialized model (to be moved to backend)
├── docker-compose.yml  # Orchestration for local dev & deployment
└── README.md
```

## 4. Step-by-Step Implementation Plan

### Phase 1: Setup & Foundation
1.  Initialize Git repository.
2.  Set up the folder structure (Done).
3.  Create the `docker-compose.yml` to spin up the Database (PostgreSQL) and define services.

### Phase 2: The Machine Learning Engine (The Core)
1.  Find a dataset (e.g., Kaggle Credit Card Fraud).
2.  Write a Python script to preprocess data and train a model (e.g., Isolation Forest or XGBoost).
3.  Save the trained model as a file (e.g., `fraud_model.pkl`).

### Phase 3: Backend Development (FastAPI)
1.  **Setup**: Initialize FastAPI app.
2.  **Database**: Configure SQLAlchemy to connect to PostgreSQL.
3.  **Authentication**: Implement JWT (JSON Web Token) for secure login.
4.  **ML Integration**: Load `fraud_model.pkl` on startup.
5.  **API Endpoint**: Create `POST /predict` that takes transaction details -> runs model -> returns `Risk Score` & `Verdict` (Safe/Fraud).

### Phase 4: Frontend Development (Next.js)
1.  **Setup**: Initialize Next.js with Tailwind CSS.
2.  **Auth Pages**: Login/Register screens.
3.  **Dashboard**:
    *   **Stats Cards**: Total Transactions, Fraud Detected, Money Saved.
    *   **Real-time Chart**: Line chart showing transaction volume vs fraud.
    *   **Recent Transactions Table**: List with status badges (Green=Safe, Red=Fraud).
4.  **Simulation**: A form to manually "simulate" a transaction to test the system.

### Phase 5: Deployment Readiness
1.  **Dockerization**: Create `Dockerfile` for both Backend and Frontend.
2.  **Environment Variables**: Use `.env` files for secrets (DB passwords, API keys).
3.  **Production Server**: Use Gunicorn/Uvicorn for Python, Vercel/Node for Frontend.

## 5. Deployment Strategy
To make it "Deployment Ready":
1.  **Containerization**: We use Docker. This ensures it runs the same on your laptop as it does on AWS/Azure.
2.  **CI/CD**: (Optional) Set up GitHub Actions to auto-test code.
3.  **Cloud**:
    *   **Frontend**: Deploy to Vercel (easiest) or Docker container.
    *   **Backend + DB**: Deploy to a VPS (DigitalOcean/EC2) or PaaS (Render/Railway) using the Docker container.

---

**Next Steps**:
Shall we start by setting up the **Backend and Database** first, or would you like to work on the **ML Model** training script?
