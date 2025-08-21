const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let isGameOver = false;

// Fungsi untuk membuat makanan di posisi acak
function createFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

// Fungsi untuk menggambar semuanya
function draw() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Menggambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });

    // Menggambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

// Fungsi untuk memperbarui posisi ular
function update() {
    if (isGameOver) {
        return;
    }

    // Buat kepala baru
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Periksa tabrakan dengan makanan
    if (head.x === food.x && head.y === food.y) {
        score += 1;
        scoreDisplay.textContent = `Skor: ${score}`;
        createFood();
    } else {
        snake.pop(); // Hapus ekor jika tidak makan
    }

    // Periksa tabrakan dengan tembok atau badan sendiri
    checkCollision();
    draw();
}

// Fungsi untuk memeriksa tabrakan
function checkCollision() {
    const head = snake[0];

    // Tabrakan dengan tembok
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
    }

    // Tabrakan dengan badan sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
        }
    }
}

// Fungsi untuk mengakhiri permainan
function gameOver() {
    isGameOver = true;
    dx = 0;
    dy = 0;
    alert(`Game Over! Skor Anda: ${score}`);
}

// Fungsi untuk mereset game
function restartGame() {
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    isGameOver = false;
    scoreDisplay.textContent = 'Skor: 0';
    createFood();
    // Jeda sebentar sebelum memulai ulang
    setTimeout(() => {
        setInterval(update, 100);
    }, 500);
}

// Mendengarkan input keyboard
document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== 1) { dy = -1; dx = 0; }
            break;
        case 'ArrowDown':
            if (dy !== -1) { dy = 1; dx = 0; }
            break;
        case 'ArrowLeft':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

// Mendengarkan tombol restart
restartBtn.addEventListener('click', restartGame);

// Inisialisasi game
createFood();
setInterval(update, 100);