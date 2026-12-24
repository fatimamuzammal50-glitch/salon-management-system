
from flask import Flask, render_template, request, jsonify
import salon

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    name = data.get("name", "").strip()
    phone = data.get("phone", "").strip()

    if not name or not phone:
        return jsonify({"message": "Please enter name and phone number."}), 400

    if name in salon.customers:
        return jsonify({"message": "Customer already exists."}), 400

    salon.customers[name] = {"name": name, "phone": phone}
    salon.visits[name] = []
    salon.points[name] = 0
    salon.save("customers.txt", salon.customers[name])

    return jsonify({"message": "Customer registered successfully!"})

if __name__ == "__main__":
    app.run(debug=True)
