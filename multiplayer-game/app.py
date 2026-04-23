from flask import Flask, render_template
from flask_socketio import SocketIO, emit
import random

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

players = {}

@app.route("/")
def home():
    return render_template("game.html")

@socketio.on("connect")
def connect():
    player_id = str(random.randint(1000, 9999))
    players[player_id] = {"x": 100, "y": 100}
    emit("init", {"id": player_id, "players": players}, broadcast=True)

@socketio.on("move")
def move(data):
    player_id = data["id"]
    if player_id in players:
        players[player_id]["x"] = data["x"]
        players[player_id]["y"] = data["y"]
        emit("update", players, broadcast=True)

@socketio.on("disconnect")
def disconnect():
    pass

if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5000)