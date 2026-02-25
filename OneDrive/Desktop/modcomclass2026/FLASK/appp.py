from flask import *
import os

# import pymysql module - it helps us to create a connection btn python flask and my sql
import pymysql

#import mysql connector
import mysql.connector

#

# create a flask connection and give it a name
app = Flask(__name__)


# below is a sign up route
@app.route("/api/signup", methods = ["POST"])
def signup():
    if request.method=="POST":
        # exctract the different details entered on the forms
        username = request.form["username"]
        emial = request.form["email"]
        password = request.form["password"]
        phone = request.form["phone"]

    # by use of print function let us print all those details sent with the upcoming request
    #print(username, email, password, phone)

    #establish a connection btn flask/python and mysql
     connection = pymysql.connect(host="localhost", user="root", password="", database="sokogardenonline")
    
    #create a cursor to execute the sql queries
 cursor = connection.cursor()
 

 #structure on sql to insert the details received from the form
 #The %s is a placeholder. It stands in place of actual values to be replaced later on
 sql= "INSERT INTO users(username, email,phone,password) VALUES(%S, %S, %S, %"

#create a tuple that will hold all the data gotten from the form
data = (username, phone, email, password)

#by use of the cursor, execute the sql as you replace with actual values
cursor.execute(sql, data)

#commit the changes to database
connection.commit()

return jsonify({"message" : "user  registered successfully"})



# below is the login/signin route
@app.route("/api/signin", methods=["POST"])
def signin():
   if request.method == "POST":
      # extract thw two details entered on the form
      email = request.form["email"]
      password = request.form["passwird"]

      #print out the details entered 
      print(email, password)

      #create/establish a connection to the database
      connection = pymysql.connect(host="localhost", user="root", password="", database="sokogardenonline")

      #crrate a cursor
      cursor = connection.cursor()

      #structure the sql query that will check whether the email and the password entered are correct
      sql="SELECT * FROM users WHERE email = %s AND password = %s"

      #put the data received from the form into a tuple
      data = (email, password)

      # by use of the cursor execute the sql
      cursor.execute(sql, data)

      #check whether there are rows returned and store the same on a variable
      count = cursor.rowcount

      #if there are record returned it means the pasword and the email are correct otherwise it means they are wrong
      if count ==0:
         return jsonify({"message" : "log in failed"})
      else:
         #there must be a user so we create a variable that will hold the details of the user fetched from the database
         user= cursor.fetchone()
         #return the details to the frontend as well as a message
         return jsonify({"message": "user logged in successfully", "user":user})
      
#below is the route for adding products
@app.route ("/api/add_product", methods["POST"])
def Addproducts():
      if request.method=="POST":
         #extract the data entered from the phone
         product_name = request.form["product_name"]
         product_description = request.form["product_description"]
         product_cost = request.form["product_cost"]

         #for the product photo we shall fetch it from the file as shown below
         product_photo = request.files["product_photo"]

         #extract the filename of the product photo
         filename= product_photo.filename

         #by use of the OS module, we can extract the path where the image is currently saved
         photo_path = os.path.join(app.connfig["UPLOAD_FOLDER"],filename)

         #save the product photo image into the new location
         product_photo.save(photo_path)



      return jsonify({"message" : "signin route accessed"})



   
@app.route('/api/mpesa_payment', methods=['POST'])
def mpesa_payment():
    if request.method == 'POST':
        amount = request.form['amount']
        phone = request.form['phone']
        # GENERATING THE ACCESS TOKEN
        # create an account on safaricom daraja
        consumer_key = "GTWADFxIpUfDoNikNGqq1C3023evM6UH"
        consumer_secret = "amFbAoUByPV2rM5A"
 
        api_URL = "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"  # AUTH URL
        r = requests.get(api_URL, auth=HTTPBasicAuth(consumer_key, consumer_secret))
 
        data = r.json()
        access_token = "Bearer" + ' ' + data['access_token']
 
        #  GETTING THE PASSWORD
        timestamp = datetime.datetime.today().strftime('%Y%m%d%H%M%S')
        passkey = 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919'
        business_short_code = "174379"
        data = business_short_code + passkey + timestamp
        encoded = base64.b64encode(data.encode())
        password = encoded.decode('utf-8')
 
        # BODY OR PAYLOAD
        payload = {
            "BusinessShortCode": "174379",
            "Password": "{}".format(password),
            "Timestamp": "{}".format(timestamp),
            "TransactionType": "CustomerPayBillOnline",
            "Amount": "1",  # use 1 when testing
            "PartyA": phone,  # change to your number
            "PartyB": "174379",
            "PhoneNumber": phone,
            "CallBackURL": "https://modcom.co.ke/api/confirmation.php",
            "AccountReference": "account",
            "TransactionDesc": "account"
        }
 
        # POPULAING THE HTTP HEADER
        headers = {
            "Authorization": access_token,
            "Content-Type": "application/json"
        }
 
        url = "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"  # C2B URL
 
        response = requests.post(url, json=payload, headers=headers)
        print(response.text)
        return jsonify({"message": "Please Complete Payment in Your Phone and we will deliver in minutes"})


# run the web app
app.run(debug=True)