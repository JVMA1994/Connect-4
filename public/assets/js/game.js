class Game{

    constructor() {
        this.currentPlayer = 1;
    }

    getCurrentPlayer(){
        return this.currentPlayer;
    }

    changeTurn(){
        this.currentPlayer === 1 ? this.currentPlayer = 2 : this.currentPlayer = 1;
    }

    checkWinner(board, currentRow, currentCol){
        function checkLeftDiagonal(board, row, col, color){
            let topCount = check(board, row - 1, col - 1, color, -1, -1);
            let bottomCount =  check(board, row + 1, col + 1, color, 1, 1);
            return topCount + bottomCount + 1;
        }

        function checkRightDiagonal(board, row, col, color){
            let topCount = check(board, row - 1, col + 1, color, -1, 1);
            let bottomCount =  check(board, row + 1, col - 1, color, 1, -1);
            return topCount + bottomCount + 1;
        }

        function checkVertical(board, row, col, color){
            let topCount = check(board, row - 1, col, color, -1, 0);
            let bottomCount =  check(board, row + 1, col, color, 1, 0);
            return topCount + bottomCount + 1;
        }

        function checkHorizontal(board, row, col, color){
            let leftCount = check(board, row, col - 1, color, 0, -1);
            let rightCount = check(board, row, col + 1, color, 0, 1);
            return leftCount + rightCount + 1 //self;
        }

        function check(board, row, col, color, rowDir, colDir){
            if(col < 0 || row < 0 || row > ROWS - 1 || col > COLUMNS - 1 || board[row][col] !== color)
                return 0;
            return 1 + check(board, row + rowDir, col + colDir, color, rowDir, colDir);
        }

        let horizontalCount = checkHorizontal(board, currentRow, currentCol, board[currentRow][currentCol]);
        if(horizontalCount >= 4){
            return {
                result: true,
                winner: board[currentRow][currentCol]
            };
        }
        let verticalCount = checkVertical(board, currentRow, currentCol, board[currentRow][currentCol]);
        if(verticalCount >= 4){
            return {
                result: true,
                winner: board[currentRow][currentCol]
            };
        }
        let leftDiagonal = checkLeftDiagonal(board, currentRow, currentCol, board[currentRow][currentCol]);
        if(leftDiagonal >= 4){
            return {
                result: true,
                winner: board[currentRow][currentCol]
            };
        }
        let rightDiagonal = checkRightDiagonal(board, currentRow, currentCol, board[currentRow][currentCol]);
        if(rightDiagonal >= 4){
            return {
                result: true,
                winner: board[currentRow][currentCol]
            };
        }
        return {
            result: false,
            winner: -1
        };
    }
}

