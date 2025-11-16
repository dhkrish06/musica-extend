from flask import Flask, request, send_file, jsonify
from inference import extend_mp3_add_silence
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
UPLOAD_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "uploads"))

if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@app.route("/api/run-model", methods=["POST"])
def run_model():
    if 'file' not in request.files:
        return jsonify({"error": "no file"}), 400
    f = request.files['file']
    fname = secure_filename(f.filename)
    input_path = os.path.join(UPLOAD_DIR, f"model_input_{fname}")
    output_path = os.path.join(UPLOAD_DIR, f"model_output_{fname}")
    f.save(input_path)

    try:
        extend_mp3_add_silence(input_path, output_path, extra_ms=5000)
        return send_file(output_path, mimetype="audio/mpeg", as_attachment=True, download_name=os.path.basename(output_path))
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5001)
