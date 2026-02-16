# Bucket Box ML

Machine learning models and recommendation engine for Bucket Box.

## Features

- Bucket item → Place matching (content-based filtering)
- Collaborative filtering (user similarity)
- Tag classification (NLP)
- Event popularity prediction
- User clustering

## Tech Stack

- **Python** 3.10+
- **TensorFlow** / **PyTorch**
- **Scikit-learn**
- **Pandas** & **NumPy**
- **FastAPI** (for serving models)

## Setup

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Training

```bash
python train_recommendation_model.py
python train_classification_model.py
```

## Serving

```bash
python serve.py
# API runs on http://localhost:8000
```

## Models

- `models/recommendation/` - Recommendation model
- `models/classification/` - Tag classification
- `models/clustering/` - User clustering
