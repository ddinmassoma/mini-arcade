const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player = {
    x: 50,
    y: 200,
    width: 30,
    height: 30,
    velocityY: 0,
    jumping: false
};

let gravity = 0.6;
let obstacles = [];
let speed = 6;
let score = 0;
let gameOver = false;

function spawnObstacle() {
    const height = 20 + Math.random() * 30;
    obstacles.push({
    x: canvas.width,
    y: 230 - height,
    width: 15 + Math.random() * 15,
    height: height
    });
}

function updatePlayer() {
    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y >= 200) {
    player.y = 200;
    player.velocityY = 0;
    player.jumping = false;
    }
}

function updateObstacles() {
    obstacles.forEach(o => o.x -= speed);
    obstacles = obstacles.filter(o => o.x + o.width > 0);
}

function detectCollision() {
    for (let o of obstacles) {
    if (
        player.x < o.x + o.width &&
        player.x + player.width > o.x &&
        player.y < o.y + o.height &&
        player.y + player.height > o.y
    ) {
        gameOver = true;
    }
    }
}

function drawGround() {
    ctx.beginPath();
    ctx.moveTo(0, 230);
    ctx.lineTo(canvas.width, 230);
    ctx.strokeStyle = '#333';
    ctx.stroke();
}

function drawPlayer() {
    ctx.fillStyle = '#222';
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacles() {
    ctx.fillStyle = '#2d89ef';
    obstacles.forEach(o => ctx.fillRect(o.x, o.y, o.width, o.height));
}

function drawScore() {
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText('Score : ' + score, 10, 20);
}

function drawGameOver() {
    ctx.fillStyle = '#000';
    ctx.font = '28px Arial';
    ctx.fillText('GAME OVER', canvas.width / 2 - 90, 120);
    ctx.font = '16px Arial';
    ctx.fillText('Appuie sur R pour recommencer', canvas.width / 2 - 110, 150);
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!gameOver) {
    updatePlayer();
    updateObstacles();
    detectCollision();

    if (Math.random() < 0.02) spawnObstacle();

    score++;
    speed += 0.002; // accélération progressive
    }

    drawGround();
    drawPlayer();
    drawObstacles();
    drawScore();

    if (gameOver) drawGameOver();

    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', e => {
    if ((e.code === 'Space' || e.code === 'ArrowUp') && !player.jumping) {
    player.velocityY = -12;
    player.jumping = true;
    }

    if (e.code === 'KeyR' && gameOver) {
    obstacles = [];
    score = 0;
    speed = 6;
    gameOver = false;
    }
});

gameLoop();