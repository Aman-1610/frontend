@echo off
cd ml_service
echo Starting ML Engine...
python -m uvicorn main:app --reload --port 8000
