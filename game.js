const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

let score = 0;
let gameOver = false;
let gameSpeed = 4;

const player = {
    x: 60,
    y: 250,
    width: 40,
    height: 40,
    dy: 0,
    gravity: 0.7,
    jumpForce: -16,
    grounded: true
};

let obstacles = [];
let keys = {};
let frameCount = 0;

document.addEventListener('keydown', function(e) {
    keys[e.code] = true;
});

document.addEventListener('keyup', function(e) {
    keys[e.code] = false;
});

function spawnObstacle() {
    obstacles.push({
        x: canvas.width,
        y: 275,
        width: 25,
        height: 35,
        counted: false
    });
}

function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function drawPlayer() {
    ctx.fillStyle = 'red';
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacle(obs) {
    ctx.fillStyle = 'black';
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
}

function updatePlayer() {
    if ((keys['Space'] || keys['ArrowUp']) && player.grounded) {
        player.dy = player.jumpForce;
        player.grounded = false;
    }

    player.dy += player.gravity;
    player.y += player.dy;

    if (player.y >= 250) {
        player.y = 250;
        player.dy = 0;
        player.grounded = true;
    }
}

function updateObstacles() {
    if (frameCount % 120 === 0) {
        spawnObstacle();
    }

    obstacles.forEach(function(obs, index) {
        obs.x -= gameSpeed;

        drawObstacle(obs);

        if (collision(player, obs)) {
            gameOver = true;
        }

        // Qua chướng ngại vật thì cộng điểm
        if (!obs.counted && obs.x + obs.width < player.x) {
            score += 10;
            obs.counted = true;
            scoreDisplay.textContent = score;
        }

        // Xóa obstacle khỏi màn hình
        if (obs.x + obs.width < 0) {
            obstacles.splice(index, 1);
        }
    });
}

function drawBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Sky
    ctx.fillStyle = 'skyblue';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = 'green';
    ctx.fillRect(0, 300, canvas.width, 100);
}

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = 'white';
        ctx.font = '40px Arial';
        ctx.fillText('Game Over!', 320, 180);

        ctx.font = '24px Arial';
        ctx.fillText('Final Score: ' + score, 350, 230);
        return;
    }

    frameCount++;

    drawBackground();
    updatePlayer();
    drawPlayer();
    updateObstacles();

    requestAnimationFrame(gameLoop);
}

function restartGame() {
    score = 0;
    gameOver = false;
    obstacles = [];
    frameCount = 0;

    player.y = 250;
    player.dy = 0;
    player.grounded = true;

    scoreDisplay.textContent = score;

    gameLoop();
}

gameLoop();