from flask import Flask, render_template, request, send_from_directory
import joblib
import numpy as np

app = Flask(__name__)

# Load trained model
model = joblib.load("house_price_model.pkl")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        area = float(request.form["area"])
        bedrooms = int(request.form["bedrooms"])
        bathrooms = int(request.form["bathrooms"])
        floors = int(request.form["floors"])
        yearbuilt = int(request.form["yearbuilt"])
        location = int(request.form["location"])
        condition = int(request.form["condition"])
        garage = int(request.form["garage"])

        features = np.array([[area, bedrooms, bathrooms, floors,
                              yearbuilt, location, condition, garage]])

        prediction = model.predict(features)[0]

        return render_template(
            "index.html",
            prediction_text=f"Estimated Price: ₹ {prediction:,.2f}"
        )
    except Exception as e:
        return render_template(
            "index.html",
            prediction_text=f"Error: {str(e)}"
        )

# Optional: Explicit static file route (Flask handles this automatically)
@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('static', filename)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
