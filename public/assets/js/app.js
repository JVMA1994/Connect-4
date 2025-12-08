const CTX = document.getElementById('canvas').getContext('2d');

const canvas = document.getElementById('canvas');

function getX(mouseX) {
    return Math.floor(mouseX / 100) * 100 + 50;
}

function getCol(cellOffset) {
    return (cellOffset - 50) / 100;
}

function getRowBasedOnCol(col) {
    for (let row = ROWS - 1; row >= 0; row--) {
        if (board[row][col] === 0) {
            return row;
        }
    }
    return -1;
}


function getColor(index) {
    return index === 1 ? 'red' : 'yellow';
}

async function startGame(vsAi = false) {
    board = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));
    drawBoard();
    const game = new Game();

    // ensure no stale listeners
    canvas.removeEventListener("mousedown", handleHumanMove);
    canvas.removeEventListener("click", onMenuClick);

    // ----------------------------
    // Helper 1: place disc
    // ----------------------------
    async function placeDisc(player, row, col) {
        const x = col * CELL_WIDTH + 50;
        const disc = new Disc(getColor(player));

        await new Promise(resolve => dropDisc(disc, x, row, col, resolve));
        board[row][col] = player;
    }

    // ----------------------------
    // Helper 2: AI move
    // ----------------------------
    async function playAIMove() {
        const bestMove = alphabeta(board, -Infinity, Infinity, true, 8);
        const col = bestMove.col;
        const row = getRowBasedOnCol(col);
        const player = game.getCurrentPlayer();
        await placeDisc(player, row, col);
        return {row, col};
    }

    // ----------------------------
    // Helper 3: End game handler
    // (can reference handleHumanMove!)
    // ----------------------------
    function handleGameEnd(row, col) {
        const result = game.checkWinner(board, row, col);
        if (result.result) {
            drawRestartMenu(result.winner);
            canvas.removeEventListener("mousedown", handleHumanMove);
            canvas.addEventListener("click", onRestartClick);
            return true;
        }
        return false;
    }

    // ----------------------------
    // Helper 4: Human click handler
    // ----------------------------
    async function handleHumanMove(event) {
        if (game.isGameOver) return;

        const player = game.getCurrentPlayer();
        const col = getCol(getX(event.offsetX));
        const row = getRowBasedOnCol(col);
        if (row === -1) return;

        await placeDisc(player, row, col);

        if (handleGameEnd(row, col)) return;

        game.changeTurn();

        // AI turn
        if (vsAi && game.getCurrentPlayer() === 1) {
            let moveAI = await playAIMove();
            if (handleGameEnd(moveAI.row, moveAI.col)) return;
            game.changeTurn();
        }
    }

    // ----------------------------
    // Start AI if AI goes first
    // ----------------------------
    if (vsAi && game.getCurrentPlayer() === 1) {
        await playAIMove();
        game.changeTurn();
    }

    // add main listener
    canvas.addEventListener("mousedown", handleHumanMove);
}

// ----------------------------
// UI Components
// ----------------------------

function drawBoard() {
    CTX.fillStyle = '#0077b6';
    CTX.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // circles
    let yh = CELL_HEIGHT / 2;
    for (let row = 0; row < ROWS; row++, yh += CELL_HEIGHT) {
        let xh = CELL_WIDTH / 2;
        for (let col = 0; col < COLUMNS; col++, xh += CELL_WIDTH) {
            if (board[row][col] === 0) {
                CTX.globalCompositeOperation = 'destination-out';
            } else {
                CTX.globalCompositeOperation = 'source-over';
                CTX.fillStyle = getColor(board[row][col]);
            }
            CTX.beginPath();
            CTX.arc(xh, yh, DISC_RADIUS, 0, Math.PI * 2);
            CTX.fill();
        }
    }
}

const buttons = [
    {text: "2 Player", x: 250, y: 200, w: 200, h: 60, action: startGame, vsAi: false},
    {text: "Vs Computer", x: 250, y: 300, w: 200, h: 60, action: startGame, vsAi: true}
];

function drawMenu() {
    CTX.fillStyle = "#222";
    CTX.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);


    CTX.fillStyle = "white";
    CTX.font = "48px Arial";
    CTX.fillText("Connect Four", 200, 120);


    buttons.forEach(btn => {
        CTX.fillStyle = "#ffcc00";
        CTX.fillRect(btn.x, btn.y, btn.w, btn.h);


        CTX.fillStyle = "#000";
        CTX.font = "24px Arial";
        CTX.fillText(btn.text, btn.x + 30, btn.y + 38);
    });
    canvas.addEventListener("click", onMenuClick);
}



function onMenuClick(e) {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;


    buttons.forEach(btn => {
        if (mx > btn.x && mx < btn.x + btn.w && my > btn.y && my < btn.y + btn.h) {
            btn.action(btn.vsAi);
        }
    });
}

async function dropDisc(disc, x, row, col, resolve) {

    function animateDisc(timestamp) {
        CTX.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

        drawBoard();

        disc.update(x);
        if (disc.y < row * 100 + CELL_HEIGHT / 2) {
            requestAnimationFrame(animateDisc);
        } else {
            disc.y = row * 100 + CELL_HEIGHT / 2 - GRAVITY;
            disc.update(x);
            resolve();
        }
    }

    requestAnimationFrame(animateDisc);
}

const restartBtn = {
    x: SCREEN_WIDTH / 2 - 100,
    y: 300,
    w: 200,
    h: 60,
    text: "Restart"
};

function drawRestartMenu(winner) {
    CTX.fillStyle = 'rgba(220, 220, 220, 0.5)';
    CTX.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // Title
    CTX.fillStyle = "black";
    CTX.font = "48px Arial";
    CTX.fillText("Game Over", 220, 120);

    // Winner Text
    CTX.fillStyle = "black";
    CTX.font = "36px Arial";

    if (winner === 1) {
        CTX.fillText("Player 1 Wins!", 240, 200);
    } else if (winner === 2) {
        CTX.fillText("Player 2 Wins!", 240, 200);
    } else {
        CTX.fillText("It's a Draw!", 260, 200);
    }

    // Draw Button
    CTX.fillStyle = "#ffcc00";
    CTX.fillRect(restartBtn.x, restartBtn.y, restartBtn.w, restartBtn.h);

    CTX.fillStyle = "#000";
    CTX.font = "28px Arial";
    CTX.fillText("Restart", restartBtn.x + 45, restartBtn.y + 40);
}

function onRestartClick(e) {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (mx > restartBtn.x && mx < restartBtn.x + restartBtn.w && my > restartBtn.y && my < restartBtn.y + restartBtn.h) {
        drawMenu();
        canvas.removeEventListener("click", onRestartClick);
    }

}

drawMenu();


