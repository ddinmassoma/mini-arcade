const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player = {
    x: 70,
    y: 180,
    width: 35,
    height: 35,
    velocityY: 0,
    jumping: false,
    color: '#00f2fe'
};

let gravity = 0.7;
let obstacles = [];
let particles = [];
let speed = 7;
let score = 0;
let highScore = localStorage.getItem('sprintHighScore') || 0;
let gameOver = false;

// Mise à jour du record à l'écran
document.getElementById('highScoreDisplay').textContent = `Record : ${highScore}`;

function spawnObstacle() {
    if (gameOver) return;
    const height = 30 + Math.random() * 40;
    obstacles.push({
        x: canvas.width,
        y: 230 - height,
        width: 20,
        height: height,
        color: '#ff00c1'
    });
}

function createParticle() {
    if (!player.jumping && !gameOver) {
        particles.push({
            x: player.x,
            y: player.y + player.height - 5,
            size: Math.random() * 5,
            speedX: -Math.random() * 3,
            life: 1
        });
    }
}

function updateGame() {
    // Joueur
    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y >= 195) {
        player.y = 195;
        player.velocityY = 0;
        player.jumping = false;
    }

    // Obstacles
    obstacles.forEach(o => o.x -= speed);
    obstacles = obstacles.filter(o => o.x + o.width > 0);

    // Particules (poussière au sol)
    createParticle();
    particles.forEach((p, i) => {
        p.x += p.speedX;
        p.life -= 0.02;
        if (p.life <= 0) particles.splice(i, 1);
    });

    // Collision
    for (let o of obstacles) {
        if (player.x < o.x + o.width &&
            player.x + player.width > o.x &&
            player.y < o.y + o.height &&
            player.y + player.height > o.y) {
            handleGameOver();
        }
    }

    if (!gameOver) {
        score++;
        speed += 0.0015;
        if (Math.random() < 0.015) spawnObstacle();
    }
}

function handleGameOver() {
    gameOver = true;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('sprintHighScore', highScore);
        document.getElementById('highScoreDisplay').textContent = `Record : ${highScore}`;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Sol néon
    ctx.beginPath();
    ctx.moveTo(0, 230);
    ctx.lineTo(canvas.width, 230);
    ctx.strokeStyle = '#4361ee';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Particules
    particles.forEach(p => {
        ctx.fillStyle = `rgba(76, 201, 240, ${p.life})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    // Joueur (avec lueur)
    ctx.shadowBlur = 15;
    ctx.shadowColor = player.color;
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles (avec lueur)
    obstacles.forEach(o => {
        ctx.shadowColor = o.color;
        ctx.fillStyle = o.color;
        ctx.fillRect(o.x, o.y, o.width, o.height);
    });

    ctx.shadowBlur = 0; // Reset lueur pour le texte

    // Score
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Orbitron';
    ctx.fillText('SCORE: ' + score, 20, 35);

    if (gameOver) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ff00c1';
        ctx.font = 'bold 40px Orbitron';
        ctx.fillText('GAME OVER', canvas.width / 2 - 140, 110);
        ctx.fillStyle = '#fff';
        ctx.font = '18px Orbitron';
        ctx.fillText('Appuie sur R pour retenter', canvas.width / 2 - 130, 150);
    }
}

function gameLoop() {
    if (!gameOver) updateGame();
    draw();
    requestAnimationFrame(gameLoop);
}

// Contrôles
window.addEventListener('keydown', e => {
    if ((e.code === 'Space' || e.code === 'ArrowUp') && !player.jumping && !gameOver) {
        player.velocityY = -14;
        player.jumping = true;
    }
    if (e.code === 'KeyR' && gameOver) {
        obstacles = [];
        particles = [];
        score = 0;
        speed = 7;
        gameOver = false;
        player.y = 180;
    }
});

gameLoop();