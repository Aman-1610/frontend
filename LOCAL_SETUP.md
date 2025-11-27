# Local Development Guide (No Docker)

Since Docker is not available on your system, we will run the components manually.

## 1. Environment Setup
We need to run three separate terminals:
1.  **ML Training**: To generate the model.
2.  **Backend**: To serve the API.
3.  **Frontend**: To show the UI.

## 2. Step-by-Step Instructions

### Step 1: Train the Model
Open a terminal in `c:\project\sanskriti` and run:
```powershell
pip install -r backend/requirements.txt
python ml_engine/train_model.py
```
*This will create `backend/model.pkl`.*

### Step 2: Start the Backend
Open a **new** terminal in `c:\project\sanskriti\backend` and run:
```powershell
uvicorn main:app --reload --port 8000
```
*The API will be running at `http://localhost:8000`.*

### Step 3: Start the Frontend
Open a **new** terminal in `c:\project\sanskriti\frontend` and run:
```powershell
npm run dev
```
*The Dashboard will be running at `http://localhost:3000`.*

## Troubleshooting
- If `pip` fails, ensure Python is added to your PATH.
- If `npm` fails, ensure Node.js is installed.
