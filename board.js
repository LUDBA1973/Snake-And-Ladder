let ladderstart = [8, 13, 40, 52, 88];
let ladderend = [17, 24, 68, 71, 99];
let snakestart = [19, 32, 54, 62, 94];
let snakeend = [7, 18, 34, 47, 83];

function checkBoard(playernumber, pos) {
    // Check ladders
    for (let i = 0; i < ladderstart.length; i++) {
        if (pos === ladderstart[i]) {
            pos = ladderend[i];
            console.log("Player", playernumber, "moved up to position", pos);
            break;
        }
    }

    // Check snakes
    for (let i = 0; i < snakestart.length; i++) {
        if (pos === snakestart[i]) {
            pos = snakeend[i];
            console.log("Player", playernumber, "moved down to position", pos);
            break;
        }
    }

    return pos;
}

module.exports = {checkBoard};
