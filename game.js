const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('scoreValue');
const speedEl = document.getElementById('speedValue');
const levelEl = document.getElementById('levelValue');
const pauseBtn = document.getElementById('pauseBtn');

let car = { x: 375, y: 380, width: 50, height: 85, speed: 7 };
let obstacles = [];
let coins = [];
let score = 0;
let level = 1;
let keys = {};
let gameSpeed = 2.5;
let roadOffset = 0;
let paused = false;
let gameRunning = true;

document.addEventListener('keydown', (e) => keys[e.key.toLowerCase()] = true);
document.addEventListener('keyup', (e) => keys[e.key.toLowerCase()] = false);

pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.textContent = paused ? '▶️ Resume' : '⏸️ Pause';
    pauseBtn.style.background = paused ? 'linear-gradient(45deg, #4caf50, #66bb6a)' : 'linear-gradient(45deg, #ff6b6b, #ff8e8e)';
});

function createObstacle() {
    if (!paused && gameRunning) {
        obstacles.push({ x: Math.random() * 750, y: -60, width: 50, height: 85, type: Math.random() > 0.7 ? 'fast' : 'normal' });
    }
}

function createCoin() {
    if (!paused && gameRunning) {
        coins.push({ x: Math.random() * 750, y: -40, size: 22, type: Math.random() > 0.8 ? 'bonus' : 'normal' });
    }
}

