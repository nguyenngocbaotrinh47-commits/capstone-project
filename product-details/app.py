from flask import Flask, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app) 

# Thêm nhiều xe vào cho project xịn sò
products = [
    {"id": 1, "name": "Toyota Camry 2024"},
    {"id": 2, "name": "Honda CR-V"},
    {"id": 3, "name": "Ford Mustang"},
    {"id": 4, "name": "Chevrolet Camaro"},
    {"id": 5, "name": "BMW 3 Series"},
    {"id": 6, "name": "Mercedes-Benz C-Class"}
]

@app.route('/products', methods=['GET'])
def get_products():
    return jsonify(products)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)