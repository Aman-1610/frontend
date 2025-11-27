import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
from sklearn.datasets import make_classification
import pickle
import os

MODEL_PATH = '../backend/model.pkl'

def train_model():
    print("Generating synthetic data for demonstration...")
    # Generate synthetic dataset: 1000 samples, 5 features, 2% fraud
    X, y = make_classification(n_samples=1000, n_features=5, n_informative=3, 
                               n_redundant=0, n_clusters_per_class=1, 
                               weights=[0.98, 0.02], random_state=42)
    
    # Convert to DataFrame for readability (optional)
    df = pd.DataFrame(X, columns=['amount', 'merchant', 'category', 'distance', 'hour'])
    df['is_fraud'] = y
    
    print(f"Dataset shape: {df.shape}")
    print(f"Fraud cases: {df['is_fraud'].sum()}")

    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Training Random Forest model...")
    # Using Random Forest as it's generally good for classification
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)
    
    print("Evaluating model...")
    y_pred = clf.predict(X_test)
    print(classification_report(y_test, y_pred))
    
    print("Saving model...")
    # Save to backend directory so it can be loaded by the API
    with open(MODEL_PATH, 'wb') as f:
        pickle.dump(clf, f)
    
    print(f"Model saved to {MODEL_PATH}")

if __name__ == "__main__":
    train_model()
