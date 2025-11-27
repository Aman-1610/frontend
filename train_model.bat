@echo off
echo Installing dependencies...
pip install -r backend/requirements.txt
echo Training Model...
python ml_engine/train_model.py
echo Model Trained!
pause
