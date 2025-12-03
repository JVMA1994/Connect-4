const CTX = document.getElementById('canvas').getContext('2d');

const canvas = document.getElementById('canvas');

function getX(mouseX) {
    return Math.floor(mouseX / 100) * 100 + 50;
}

function getCol(cellOffset){
    return (cellOffset - 50) / 100;
}

function getRowBasedOnCol(col){
    for(let row = ROWS - 1; row >= 0 ; row--){
        if(board[row][col] === 0){
            return row;
        }
    }
    return -1;
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;


    buttons.forEach(btn => {
        if (mx > btn.x && mx < btn.x + btn.w && my > btn.y && my < btn.y + btn.h) {
            btn.action(btn.vsAi);
        }
    });
});


async function dropDisc(disc, x, row, col, resolve) {

    function animateDisc(timestamp){
        CTX.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

        drawBoard();

        disc.update(x);
        if(disc.y < row * 100 + CELL_HEIGHT / 2){
            requestAnimationFrame(animateDisc);
        }else{
            disc.y = row * 100 + CELL_HEIGHT/ 2 - GRAVITY;
            disc.update(x);
            resolve();
        }
    }
    requestAnimationFrame(animateDisc);
}

function drawBoard(){
    CTX.fillStyle = '#0077b6';
    CTX.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // circles
    let yh = CELL_HEIGHT / 2;
    for(let row = 0 ; row < ROWS ; row++, yh += CELL_HEIGHT){
        let xh = CELL_WIDTH / 2;
        for(let col = 0 ; col < COLUMNS ; col++, xh += CELL_WIDTH){
            if(board[row][col] === 0){
                CTX.globalCompositeOperation = 'destination-out';
            }else{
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
    { text: "2 Player", x: 250, y: 200, w: 200, h: 60, action: startGame, vsAi: false},
    { text: "Vs Computer", x: 250, y: 300, w: 200, h: 60, action: startGame, vsAi: true}
];

function startGame(vsAi = false){
    drawBoard();
    const game = new Game(vsAi);
    if(vsAi){
        canvas.addEventListener("mousedown", async (event) => {
            let player = game.getCurrentPlayer();
            if(player === 2){
                let bestMove = alphabeta(board, -Infinity, Infinity, false, 8);
                let col = bestMove.col;
                let x = col * 100 + 50;
                let row = getRowBasedOnCol(col);
                let disc = new Disc(getColor(player));
                if(row !== -1){
                    await new Promise((resolve) => dropDisc(disc, x, row, col, resolve));
                    board[row][col] = player;
                    game.checkWinner(board, row, col);
                    game.changeTurn();
                }
            }else{
                let disc = new Disc(getColor(player));
                let x = getX(event.offsetX);
                let col = getCol(x);
                let row = getRowBasedOnCol(col);
                if(row !== -1){
                    await new Promise((resolve) => dropDisc(disc, x, row, col, resolve));
                    board[row][col] = player;
                    game.checkWinner(board, row, col);
                    game.changeTurn();
                }
            }
        });
    }else{
        canvas.addEventListener("mousedown", async (event) => {
            let player = game.getCurrentPlayer();
            let disc = new Disc(getColor(player));
            let x = getX(event.offsetX);
            let col = getCol(x);
            let row = getRowBasedOnCol(col);
            if (row !== -1) {
                await new Promise((resolve) => dropDisc(disc, x, row, col, resolve));
                board[row][col] = player;
                game.checkWinner(board, row, col);
                game.changeTurn();
            }
        });
    }
}

function drawMenu() {
    CTX.fillStyle = "#222";
    CTX.fillRect(0, 0, canvas.width, canvas.height);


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
}

drawMenu();

function getColor(index){
    return index === 1 ? 'red' : 'yellow';
}