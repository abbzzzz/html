# import flask framework
from flask import Flask, jsonify, request
from flask_mysqldb import MySQL


# below we create a web server based application
app = Flask(__name__)

# bleow we create the home route
#Routing : this is mapping/ connecting different resources to different functions.We do this by the help of a decorator


@app.route("/api/home")
def home():
    return "Home Route Accessed"

import mysql.connector

mydb = mysql.connector.connect(
    host="localhost",
    user="username",
    password="password",
    database="sokogardenonline"
)

mycursor = mydb.cursor()



#below we run tha application
app.run(debug=True)


