from flask import Flask, render_template, request, jsonify
import requests
from bs4 import BeautifulSoup

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


# FETCH WEBSITE CONTENT
@app.route("/fetch", methods=["POST"])
def fetch():
    data = request.json
    url = data.get("url")

    try:
        headers = {"User-Agent": "Mozilla/5.0"}
        res = requests.get(url, headers=headers, timeout=5)
        soup = BeautifulSoup(res.text, "html.parser")

        paragraphs = soup.find_all("p")

        text_list = []
        for p in paragraphs:
            text = p.get_text().strip()
            if len(text) > 50:
                text_list.append(text)
            if len(text_list) >= 8:
                break

        text = "\n\n".join(text_list)

        return jsonify({"content": text if text else "No readable content found"})

    except:
        return jsonify({"content": "Failed to fetch website"})


# SIMPLIFY TEXT
@app.route("/simplify", methods=["POST"])
def simplify():
    data = request.json
    text = data.get("text")

    simplified = "Simplified Version:\n\n" + text[:250]

    return jsonify({"result": simplified})


if __name__ == "__main__":
    app.run(debug=True)