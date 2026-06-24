# app.py

from flask import Flask, render_template, request, jsonify
import nexus_code  # Import your Nexus functions from nexus_code.py

app = Flask(__name__)

# Serve the main HTML page (index.html)
@app.route('/')
def index():
    return render_template('index.html')

# Define an API endpoint that JavaScript can call to run Nexus
@app.route('/run_nexus', methods=['POST'])
def run_nexus():
    user_input = request.json.get('input')  # Get the input from the frontend
    response = nexus_code.process_command(user_input)  # Call the function from nexus_code.py
    return jsonify({"response": response})

# Run the Flask app
if __name__ == "__main__":
    app.run(debug=True)
