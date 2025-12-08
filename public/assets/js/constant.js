const SCREEN_WIDTH = 700;
const SCREEN_HEIGHT = 600;
const ROWS = 6;
const COLUMNS = 7;
const DISC_RADIUS = 40;
const GRAVITY = 10;
const CELL_WIDTH = SCREEN_WIDTH / COLUMNS;
const CELL_HEIGHT = SCREEN_HEIGHT / ROWS;
let board = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));