function updateGame() {
    if (paused || !gameRunning) {
        requestAnimationFrame(updateGame);
        return;
    }

    // Controls
    if ((keys['arrowleft'] || keys['a']) && car.x > 0) car.x -= car.speed;
    if ((keys['arrowright'] || keys['d']) && car.x < 748) car.x += car.speed;

    // Update obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
        let obs = obstacles[i];
        obs.y += obs.type === 'fast' ? gameSpeed * 1.5 : gameSpeed;
        if (obs.y > 500) obstacles.splice(i, 1);
    }

    // Update coins
    for (let i = coins.length - 1; i >= 0; i--) {
        coins[i].y += gameSpeed;
        if (coins[i].y > 500) coins.splice(i, 1);
    }

    // Crash detection
    for (let i = 0; i < obstacles.length; i++) {
        let obs = obstacles[i];
        if (car.x < obs.x + obs.width && car.x + car.width > obs.x &&
            car.y < obs.y + obs.height && car.y + car.height > obs.y) {
            endGame();
            return;
        }
    }

    // ✅ FIXED COIN COLLISION + SCORE
    for (let i = coins.length - 1; i >= 0; i--) {
        let coin = coins[i];
        // PERFECT collision detection
        if (car.x < coin.x + coin.size &&
            car.x + car.width > coin.x &&
            car.y < coin.y + coin.size &&
            car.y + car.height > coin.y) {

            score += coin.type === 'bonus' ? 50 : 10;
            coins.splice(i, 1);  // Coin disappears!
            scoreEl.textContent = score;  // Score updates!
            checkLevelUp();
        }
    }

    function checkLevelUp() {
        let newLevel = Math.floor(score / 500) + 1;
        if (newLevel > level) {
            level = newLevel;
            gameSpeed += 0.3;
            levelEl.textContent = level;
        }
    }

    // NIGHT HIGHWAY BACKGROUND (same amazing graphics)
    ctx.clearRect(0, 0, 800, 500);

    // Night gradient
    let nightGradient = ctx.createLinearGradient(0, 0, 0, 500);
    nightGradient.addColorStop(0, '#0a0a1e');
    nightGradient.addColorStop(0.3, '#1a1a3a');
    nightGradient.addColorStop(0.7, '#2d2d5a');
    nightGradient.addColorStop(1, '#3a3a6a');
    ctx.fillStyle = nightGradient;
    ctx.fillRect(0, 0, 800, 500);

    // City buildings (same)
    ctx.fillStyle = '#2c3e50';
    for (let i = 0; i < 8; i++) {
        let height = 80 + Math.sin(i * 0.8 + roadOffset * 0.02) * 20;
        ctx.fillRect(i * 80 + 20, 50, 60, height);
        ctx.fillStyle = '#34495e';
        ctx.fillRect(i * 80 + 25, 55, 50, height - 10);
        ctx.fillStyle = '#f1c40f';
        if (Math.random() > 0.7) {
            ctx.fillRect(i * 80 + 35, 70 + Math.floor(Math.random() * 40), 8, 8);
            ctx.fillRect(i * 80 + 55, 90 + Math.floor(Math.random() * 30), 8, 8);
        }
        ctx.fillStyle = '#2c3e50';
    }

    for (let i = 0; i < 7; i++) {
        let height = 90 + Math.sin(i * 0.7 + roadOffset * 0.015) * 25;
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(600 + i * 70, 40, 55, height);
        ctx.fillStyle = '#34495e';
        ctx.fillRect(605 + i * 70, 45, 45, height - 10);
        ctx.fillStyle = '#f1c40f';
        if (Math.random() > 0.65) {
            ctx.fillRect(615 + i * 70, 65 + Math.floor(Math.random() * 35), 8, 8);
            ctx.fillRect(630 + i * 70, 85 + Math.floor(Math.random() * 25), 8, 8);
        }
        ctx.fillStyle = '#2c3e50';
    }

    // Street lamps + signs (same)
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(120, 30, 40, 80);
    ctx.fillStyle = '#DC143C';
    ctx.fillRect(125, 35, 30, 50);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('STOP', 132, 55);

    ctx.fillStyle = '#00CED1';
    ctx.fillRect(650, 25, 80, 60);
    ctx.fillStyle = 'black';
    ctx.fillText('GAS 50¢', 655, 45);
    ctx.fillText('24H', 670, 60);

    for (let i = 0; i < 6; i++) {
        let x = i * 130 + 50;
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(x, 220, 8, 50);
        ctx.fillStyle = '#FFD700';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#FFD700';
        ctx.beginPath();
        ctx.arc(x + 4, 215, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    // Highway (same perfect road)
    ctx.fillStyle = '#8B4513'; ctx.fillRect(0, 270, 60, 160);
    ctx.fillStyle = '#696969'; ctx.fillRect(60, 270, 220, 160);
    ctx.fillStyle = '#FFFF00';
    for (let i = 0; i < 12; i++) {
        ctx.fillRect(280, 270 + (i * 20 + roadOffset) % 360, 8, 12);
    }
    ctx.fillStyle = '#4a4a4a'; ctx.fillRect(300, 270, 200, 160);
    ctx.fillStyle = '#696969'; ctx.fillRect(500, 270, 220, 160);
    ctx.fillStyle = '#8B4513'; ctx.fillRect(720, 270, 80, 160);

    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(58, 270); ctx.lineTo(58, 430);
    ctx.moveTo(302, 270); ctx.lineTo(302, 430);
    ctx.moveTo(498, 270); ctx.lineTo(498, 430);
    ctx.moveTo(722, 270); ctx.lineTo(722, 430);
    ctx.stroke();

    ctx.fillStyle = roadOffset % 60 > 30 ? '#FFFF00' : '#FFFFFF';
    ctx.fillRect(390, 270, 20, 160);

    ctx.fillStyle = '#A0522D';
    ctx.fillRect(55, 265, 10, 170);
    ctx.fillRect(725, 265, 10, 170);

    let grassGradient = ctx.createLinearGradient(0, 430, 0, 500);
    grassGradient.addColorStop(0, '#556B2F'); grassGradient.addColorStop(1, '#228B22');
    ctx.fillStyle = grassGradient; ctx.fillRect(0, 430, 800, 70);

    ctx.fillStyle = '#32CD32';
    for (let i = 0; i < 40; i++) {
        ctx.fillRect(i * 20 + roadOffset * 3, 440, 6, 15);
    }

    // Cars (same lighting)
    ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 12;
    ctx.fillStyle = '#e74c3c'; ctx.fillRect(car.x, car.y, car.width, car.height);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#c0392b'; ctx.fillRect(car.x + 4, car.y + 4, car.width - 8, car.height - 20);
    ctx.fillStyle = '#34495e';
    ctx.fillRect(car.x + 8, car.y + 12, 14, 28);
    ctx.fillRect(car.x + 38, car.y + 12, 14, 28);
    ctx.fillStyle = '#ecf0f1'; ctx.fillRect(car.x + 15, car.y + 25, 20, 15);

    ctx.shadowBlur = 25; ctx.shadowColor = '#ffff88';
    ctx.fillStyle = '#ffff88'; ctx.fillRect(car.x - 5, car.y + 35, 8, 12);
    ctx.fillRect(car.x + 47, car.y + 35, 8, 12); ctx.shadowBlur = 0;

    obstacles.forEach(obs => {
        ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.fillStyle = obs.type === 'fast' ? '#e67e22' : '#3498db';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        ctx.shadowBlur = 0;
        ctx.fillStyle = obs.type === 'fast' ? '#d35400' : '#2980b9';
        ctx.fillRect(obs.x + 4, obs.y + 4, obs.width - 8, obs.height - 20);
        ctx.fillStyle = '#34495e';
        ctx.fillRect(obs.x + 8, obs.y + 12, 14, 28);
        ctx.fillRect(obs.x + 38, obs.y + 12, 14, 28);

        ctx.shadowBlur = 20; ctx.shadowColor = '#ff4444';
        ctx.fillStyle = '#ff4444'; ctx.fillRect(obs.x + 5, obs.y + 45, 8, 10);
        ctx.fillRect(obs.x + 37, obs.y + 45, 8, 10); ctx.shadowBlur = 0;
    });

    // FIXED COINS (glow + spin)
    coins.forEach(coin => {
        ctx.save();
        ctx.translate(coin.x + 11, coin.y + 11);
        ctx.rotate(roadOffset * 0.1);
        ctx.fillStyle = coin.type === 'bonus' ? '#ffd700' : 'gold';
        ctx.beginPath();
        ctx.arc(0, 0, coin.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.restore();

        ctx.shadowBlur = 15; ctx.shadowColor = '#ffffff';
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath();
        ctx.arc(coin.x + 6, coin.y + 6, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    });

    roadOffset += gameSpeed;
    if (roadOffset > 20) roadOffset = 0;
    speedEl.textContent = gameSpeed.toFixed(1);

    requestAnimationFrame(updateGame);
}

function endGame() {
    gameRunning = false;
    setTimeout(() => {
        alert(`🏆 NIGHT HIGHWAY CHAMPION by rx7z7cc!\n\nScore: ${score}\nLevel: ${level}\nMax Speed: ${gameSpeed.toFixed(1)}`);
        location.reload();
    }, 100);
}

setInterval(createObstacle, 1300);
setInterval(createCoin, 1600);
updateGame();
