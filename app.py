
import streamlit as st
import tensorflow as tf
import numpy as np
from PIL import Image
import os

st.set_page_config(
    page_title="Skin Cancer Classification",
    page_icon=None,
    layout="wide"
)

dark_mode = st.sidebar.toggle("Dark mode", value=False)

if dark_mode:
    bg = "#111D2B"
    card = "#1E3042"
    text = "#F1F5F9"
    muted = "#B5C6D5"
    accent = "#55C9B8"
    border = "#354B60"
else:
    bg = "#F4F7FB"
    card = "#FFFFFF"
    text = "#19344D"
    muted = "#63788B"
    accent = "#168B91"
    border = "#DFE8EF"

st.markdown(f"""
<style>
.stApp {{
    background: {bg};
    color: {text};
}}
.block-container {{
    max-width: 1150px;
    padding-top: 2rem;
    padding-bottom: 3rem;
}}
h1, h2, h3, p, label {{
    color: {text};
}}
.hero {{
    background: {card};
    padding: 34px;
    border-radius: 18px;
    border: 1px solid {border};
    border-left: 5px solid {accent};
    margin-bottom: 25px;
}}
.hero h1 {{
    font-size: 35px;
    margin-bottom: 8px;
}}
.hero p {{
    color: {muted};
    font-size: 16px;
}}
.section-title {{
    font-size: 23px;
    font-weight: 700;
    color: {accent};
    margin-top: 28px;
    margin-bottom: 15px;
}}
.metric-card {{
    background: {card};
    border: 1px solid {border};
    border-radius: 15px;
    padding: 20px;
    text-align: center;
    min-height: 115px;
}}
.metric-card p {{
    color: {muted};
    font-size: 14px;
}}
.metric-card h2 {{
    color: {accent};
    font-size: 27px;
}}
.result-card {{
    background: {card};
    border: 1px solid {accent};
    border-radius: 17px;
    padding: 25px;
    text-align: center;
}}
.result-card h1 {{
    color: {accent};
    font-size: 38px;
}}
.result-card p {{
    color: {muted};
}}
.stButton > button {{
    background: {accent};
    color: white;
    border: none;
    border-radius: 9px;
    min-height: 45px;
    font-weight: 600;
}}
.stButton > button:hover {{
    opacity: 0.85;
    color: white;
}}
div[data-testid="stFileUploader"] {{
    background: {card};
    border: 1px dashed {accent};
    border-radius: 14px;
    padding: 15px;
}}
[data-testid="stSidebar"] {{
    background: {card};
}}
</style>
""", unsafe_allow_html=True)

CLASS_NAMES = [
    "akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"
]

CLASS_DESCRIPTIONS = {
    "akiec": "Actinic keratoses / intraepithelial carcinoma",
    "bcc": "Basal cell carcinoma",
    "bkl": "Benign keratosis-like lesions",
    "df": "Dermatofibroma",
    "mel": "Melanoma",
    "nv": "Melanocytic nevi",
    "vasc": "Vascular lesions"
}

MODEL_FILES = {
    "Balanced CNN": "balanced_cnn_best.keras",
    "ResNet50": "resnet50_best.keras"
}

MODEL_METRICS = {
    "Balanced CNN": ("67.94%", "65.09%", "0.53"),
    "ResNet50": ("70.82%", "49.76%", "0.44")
}

@st.cache_resource
def load_model(model_name):
    path = os.path.join("Models", MODEL_FILES[model_name])
    return tf.keras.models.load_model(path)

# HEADER
st.markdown("""
<div class="hero">
    <h1>Skin Cancer Classification</h1>
    <p>Deep Learning Based Skin Lesion Analysis</p>
    <p>Explore image classification through CNN models and explainable AI.</p>
</div>
""", unsafe_allow_html=True)

# OVERVIEW
st.markdown(
    '<div class="section-title">Project Overview</div>',
    unsafe_allow_html=True
)

c1, c2, c3 = st.columns(3)

overview = [
    ("10,015", "Dataset Images"),
    ("07", "Classification Classes"),
    ("06", "Models Compared")
]

for col, (value, label) in zip([c1, c2, c3], overview):
    with col:
        st.markdown(f"""
        <div class="metric-card">
            <h2>{value}</h2>
            <p>{label}</p>
        </div>
        """, unsafe_allow_html=True)

# MODEL SELECTION
st.markdown(
    '<div class="section-title">Model Selection</div>',
    unsafe_allow_html=True
)

model_choice = st.selectbox(
    "Choose a trained model",
    ["Balanced CNN", "ResNet50"]
)

accuracy, balanced, f1 = MODEL_METRICS[model_choice]

m1, m2, m3 = st.columns(3)

for col, (value, label) in zip(
    [m1, m2, m3],
    [
        (accuracy, "Test Accuracy"),
        (balanced, "Balanced Accuracy"),
        (f1, "Macro F1 Score")
    ]
):
    with col:
        st.markdown(f"""
        <div class="metric-card">
            <h2>{value}</h2>
            <p>{label}</p>
        </div>
        """, unsafe_allow_html=True)

# IMAGE UPLOAD
st.markdown(
    '<div class="section-title">Image Analysis</div>',
    unsafe_allow_html=True
)

uploaded_file = st.file_uploader(
    "Upload a dermoscopic image",
    type=["jpg", "jpeg", "png"]
)

if uploaded_file:
    image = Image.open(uploaded_file).convert("RGB")

    left, right = st.columns(2)

    with left:
        st.image(image, caption="Uploaded Image",
                 use_container_width=True)

    with right:
        st.markdown("### Image Information")
        st.write("File:", uploaded_file.name)
        st.write("Dimensions:", f"{image.width} × {image.height}")
        st.write("Selected Model:", model_choice)

    if st.button("Analyze Image", use_container_width=True):
        with st.spinner("Analyzing image..."):
            model = load_model(model_choice)

            resized = image.resize((128, 128))
            array = np.array(resized, dtype=np.float32)

            if model_choice == "Balanced CNN":
                array = array / 255.0
            else:
                array = tf.keras.applications.resnet50.preprocess_input(
                    array
                )

            array = np.expand_dims(array, axis=0)
            predictions = model.predict(array, verbose=0)

            index = int(np.argmax(predictions[0]))
            predicted_class = CLASS_NAMES[index]
            confidence = float(predictions[0][index]) * 100

        st.markdown(
            '<div class="section-title">Classification Result</div>',
            unsafe_allow_html=True
        )

        st.markdown(f"""
        <div class="result-card">
            <p>Predicted Class</p>
            <h1>{predicted_class.upper()}</h1>
            <h3>{CLASS_DESCRIPTIONS[predicted_class]}</h3>
            <p>Model Confidence: {confidence:.2f}%</p>
        </div>
        """, unsafe_allow_html=True)

        st.markdown("### Class-wise Model Scores")

        score_data = {
            CLASS_NAMES[i]: float(predictions[0][i]) * 100
            for i in range(7)
        }

        st.bar_chart(score_data)

        st.info(
            "These are model outputs, not medical risk scores or "
            "diagnostic certainty. This application is for research "
            "and education, not medical diagnosis."
        )

# FOOTER
st.markdown("---")
st.markdown(
    "<center>Skin Cancer Classification | Deep Learning Research Project"
    "</center>",
    unsafe_allow_html=True
)
