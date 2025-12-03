const SCREEN_WIDTH = 700;
const SCREEN_HEIGHT = 600;
const ROWS = 6;
const COLUMNS = 7;
const DISC_RADIUS = 40;
const GRAVITY = 10;
const CELL_WIDTH = SCREEN_WIDTH / COLUMNS;
const CELL_HEIGHT = SCREEN_HEIGHT / ROWS;
const POSITION_WEIGHT = [
    [3, 4, 5, 7, 5, 4, 3],
    [4, 6, 8, 10, 8, 6, 4],
    [5, 7, 11, 13, 11, 7, 5],
    [5, 7, 11, 13, 11, 7, 5],
    [4, 6, 8, 10, 8, 6, 4],
    [3, 4, 5, 7, 5, 4, 3]
];
let board = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));


