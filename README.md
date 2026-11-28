# Skin Cancer Classification Using CNN

An AI-powered skin lesion classification system using a Convolutional Neural Network (CNN) to classify skin images into seven categories, with Grad-CAM visualizations for model explainability.

## Overview

This project demonstrates the use of deep learning and explainable AI in an experimental skin lesion screening application.

Users can upload a skin lesion image and receive:
- Predicted skin lesion category
- Model confidence score
- Probability distribution across seven classes
- Grad-CAM heatmap visualization

## Features

- Skin image upload (JPG, JPEG, PNG)
- CNN-based image classification
- Seven-class prediction
- Confidence scores and class probabilities
- Grad-CAM heatmap visualization
- React-based user interface
- Python backend for AI predictions

## Skin Lesion Categories

1. Actinic keratoses (akiec)
2. Basal cell carcinoma (bcc)
3. Benign keratosis-like lesions (bkl)
4. Dermatofibroma (df)
5. Melanoma (mel)
6. Melanocytic nevi (nv)
7. Vascular lesions (vasc)

## Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python, Flask |
| Deep Learning | TensorFlow, Keras |
| Model | CNN |
| Explainable AI | Grad-CAM |
| Database | SQLite |

## Project Structure

```text
SKIN_CANCER_CNN/
├── Models/
│   └── balanced_cnn_best.keras
├── backend/
│   ├── app.py
│   ├── predict.py
│   ├── gradcam.py
│   └── __init__.py
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── app.py
├── requirements.txt
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Yishasree-Chinta/SKIN_CANCER_CNN.git
cd SKIN_CANCER_CNN
```

### 2. Create a Python environment

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 3. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the backend

```bash
python -m backend.app
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Model and Explainability

The application uses the trained CNN model:

`Models/balanced_cnn_best.keras`

Grad-CAM (Gradient-weighted Class Activation Mapping) generates heatmaps to visualize image regions influencing the model's predictions.

## Disclaimer

This project is an academic research prototype for educational purposes. It is not a medical diagnostic tool. Predictions are experimental and must not be used for medical decisions. Always consult a qualified dermatologist.

## Future Enhancements

- Improve model accuracy and generalization.
- Evaluate performance on diverse real-world images.
- Enhance Grad-CAM visualization.
- Improve image validation and error handling.
- Extend model testing and evaluation.

## Author

**Yishasree Chinta**

GitHub: https://github.com/Yishasree-Chinta

## Screenshots

### Home Page
<img width="1869" height="910" alt="image" src="https://github.com/user-attachments/assets/480b8cc4-1125-4f95-bc63-5f1b27d01399" />


### AI Prediction
<img width="1737" height="919" alt="image" src="https://github.com/user-attachments/assets/f09b31ac-6f87-4f6f-baed-23f899fec3bd" />

### Grad-CAM Visualization
<img width="1855" height="931" alt="image" src="https://github.com/user-attachments/assets/6895a4b4-399f-41c8-9007-88784fc45bc5" />

## Model Performance Comparison

### Test Accuracy
![Test Accuracy](results/test_accuracy_comparison.png)

### Balanced Accuracy
![Balanced Accuracy](results/balanced_accuracy_comparison.png)

### Macro F1 Score
![Macro F1](results/macro_f1_comparison.png)

## Model Training Notebook

The complete Google Colab notebook includes dataset preparation, training, experimentation, and evaluation of six deep learning models.

[View Skin Cancer Classification Notebook](notebooks/Skin_Cancer_Classification_%281%29.ipynb)
