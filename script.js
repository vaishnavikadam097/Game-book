        let currentGame = null;

        function startGame(game) {
            document.getElementById('menu').style.display = 'none';
            document.getElementById(game + '-game').classList.add('active');
            currentGame = game;
            
            if (game === 'snake') initSnake();
            else if (game === 'pacman') initPacman();
            else if (game === 'pong') initPong();
            else if (game === 'space') initSpace();
            else if (game === 'tictactoe') initTicTacToe();
            else if (game === 'blocks') initBlocks();
        }

        function backToMenu() {
            document.querySelectorAll('.game-screen').forEach(screen => {
                screen.classList.remove('active');
            });
            document.getElementById('menu').style.display = 'block';
            currentGame = null;
        }

        // SNAKE GAME
        function initSnake() {
            const canvas = document.getElementById('snakeCanvas');
            const ctx = canvas.getContext('2d');
            const box = 20;
            let snake = [{x: 10*box, y: 10*box}];
            let food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
            let score = 0;
            let d = 'RIGHT';
            let game;

            document.onkeydown = (e) => {
                if (currentGame !== 'snake') return;
                if (e.key === 'ArrowLeft' && d !== 'RIGHT') d = 'LEFT';
                else if (e.key === 'ArrowUp' && d !== 'DOWN') d = 'UP';
                else if (e.key === 'ArrowRight' && d !== 'LEFT') d = 'RIGHT';
                else if (e.key === 'ArrowDown' && d !== 'UP') d = 'DOWN';
                else if (e.key === ' ') {
                    snake = [{x: 10*box, y: 10*box}];
                    score = 0;
                    d = 'RIGHT';
                    document.getElementById('snake-score').textContent = score;
                }
            };

            function draw() {
                if (currentGame !== 'snake') return;
                
                ctx.fillStyle = '#f0f0f0';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                for (let i = 0; i < snake.length; i++) {
                    ctx.fillStyle = i === 0 ? '#667eea' : '#a8b5ff';
                    ctx.fillRect(snake[i].x, snake[i].y, box, box);
                    ctx.strokeStyle = '#fff';
                    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
                }

                ctx.fillStyle = '#ff6b9d';
                ctx.fillRect(food.x, food.y, box, box);

                let snakeX = snake[0].x;
                let snakeY = snake[0].y;

                if (d === 'LEFT') snakeX -= box;
                if (d === 'UP') snakeY -= box;
                if (d === 'RIGHT') snakeX += box;
                if (d === 'DOWN') snakeY += box;

                if (snakeX === food.x && snakeY === food.y) {
                    score++;
                    document.getElementById('snake-score').textContent = score;
                    food = {x: Math.floor(Math.random()*20)*box, y: Math.floor(Math.random()*20)*box};
                } else {
                    snake.pop();
                }

                let newHead = {x: snakeX, y: snakeY};

                if (snakeX < 0 || snakeY < 0 || snakeX >= canvas.width || snakeY >= canvas.height || collision(newHead, snake)) {
                    clearInterval(game);
                    ctx.fillStyle = 'rgba(0,0,0,0.7)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = '#fff';
                    ctx.font = '20px "Press Start 2P"';
                    ctx.textAlign = 'center';
                    ctx.fillText('GAME OVER!', canvas.width/2, canvas.height/2 - 20);
                    
                    const btn = document.createElement('button');
                    btn.textContent = 'Play Again';
                    btn.className = 'play-again-btn';
                    btn.style.position = 'absolute';
                    btn.style.left = '50%';
                    btn.style.top = '60%';
                    btn.style.transform = 'translate(-50%, -50%)';
                    btn.onclick = () => {
                        btn.remove();
                        snake = [{x: 10*box, y: 10*box}];
                        score = 0;
                        d = 'RIGHT';
                        document.getElementById('snake-score').textContent = score;
                        game = setInterval(draw, 150);
                    };
                    canvas.parentElement.appendChild(btn);
                    return;
                }

                snake.unshift(newHead);
            }

            function collision(head, array) {
                for (let i = 0; i < array.length; i++) {
                    if (head.x === array[i].x && head.y === array[i].y) return true;
                }
                return false;
            }

            game = setInterval(draw, 150);
        }

        // PACMAN GAME
        function initPacman() {
            const canvas = document.getElementById('pacmanCanvas');
            const ctx = canvas.getContext('2d');
            const box = 20;
            let pacman = {x: 10*box, y: 10*box, dir: 'RIGHT'};
            let score = 0;
            let dots = [];
            let ghost = {x: 15*box, y: 15*box};

            for (let i = 0; i < 20; i++) {
                for (let j = 0; j < 20; j++) {
                    if (Math.random() > 0.7) dots.push({x: i*box, y: j*box});
                }
            }

            document.onkeydown = (e) => {
                if (currentGame !== 'pacman') return;
                if (e.key === 'ArrowLeft') pacman.dir = 'LEFT';
                else if (e.key === 'ArrowUp') pacman.dir = 'UP';
                else if (e.key === 'ArrowRight') pacman.dir = 'RIGHT';
                else if (e.key === 'ArrowDown') pacman.dir = 'DOWN';
            };

            function draw() {
                if (currentGame !== 'pacman') return;

                ctx.fillStyle = '#000';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                dots.forEach(dot => {
                    ctx.fillStyle = '#ffd93d';
                    ctx.beginPath();
                    ctx.arc(dot.x + box/2, dot.y + box/2, 3, 0, Math.PI*2);
                    ctx.fill();
                });

                ctx.fillStyle = '#ffd93d';
                ctx.beginPath();
                ctx.arc(pacman.x + box/2, pacman.y + box/2, box/2, 0.2*Math.PI, 1.8*Math.PI);
                ctx.lineTo(pacman.x + box/2, pacman.y + box/2);
                ctx.fill();

                ctx.fillStyle = '#ff6b9d';
                ctx.beginPath();
                ctx.arc(ghost.x + box/2, ghost.y + box/2, box/2, Math.PI, 0);
                ctx.lineTo(ghost.x + box, ghost.y + box);
                ctx.lineTo(ghost.x + box*0.75, ghost.y + box*0.75);
                ctx.lineTo(ghost.x + box/2, ghost.y + box);
                ctx.lineTo(ghost.x + box*0.25, ghost.y + box*0.75);
                ctx.lineTo(ghost.x, ghost.y + box);
                ctx.fill();

                if (pacman.dir === 'LEFT') pacman.x -= box;
                else if (pacman.dir === 'UP') pacman.y -= box;
                else if (pacman.dir === 'RIGHT') pacman.x += box;
                else if (pacman.dir === 'DOWN') pacman.y += box;

                if (pacman.x < 0) pacman.x = canvas.width - box;
                if (pacman.x >= canvas.width) pacman.x = 0;
                if (pacman.y < 0) pacman.y = canvas.height - box;
                if (pacman.y >= canvas.height) pacman.y = 0;

                dots = dots.filter(dot => {
                    if (dot.x === pacman.x && dot.y === pacman.y) {
                        score += 10;
                        document.getElementById('pacman-score').textContent = score;
                        return false;
                    }
                    return true;
                });

                if (Math.random() > 0.5) {
                    if (ghost.x < pacman.x) ghost.x += box;
                    else if (ghost.x > pacman.x) ghost.x -= box;
                } else {
                    if (ghost.y < pacman.y) ghost.y += box;
                    else if (ghost.y > pacman.y) ghost.y -= box;
                }

                if (Math.abs(ghost.x - pacman.x) < box && Math.abs(ghost.y - pacman.y) < box) {
                    ctx.fillStyle = 'rgba(0,0,0,0.8)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = '#fff';
                    ctx.font = '20px "Press Start 2P"';
                    ctx.textAlign = 'center';
                    ctx.fillText('GAME OVER!', canvas.width/2, canvas.height/2);
                    
                    const btn = document.createElement('button');
                    btn.textContent = 'Play Again';
                    btn.className = 'play-again-btn';
                    btn.style.position = 'absolute';
                    btn.style.left = '50%';
                    btn.style.top = '60%';
                    btn.style.transform = 'translate(-50%, -50%)';
                    btn.onclick = () => {
                        btn.remove();
                        initPacman();
                    };
                    canvas.parentElement.appendChild(btn);
                    return;
                }

                setTimeout(draw, 150);
            }

            draw();
        }

        // PONG GAME
        function initPong() {
            const canvas = document.getElementById('pongCanvas');
            const ctx = canvas.getContext('2d');
            const paddleWidth = 10, paddleHeight = 80;
            let player = {x: 10, y: canvas.height/2 - paddleHeight/2, score: 0};
            let cpu = {x: canvas.width - 20, y: canvas.height/2 - paddleHeight/2, score: 0};
            let ball = {x: canvas.width/2, y: canvas.height/2, dx: 3, dy: 3, radius: 8};
            let upPressed = false, downPressed = false;
            let gameOver = false;

            document.getElementById('pong-score-player').textContent = '0';
            document.getElementById('pong-score-cpu').textContent = '0';

            document.onkeydown = (e) => {
                if (currentGame !== 'pong') return;
                if (e.key === 'ArrowUp' || e.key === 'w') upPressed = true;
                if (e.key === 'ArrowDown' || e.key === 's') downPressed = true;
            };

            document.onkeyup = (e) => {
                if (currentGame !== 'pong') return;
                if (e.key === 'ArrowUp' || e.key === 'w') upPressed = false;
                if (e.key === 'ArrowDown' || e.key === 's') downPressed = false;
            };

            function draw() {
                if (currentGame !== 'pong' || gameOver) return;

                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.setLineDash([10, 10]);
                ctx.strokeStyle = '#fff';
                ctx.beginPath();
                ctx.moveTo(canvas.width/2, 0);
                ctx.lineTo(canvas.width/2, canvas.height);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = '#667eea';
                ctx.fillRect(player.x, player.y, paddleWidth, paddleHeight);
                ctx.fillStyle = '#ff6b9d';
                ctx.fillRect(cpu.x, cpu.y, paddleWidth, paddleHeight);

                ctx.fillStyle = '#ffd93d';
                ctx.beginPath();
                ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI*2);
                ctx.fill();

                if (upPressed && player.y > 0) player.y -= 5;
                if (downPressed && player.y < canvas.height - paddleHeight) player.y += 5;

                if (ball.y < cpu.y + paddleHeight/2) cpu.y -= 2.5;
                if (ball.y > cpu.y + paddleHeight/2) cpu.y += 2.5;

                ball.x += ball.dx;
                ball.y += ball.dy;

                if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) ball.dy *= -1;

                if (ball.x - ball.radius < player.x + paddleWidth && ball.y > player.y && ball.y < player.y + paddleHeight) ball.dx *= -1;
                if (ball.x + ball.radius > cpu.x && ball.y > cpu.y && ball.y < cpu.y + paddleHeight) ball.dx *= -1;

                if (ball.x < 0) {
                    cpu.score++;
                    document.getElementById('pong-score-cpu').textContent = cpu.score;
                    if (cpu.score >= 10) {
                        gameOver = true;
                        showWinner('CPU Wins!');
                        return;
                    }
                    ball.x = canvas.width/2;
                    ball.y = canvas.height/2;
                }
                if (ball.x > canvas.width) {
                    player.score++;
                    document.getElementById('pong-score-player').textContent = player.score;
                    if (player.score >= 10) {
                        gameOver = true;
                        showWinner('You Win! 🎉');
                        return;
                    }
                    ball.x = canvas.width/2;
                    ball.y = canvas.height/2;
                }

                requestAnimationFrame(draw);
            }

            function showWinner(message) {
                ctx.fillStyle = 'rgba(0,0,0,0.8)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#fff';
                ctx.font = '24px "Press Start 2P"';
                ctx.textAlign = 'center';
                ctx.fillText(message, canvas.width/2, canvas.height/2);
                
                const btn = document.createElement('button');
                btn.textContent = 'Play Again';
                btn.className = 'play-again-btn';
                btn.style.position = 'absolute';
                btn.style.left = '50%';
                btn.style.top = '60%';
                btn.style.transform = 'translate(-50%, -50%)';
                btn.onclick = () => {
                    btn.remove();
                    initPong();
                };
                canvas.parentElement.appendChild(btn);
            }

            draw();
        }

        // SPACE SHOOTER
        function initSpace() {
            const canvas = document.getElementById('spaceCanvas');
            const ctx = canvas.getContext('2d');
            let player = {x: canvas.width/2 - 20, y: canvas.height - 60, width: 40, height: 40, speed: 5};
            let bullets = [];
            let enemies = [];
            let score = 0;
            let leftPressed = false, rightPressed = false, spacePressed = false;
            let gameOver = false;

            // Remove any existing play again button
            const existingBtn = canvas.parentElement.querySelector('.play-again-btn');
            if (existingBtn) existingBtn.remove();

            document.getElementById('space-score').textContent = '0';

            document.onkeydown = (e) => {
                if (currentGame !== 'space') return;
                if (e.key === 'ArrowLeft') leftPressed = true;
                if (e.key === 'ArrowRight') rightPressed = true;
                if (e.key === ' ' && !spacePressed && !gameOver) {
                    spacePressed = true;
                    bullets.push({x: player.x + player.width/2 - 2, y: player.y, width: 4, height: 10});
                }
            };

            document.onkeyup = (e) => {
                if (currentGame !== 'space') return;
                if (e.key === 'ArrowLeft') leftPressed = false;
                if (e.key === 'ArrowRight') rightPressed = false;
                if (e.key === ' ') spacePressed = false;
            };

            function spawnEnemy() {
                if (Math.random() > 0.98 && !gameOver) {
                    enemies.push({x: Math.random() * (canvas.width - 30), y: 0, width: 30, height: 30, speed: 2});
                }
            }

            function draw() {
                if (currentGame !== 'space' || gameOver) return;

                ctx.fillStyle = '#0a0a1a';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                for (let i = 0; i < 50; i++) {
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
                }

                ctx.fillStyle = '#667eea';
                ctx.beginPath();
                ctx.moveTo(player.x + player.width/2, player.y);
                ctx.lineTo(player.x, player.y + player.height);
                ctx.lineTo(player.x + player.width, player.y + player.height);
                ctx.fill();

                if (leftPressed && player.x > 0) player.x -= player.speed;
                if (rightPressed && player.x < canvas.width - player.width) player.x += player.speed;

                ctx.fillStyle = '#ffd93d';
                bullets.forEach((bullet, i) => {
                    bullet.y -= 8;
                    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
                    if (bullet.y < 0) bullets.splice(i, 1);
                });

                ctx.fillStyle = '#ff6b9d';
                enemies.forEach((enemy, i) => {
                    enemy.y += enemy.speed;
                    ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
                    
                    if (enemy.y > canvas.height) enemies.splice(i, 1);

                    bullets.forEach((bullet, j) => {
                        if (bullet.x < enemy.x + enemy.width && bullet.x + bullet.width > enemy.x &&
                            bullet.y < enemy.y + enemy.height && bullet.y + bullet.height > enemy.y) {
                            enemies.splice(i, 1);
                            bullets.splice(j, 1);
                            score += 10;
                            document.getElementById('space-score').textContent = score;
                        }
                    });

                    if (player.x < enemy.x + enemy.width && player.x + player.width > enemy.x &&
                        player.y < enemy.y + enemy.height && player.y + player.height > enemy.y) {
                        gameOver = true;
                        ctx.fillStyle = 'rgba(0,0,0,0.8)';
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                        ctx.fillStyle = '#fff';
                        ctx.font = '20px "Press Start 2P"';
                        ctx.textAlign = 'center';
                        ctx.fillText('GAME OVER!', canvas.width/2, canvas.height/2);
                        
                        const btn = document.createElement('button');
                        btn.textContent = 'Play Again';
                        btn.className = 'play-again-btn';
                        btn.style.position = 'absolute';
                        btn.style.left = '50%';
                        btn.style.top = '60%';
                        btn.style.transform = 'translate(-50%, -50%)';
                        btn.onclick = () => {
                            btn.remove();
                            initSpace();
                        };
                        canvas.parentElement.appendChild(btn);
                        return;
                    }
                });

                if (!gameOver) {
                    spawnEnemy();
                    requestAnimationFrame(draw);
                }
            }

            draw();
        }

        // TIC TAC TOE
        function initTicTacToe() {
            const canvas = document.getElementById('tictactoeCanvas');
            const ctx = canvas.getContext('2d');
            const box = canvas.width / 3;
            let board = ['', '', '', '', '', '', '', '', ''];
            let currentPlayer = 'X';
            let gameActive = true;

            canvas.onclick = (e) => {
                if (!gameActive || currentPlayer !== 'X') return;
                
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const col = Math.floor(x / box);
                const row = Math.floor(y / box);
                const index = row * 3 + col;

                if (board[index] === '') {
                    board[index] = 'X';
                    draw();
                    if (checkWinner()) return;
                    currentPlayer = 'O';
                    document.getElementById('tictactoe-status').textContent = 'CPU Thinking...';
                    setTimeout(cpuMove, 500);
                }
            };

            function cpuMove() {
                const empty = board.map((val, i) => val === '' ? i : null).filter(val => val !== null);
                if (empty.length > 0) {
                    const move = empty[Math.floor(Math.random() * empty.length)];
                    board[move] = 'O';
                    draw();
                    if (checkWinner()) return;
                    currentPlayer = 'X';
                    document.getElementById('tictactoe-status').textContent = 'Your Turn!';
                }
            }

            function checkWinner() {
                const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
                
                for (let win of wins) {
                    const [a, b, c] = win;
                    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                        gameActive = false;
                        document.getElementById('tictactoe-status').textContent = board[a] === 'X' ? 'You Win! 🎉' : 'CPU Wins! 😢';
                        drawWinLine(win);
                        return true;
                    }
                }
                
                if (!board.includes('')) {
                    gameActive = false;
                    document.getElementById('tictactoe-status').textContent = "It's a Tie! 🤝";
                    return true;
                }
                return false;
            }

            function drawWinLine(win) {
                const [a, b, c] = win;
                const startRow = Math.floor(a / 3);
                const startCol = a % 3;
                const endRow = Math.floor(c / 3);
                const endCol = c % 3;
                
                ctx.strokeStyle = '#ff6b9d';
                ctx.lineWidth = 8;
                ctx.beginPath();
                ctx.moveTo(startCol * box + box/2, startRow * box + box/2);
                ctx.lineTo(endCol * box + box/2, endRow * box + box/2);
                ctx.stroke();
            }

            function draw() {
                ctx.fillStyle = '#f0f0f0';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.strokeStyle = '#667eea';
                ctx.lineWidth = 4;
                for (let i = 1; i < 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(i * box, 0);
                    ctx.lineTo(i * box, canvas.height);
                    ctx.stroke();
                    
                    ctx.beginPath();
                    ctx.moveTo(0, i * box);
                    ctx.lineTo(canvas.width, i * box);
                    ctx.stroke();
                }

                ctx.font = '80px "Press Start 2P"';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                for (let i = 0; i < 9; i++) {
                    const row = Math.floor(i / 3);
                    const col = i % 3;
                    const x = col * box + box/2;
                    const y = row * box + box/2;
                    
                    if (board[i] === 'X') {
                        ctx.fillStyle = '#667eea';
                        ctx.fillText('X', x, y);
                    } else if (board[i] === 'O') {
                        ctx.fillStyle = '#ff6b9d';
                        ctx.fillText('O', x, y);
                    }
                }
            }

            window.resetTicTacToe = function() {
                board = ['', '', '', '', '', '', '', '', ''];
                currentPlayer = 'X';
                gameActive = true;
                document.getElementById('tictactoe-status').textContent = 'Your Turn!';
                draw();
            };

            draw();
        }

        // BLOCK BREAKER GAME
        function initBlocks() {
            const canvas = document.getElementById('blocksCanvas');
            const ctx = canvas.getContext('2d');
            
            let paddle = {x: canvas.width/2 - 60, y: canvas.height - 30, width: 120, height: 15, speed: 8};
            let ball = {x: canvas.width/2, y: canvas.height - 50, dx: 4, dy: -4, radius: 8};
            let blocks = [];
            let score = 0;
            let lives = 3;
            let gameStarted = false;
            let gameOver = false;
            let leftPressed = false, rightPressed = false;

            // Create blocks
            const blockRows = 5;
            const blockCols = 8;
            const blockWidth = 65;
            const blockHeight = 25;
            const blockPadding = 10;
            const blockOffsetTop = 60;
            const blockOffsetLeft = 35;
            const colors = ['#ff6b9d', '#ffd93d', '#667eea', '#a8b5ff', '#ff9a76'];

            for (let row = 0; row < blockRows; row++) {
                for (let col = 0; col < blockCols; col++) {
                    blocks.push({
                        x: blockOffsetLeft + col * (blockWidth + blockPadding),
                        y: blockOffsetTop + row * (blockHeight + blockPadding),
                        width: blockWidth,
                        height: blockHeight,
                        color: colors[row],
                        visible: true
                    });
                }
            }

            document.getElementById('blocks-score').textContent = score;
            document.getElementById('blocks-lives').textContent = lives;

            canvas.onclick = () => {
                if (!gameStarted && !gameOver) {
                    gameStarted = true;
                }
            };

            canvas.onmousemove = (e) => {
                if (currentGame !== 'blocks') return;
                const rect = canvas.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                paddle.x = mouseX - paddle.width/2;
                if (paddle.x < 0) paddle.x = 0;
                if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
            };

            document.onkeydown = (e) => {
                if (currentGame !== 'blocks') return;
                if (e.key === 'ArrowLeft') leftPressed = true;
                if (e.key === 'ArrowRight') rightPressed = true;
            };

            document.onkeyup = (e) => {
                if (currentGame !== 'blocks') return;
                if (e.key === 'ArrowLeft') leftPressed = false;
                if (e.key === 'ArrowRight') rightPressed = false;
            };

            function draw() {
                if (currentGame !== 'blocks' || gameOver) return;

                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Draw blocks
                blocks.forEach(block => {
                    if (block.visible) {
                        ctx.fillStyle = block.color;
                        ctx.fillRect(block.x, block.y, block.width, block.height);
                        ctx.strokeStyle = '#fff';
                        ctx.lineWidth = 2;
                        ctx.strokeRect(block.x, block.y, block.width, block.height);
                    }
                });

                // Draw paddle
                ctx.fillStyle = '#667eea';
                ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.strokeRect(paddle.x, paddle.y, paddle.width, paddle.height);

                // Draw ball
                ctx.fillStyle = '#ffd93d';
                ctx.beginPath();
                ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.stroke();

                if (gameStarted) {
                    // Move paddle with keys
                    if (leftPressed && paddle.x > 0) paddle.x -= paddle.speed;
                    if (rightPressed && paddle.x < canvas.width - paddle.width) paddle.x += paddle.speed;

                    // Move ball
                    ball.x += ball.dx;
                    ball.y += ball.dy;

                    // Ball collision with walls
                    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
                        ball.dx *= -1;
                    }
                    if (ball.y - ball.radius < 0) {
                        ball.dy *= -1;
                    }

                    // Ball collision with paddle
                    if (ball.y + ball.radius > paddle.y && 
                        ball.x > paddle.x && 
                        ball.x < paddle.x + paddle.width &&
                        ball.dy > 0) {
                        ball.dy *= -1;
                        // Add angle based on where ball hits paddle
                        const hitPos = (ball.x - paddle.x) / paddle.width;
                        ball.dx = (hitPos - 0.5) * 8;
                    }

                    // Ball collision with blocks
                    blocks.forEach(block => {
                        if (block.visible) {
                            if (ball.x + ball.radius > block.x && 
                                ball.x - ball.radius < block.x + block.width &&
                                ball.y + ball.radius > block.y && 
                                ball.y - ball.radius < block.y + block.height) {
                                ball.dy *= -1;
                                block.visible = false;
                                score += 10;
                                document.getElementById('blocks-score').textContent = score;
                            }
                        }
                    });

                    // Check if all blocks destroyed
                    if (blocks.every(block => !block.visible)) {
                        gameOver = true;
                        showBlocksEnd('You Win! 🎉');
                        return;
                    }

                    // Ball falls below paddle
                    if (ball.y + ball.radius > canvas.height) {
                        lives--;
                        document.getElementById('blocks-lives').textContent = lives;
                        
                        if (lives <= 0) {
                            gameOver = true;
                            showBlocksEnd('Game Over!');
                            return;
                        }
                        
                        // Reset ball position
                        ball.x = canvas.width/2;
                        ball.y = canvas.height - 50;
                        ball.dx = 4;
                        ball.dy = -4;
                        gameStarted = false;
                    }
                } else {
                    // Ball follows paddle before game starts
                    ball.x = paddle.x + paddle.width/2;
                    
                    // Draw "Click to Start" text
                    ctx.fillStyle = '#fff';
                    ctx.font = '20px Fredoka';
                    ctx.textAlign = 'center';
                    ctx.fillText('Click to Launch!', canvas.width/2, canvas.height/2);
                }

                requestAnimationFrame(draw);
            }

            function showBlocksEnd(message) {
                ctx.fillStyle = 'rgba(0,0,0,0.8)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#fff';
                ctx.font = '24px "Press Start 2P"';
                ctx.textAlign = 'center';
                ctx.fillText(message, canvas.width/2, canvas.height/2);
                ctx.font = '18px Fredoka';
                ctx.fillText('Final Score: ' + score, canvas.width/2, canvas.height/2 + 40);
                
                const btn = document.createElement('button');
                btn.textContent = 'Play Again';
                btn.className = 'play-again-btn';
                btn.style.position = 'absolute';
                btn.style.left = '50%';
                btn.style.top = '65%';
                btn.style.transform = 'translate(-50%, -50%)';
                btn.onclick = () => {
                    btn.remove();
                    initBlocks();
                };
                canvas.parentElement.appendChild(btn);
            }

            draw();
        }