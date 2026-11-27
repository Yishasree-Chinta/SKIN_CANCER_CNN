
import numpy as np
import tensorflow as tf
from PIL import Image
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "Models" / "balanced_cnn_best.keras"

IMAGE_SIZE = 128
LAST_CONV_LAYER = "conv2d_11"

model = tf.keras.models.load_model(MODEL_PATH, compile=False)


def generate_gradcam(image_path, output_path):
    original = Image.open(image_path).convert("RGB").resize(
        (IMAGE_SIZE, IMAGE_SIZE)
    )

    image_array = np.array(original, dtype=np.float32) / 255.0
    input_tensor = tf.convert_to_tensor(
        np.expand_dims(image_array, axis=0)
    )

    inputs = tf.keras.Input(shape=(IMAGE_SIZE, IMAGE_SIZE, 3))
    x = inputs
    conv_outputs = None

    for layer in model.layers:
        x = layer(x, training=False)

        if layer.name == LAST_CONV_LAYER:
            conv_outputs = x

    if conv_outputs is None:
        raise RuntimeError("Grad-CAM convolution layer was not found.")

    grad_model = tf.keras.Model(
        inputs=inputs,
        outputs=[conv_outputs, x]
    )

    with tf.GradientTape() as tape:
        feature_maps, predictions = grad_model(
            input_tensor, training=False
        )
        predicted_class = tf.argmax(predictions[0])
        class_score = predictions[:, predicted_class]

    gradients = tape.gradient(class_score, feature_maps)

    if gradients is None:
        raise RuntimeError("Grad-CAM gradients could not be calculated.")

    weights = tf.reduce_mean(gradients, axis=(0, 1, 2))
    feature_maps = feature_maps[0]

    heatmap = tf.reduce_sum(feature_maps * weights, axis=-1)
    heatmap = tf.maximum(heatmap, 0)
    heatmap = heatmap / (tf.reduce_max(heatmap) + 1e-8)

    heatmap = heatmap.numpy()
    heatmap_image = Image.fromarray(
        np.uint8(heatmap * 255)
    ).resize((IMAGE_SIZE, IMAGE_SIZE))

    heatmap_array = np.array(
        heatmap_image, dtype=np.float32
    ) / 255.0

    colored = np.zeros((IMAGE_SIZE, IMAGE_SIZE, 3), dtype=np.float32)
    colored[:, :, 0] = np.clip(heatmap_array * 2, 0, 1)
    colored[:, :, 1] = np.clip((heatmap_array - 0.3) * 2, 0, 1)

    original_array = np.array(original, dtype=np.float32)

    overlay = (
        0.6 * original_array +
        0.4 * colored * 255
    )

    overlay = np.clip(overlay, 0, 255).astype(np.uint8)

    Image.fromarray(overlay).save(output_path)

    return str(output_path)
