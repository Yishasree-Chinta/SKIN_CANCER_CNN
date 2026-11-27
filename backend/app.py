
from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from pathlib import Path
from io import BytesIO
import tempfile
import os
import re
import traceback

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent

app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{BASE_DIR / 'cureai.db'}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["SECRET_KEY"] = "cureai-development-key"
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

CORS(app)
db = SQLAlchemy(app)


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to CureAI Backend!",
        "status": "Running"
    })


@app.route("/api/health")
def health():
    return jsonify({"status": "healthy", "database": "SQLite connected"})


@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    role = data.get("role", "").strip().lower()

    if not full_name or not email or not password or not role:
        return jsonify({"error": "All fields are required"}), 400

    if len(full_name) > 100:
        return jsonify({"error": "Name is too long"}), 400

    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        return jsonify({"error": "Enter a valid email address"}), 400

    if len(password) < 8:
        return jsonify({"error": "Password must contain at least 8 characters"}), 400

    if role not in ["patient", "doctor", "nurse"]:
        return jsonify({"error": "Invalid registration role"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email is already registered"}), 409

    user = User(
        full_name=full_name,
        email=email,
        password=generate_password_hash(password),
        role=role
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({
        "message": "Account created successfully",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role
        }
    }), 201


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid email or password"}), 401

    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role
        }
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "Please upload an image"}), 400

    image_file = request.files["image"]

    if not image_file.filename:
        return jsonify({"error": "No image selected"}), 400

    extension = image_file.filename.rsplit(".", 1)[-1].lower()

    if extension not in ["jpg", "jpeg", "png"]:
        return jsonify({"error": "Only JPG, JPEG and PNG images are supported"}), 400

    temp_path = None

    try:
        from backend.predict import predict_image

        with tempfile.NamedTemporaryFile(
            suffix=f".{extension}", delete=False
        ) as temp_file:
            temp_path = temp_file.name
            image_file.save(temp_path)

        result = predict_image(temp_path)

        return jsonify({
            "message": "Image prediction successful",
            "result": result,
            "disclaimer": "Educational research only. Not a medical diagnosis."
        })

    except Exception as error:
        traceback.print_exc()
        return jsonify({"error": str(error)}), 500

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)


@app.route("/api/gradcam", methods=["POST"])
def gradcam():
    if "image" not in request.files:
        return jsonify({"error": "Please upload an image"}), 400

    image_file = request.files["image"]

    if not image_file.filename:
        return jsonify({"error": "No image selected"}), 400

    extension = image_file.filename.rsplit(".", 1)[-1].lower()

    if extension not in ["jpg", "jpeg", "png"]:
        return jsonify({"error": "Only JPG, JPEG and PNG images are supported"}), 400

    input_path = None
    output_path = None

    try:
        from backend.gradcam import generate_gradcam

        with tempfile.NamedTemporaryFile(
            suffix=f".{extension}", delete=False
        ) as temp_file:
            input_path = temp_file.name
            image_file.save(input_path)

        with tempfile.NamedTemporaryFile(
            suffix=".png", delete=False
        ) as temp_file:
            output_path = temp_file.name

        generate_gradcam(input_path, output_path)

        with open(output_path, "rb") as image:
            image_bytes = BytesIO(image.read())

        image_bytes.seek(0)

        return send_file(image_bytes, mimetype="image/png")

    except Exception as error:
        traceback.print_exc()
        return jsonify({"error": str(error)}), 500

    finally:
        for path in [input_path, output_path]:
            if path and os.path.exists(path):
                os.remove(path)


@app.errorhandler(413)
def file_too_large(error):
    return jsonify({"error": "Maximum image size is 10 MB"}), 413


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True, use_reloader=False, port=5000)
