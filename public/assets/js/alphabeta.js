/**
 * function alphabeta(node, depth, α, β, maximizingPlayer) is
 *     if depth == 0 or node is terminal then
 *         return the heuristic value of node
 *     if maximizingPlayer then
 *         value := −∞
 *         for each child of node do
 *             value := max(value, alphabeta(child, depth − 1, α, β, FALSE))
 *             if value ≥ β then
 *                 break (* β cutoff *)
 *             α := max(α, value)
 *         return value
 *     else
 *         value := +∞
 *         for each child of node do
 *             value := min(value, alphabeta(child, depth − 1, α, β, TRUE))
 *             if value ≤ α then
 *                 break (* α cutoff *)
 *             β := min(β, value)
 *         return value
 *
 * (* Initial call *)
 * alphabeta(origin, depth, −∞, +∞, TRUE)
 *
 */
function alphabeta(board, alpha, beta, maximizingPlayer, depth) {
    if(depth === 0 || isTerminal(board)){
        return { score: evaluate(board), row: -1, col: -1};
    }
    if(maximizingPlayer) {
        let bestValue = -Infinity;
        let bestMove = { row: -1, col: -1, score: -Infinity };
        for(let col = 0; col < COLUMNS; col++){
            let row = getEmptyRowHeight(board, col);
            if (row === -1) continue;

            board[row][col] = 1;
            const result = alphabeta(board, alpha, beta, false, depth - 1);
            board[row][col] = 0;

            if (result.score > bestValue) {
                bestValue = result.score;
                bestMove = { row, col, score: bestValue };
            }

            alpha = Math.max(alpha, bestValue);
            if (alpha >= beta) break; // beta cutoff
        }
        return bestMove;
    }else{
        let bestValue = Infinity;
        let bestMove = { row: -1, col: -1, score: Infinity };

        for (let col = 0; col < COLUMNS; col++) {
            const row = getEmptyRowHeight(board, col);
            if (row === -1) continue;

            board[row][col] = 2;
            const result = alphabeta(board, alpha, beta, true, depth - 1);
            board[row][col] = 0;

            if (result.score < bestValue) {
                bestValue = result.score;
                bestMove = { row, col, score: bestValue };
            }

            beta = Math.min(beta, bestValue);
            if (beta <= alpha) break; // alpha cutoff
        }

        return bestMove;
    }
}

function getEmptyRowHeight(board, col) {
    for (let row = ROWS - 1; row >= 0; row--) {
        if (board[row][col] === 0) return row;
    }
    return -1; // column full
}

function isTerminal(board) {
    if (isWinningMove(board, 1)) return true;
    if (isWinningMove(board, 2)) return true;
    // draw = no empty spaces in top row
    for (let c = 0; c < COLUMNS; c++) {
        if (board[0][c] === 0) return false;
    }
    return true;
}

function isWinningMove(board, player) {
    // Horizontal
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            if (board[r][c] === player &&
                board[r][c+1] === player &&
                board[r][c+2] === player &&
                board[r][c+3] === player) return true;
        }
    }

    // Vertical
    for (let c = 0; c < COLUMNS; c++) {
        for (let r = 0; r <= ROWS - 4; r++) {
            if (board[r][c] === player &&
                board[r+1][c] === player &&
                board[r+2][c] === player &&
                board[r+3][c] === player) return true;
        }
    }

    // Diagonal down-right
    for (let r = 0; r <= ROWS - 4; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            if (board[r][c] === player &&
                board[r+1][c+1] === player &&
                board[r+2][c+2] === player &&
                board[r+3][c+3] === player) return true;
        }
    }

    // Diagonal up-right
    for (let r = 3; r < ROWS; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            if (board[r][c] === player &&
                board[r-1][c+1] === player &&
                board[r-2][c+2] === player &&
                board[r-3][c+3] === player) return true;
        }
    }

    return false;
}


function evaluate(board) {

    // AI wins
    if (isWinningMove(board, 1)) return 100000000;
    // Human wins
    if (isWinningMove(board, 2)) return -100000000;

    let score = 0;

    // 1. CENTER PRIORITY (VERY IMPORTANT IN CONNECT 4)
    const centerCol = Math.floor(COLUMNS / 2);
    let centerCount = 0;
    for (let r = 0; r < ROWS; r++) {
        if (board[r][centerCol] === 1) centerCount++;
    }
    score += centerCount * 6; // strong center weight

    // 2. SCORE WINDOWS OF 4 CELLS
    function scoreWindow(window) {
        const aiCount = window.filter(x => x === 1).length;
        const humanCount = window.filter(x => x === 2).length;
        const emptyCount = window.filter(x => x === 0).length;

        if (aiCount === 4) return 10000;
        if (aiCount === 3 && emptyCount === 1) return 100;
        if (aiCount === 2 && emptyCount === 2) return 10;

        if (humanCount === 3 && emptyCount === 1) return -80;
        if (humanCount === 2 && emptyCount === 2) return -5;

        return 0;
    }

    // HORIZONTAL windows
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            const window = [
                board[r][c], board[r][c+1],
                board[r][c+2], board[r][c+3]
            ];
            score += scoreWindow(window);
        }
    }

    // VERTICAL windows
    for (let c = 0; c < COLUMNS; c++) {
        for (let r = 0; r <= ROWS - 4; r++) {
            const window = [
                board[r][c], board[r+1][c],
                board[r+2][c], board[r+3][c]
            ];
            score += scoreWindow(window);
        }
    }

    // DIAGONAL (down-right)
    for (let r = 0; r <= ROWS - 4; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            const window = [
                board[r][c], board[r+1][c+1],
                board[r+2][c+2], board[r+3][c+3]
            ];
            score += scoreWindow(window);
        }
    }

    // DIAGONAL (up-right)
    for (let r = 3; r < ROWS; r++) {
        for (let c = 0; c <= COLUMNS - 4; c++) {
            const window = [
                board[r][c], board[r-1][c+1],
                board[r-2][c+2], board[r-3][c+3]
            ];
            score += scoreWindow(window);
        }
    }

    return score;
}