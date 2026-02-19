# import flask framework
import flask import *


# below we create a web server based application
app = Flask(__name__)

# bleow we create the home route

@app.route("/api/home")
def home():
    return jsonify({"message" : "Home Route Accessed"})


# below is the products route
@app.route("/api/products")
def products():
    return jsonify({"message" : "Welcome to the products route"})


# Below is the route for addition
@app.route("/api/calc", methods=["POST"])
def calculator():
    if request.method == "POST":
        number1 = request.form["number1"]
        number2 = request.form["number2"]
        sum = int(number1) + int(number2)

        return jsonify({"The answer is ": sum})