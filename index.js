const start_button = document.querySelector("button.start_button");
const timer = document.querySelector("h1.timer")
const boxes = document.querySelectorAll(".box .tile")
const win_mes = document.querySelector("p.win_mesage")
let time = 0;
let interval = null;
let running = false;
let board = []
function initBoard() {
    board = [];
    for (let i = 1; i <= 11; i++) board.push(i);
    board.push(0);
    drawboard();
};

function format_time(sec) {
    let m = Math.floor(sec / 60);
    let s = sec % 60;

    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;
    return m + ":" + s;
};

function drawboard() {
    for(let i = 0; i < boxes.length; i++) {
        let box = boxes[i];
        let value = board[i];         
        box.textContent = value === 0 ? "" : value; 
        if(value === 0) box.classList.add("bg-black", "text-black");
        else box.classList.remove("bg-black", "text-black");
    }
};

function getBlankIndex(board) {
    return board.indexOf(0)
};

function getValidMove(blank) {
    const move = [];
    const row = Math.floor(blank/4);
    const col = blank % 4;

    if (row > 0) move.push(blank - 4);
    if (row < 2) move.push(blank + 4);
    if (col > 0) move.push(blank - 1);
    if (col < 3) move.push(blank + 1);

    return move
};

function ShuffleBoard(board,times = 100) {
    for (let i = 0; i < times; i++) {
        let blank = getBlankIndex(board);
        let move = getValidMove(blank);
        let randomMove = move[Math.floor(Math.random() * move.length)];
        [board[blank],board[randomMove]] = [board[randomMove],board[blank]];     
    }
    drawboard();
    return board;
};

function Startgame() {
    running = true;
    start_button.innerText = "Kết Thúc";
    time = 0;
    timer.textContent = "00:00";
    interval = setInterval(() => {
    time++;
    timer.innerText = format_time(time);
    },1000);
    ShuffleBoard(board);
};

function Stopgame() {
    running = false;
    start_button.innerText = "Bắt đầu";
    clearInterval(interval);
    initBoard();
};

function checkWin() {
    for(let i = 0; i < board.length - 1; i++) {
        if (board[i] !== i + 1) {
            return false;
        }
    }
    if (board[board.length - 1] !== 0) return false;

    return true;
};

function moveTile(target) {
    if (!running) 
    return;

    const blank = getBlankIndex(board);
    const move = getValidMove(blank);

    if (move.includes(target)) {
        [board[blank],board[target]] = [board[target],board[blank]]
        drawboard();

        if(checkWin()) {
            clearInterval(interval);
            win_mes.innerText = "YOU WIN!"
            Stopgame;
        }
    }

};
document.addEventListener("keydown", (e) => {
    if (!running) 
        return;

    const blank = getBlankIndex(board);
    let target = null;

    switch(e.key) {
        
        case "ArrowUp":    if (blank - 4 >= 0) target = blank - 4; break;
        case "ArrowDown":  if (blank + 4 < 12) target = blank + 4; break;
        case "ArrowLeft":  if (blank % 4 > 0) target = blank - 1; break;
        case "ArrowRight": if (blank % 4 < 3) target = blank + 1; break;

        
        case "w": case "W": if (blank - 4 >= 0) target = blank - 4; break;
        case "s": case "S": if (blank + 4 < 12) target = blank + 4; break;
        case "a": case "A": if (blank % 4 > 0) target = blank - 1; break;
        case "d": case "D": if (blank % 4 < 3) target = blank + 1; break;
    }

    if (target !== null) {
        moveTile(target);
    }
});

start_button.onclick = function() {
    if (!running) {
        Startgame();
    }
    else {
        Stopgame();
    }
};

initBoard();