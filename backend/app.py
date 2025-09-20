from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)

# Load model and vectorizer
#model = joblib.load("backend/model.pkl")
#vectorizer = joblib.load("backend/vectorizer.pkl")
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model = joblib.load(os.path.join(BASE_DIR, "model.pkl"))
vectorizer = joblib.load(os.path.join(BASE_DIR, "vectorizer.pkl"))


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    review = data['review']
    
    review_vec = vectorizer.transform([review])
    prediction = model.predict(review_vec)[0]
    
    return jsonify({"sentiment": prediction})

if __name__ == '__main__':
    app.run(debug=True)
