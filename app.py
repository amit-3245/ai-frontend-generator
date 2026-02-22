from flask import Flask, render_template, request, jsonify
from transformers import AutoTokenizer, AutoModelForCausalLM
import os

app = Flask(__name__)

model_name = "Salesforce/codegen-350M-mono"

tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(model_name)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():

    prompt = request.json["prompt"]

    full_prompt = f"""
Generate frontend code based on this UI description:

{prompt}

Provide output in this format:

HTML:
...
CSS:
...
JavaScript:
...
"""

    inputs = tokenizer(full_prompt, return_tensors="pt")
    outputs = model.generate(**inputs, max_length=800)

    result = tokenizer.decode(outputs[0], skip_special_tokens=True)

    return jsonify({"code": result})

@app.route("/download", methods=["POST"])
def download():

    html = request.json["html"]
    css = request.json["css"]
    js = request.json["js"]

    os.makedirs("generated", exist_ok=True)

    with open("generated/index.html", "w") as f:
        f.write(html)

    with open("generated/style.css", "w") as f:
        f.write(css)

    with open("generated/script.js", "w") as f:
        f.write(js)

    return jsonify({"message": "Files Created"})

# if __name__ == "__main__":
#     app.run(debug=True)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)