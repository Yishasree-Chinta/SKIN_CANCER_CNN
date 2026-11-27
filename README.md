\# Skin Cancer Classification Using CNN



An AI-powered skin lesion classification system that uses a Convolutional Neural Network (CNN) to classify skin images into seven categories. The application also provides Grad-CAM visualizations to help explain the model's predictions.



\## Overview



This project demonstrates how deep learning and explainable AI can be used in an experimental skin lesion screening application.



Users can upload a skin lesion image and receive:

\- Predicted skin lesion category

\- Model confidence score

\- Probability distribution across seven classes

\- Grad-CAM heatmap visualization



\## Features



\- Skin image upload (JPG, JPEG, PNG)

\- CNN-based image classification

\- Seven-class prediction

\- Confidence scores and class probabilities

\- Grad-CAM heatmap visualization

\- React-based user interface

\- Python backend for AI predictions



\## Skin Lesion Categories



The model classifies images into these seven categories:



1\. Actinic keratoses (akiec)

2\. Basal cell carcinoma (bcc)

3\. Benign keratosis-like lesions (bkl)

4\. Dermatofibroma (df)

5\. Melanoma (mel)

6\. Melanocytic nevi (nv)

7\. Vascular lesions (vasc)



\## Technologies Used



| Component | Technology |

|---|---|

| Frontend | React.js, Vite |

| Backend | Python, Flask |

| Deep Learning | TensorFlow, Keras |

| Model | Convolutional Neural Network (CNN) |

| Explainable AI | Grad-CAM |

| Database | SQLite |



\## Project Structure



```text

SKIN\_CANCER\_CNN/

│

├── Models/

│   └── balanced\_cnn\_best.keras

│

├── backend/

│   ├── app.py

│   ├── predict.py

│   ├── gradcam.py

│   └── \_\_init\_\_.py

│

├── frontend/

│   ├── public/

│   ├── src/

│   ├── package.json

│   └── vite.config.js

│

├── app.py

├── requirements.txt

├── README.md

└── .gitignore

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/Yishasree-Chinta/SKIN\_CANCER\_CNN.git

cd SKIN\_CANCER\_CNN

```



\### 2. Set up the Python environment



```bash

python -m venv venv

```



Activate the environment on Windows:



```powershell

venv\\Scripts\\activate

```



\### 3. Install backend dependencies



```bash

pip install -r requirements.txt

```



\### 4. Start the backend



```bash

python -m backend.app

```



The backend runs at:



`http://127.0.0.1:5000`



\### 5. Start the frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the local URL displayed by Vite, usually:



`http://localhost:5173`



\## Model and Explainability



The application uses the trained CNN model stored in:



`Models/balanced\_cnn\_best.keras`



Grad-CAM (Gradient-weighted Class Activation Mapping) generates a heatmap highlighting image regions that influence the model's prediction.



\## Disclaimer



This project is an academic research prototype developed for educational purposes. It is not a medical diagnostic tool. Predictions and confidence scores are experimental and must not be used to make medical decisions. Always consult a qualified dermatologist for medical evaluation.



\## Future Enhancements



\- Improve model accuracy and generalization.

\- Evaluate performance on diverse real-world images.

\- Enhance Grad-CAM visualization.

\- Improve image validation and error handling.

\- Extend testing and evaluation.



\## Author



\*\*Yishasree Chinta\*\*



GitHub: \[Yishasree-Chinta](https://github.com/Yishasree-Chinta)

