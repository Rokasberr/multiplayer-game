const socket = io();

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let playerId = null;
let players = {};

let x = 100;
let y = 100;

// INIT
socket.on("init", (data) => {
    playerId = data.id;
    players = data.players;
});

// UPDATE
socket.on("update", (serverPlayers) => {
    players = serverPlayers;
});

// 📱 iPhone + PC control
document.addEventListener("touchmove", (e) => {
    let t = e.touches[0];
    x = t.clientX;
    y = t.clientY;

    socket.emit("move", { id: playerId, x, y });
}, { passive: true });

document.addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;

    socket.emit("move", { id: playerId, x, y });
});

// DRAW LOOP
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let id in players) {
        let p = players[id];

        ctx.fillStyle = (id === playerId) ? "lime" : "red";
        ctx.fillRect(p.x, p.y, 30, 30);
    }

    requestAnimationFrame(draw);
}

draw();