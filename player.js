const { checkBoard } = require("./board");

function playTurn(playernumber, pos) {
    const die = Math.floor(Math.random() * 6) + 1;
    console.log("Player", playernumber, "turn", "die roll:", die);

    if (pos === 0) {
        if (die === 1) {
            pos = 1;
            console.log("Player", playernumber, "got 1 and moved to position 1");
        } else {
            console.log("Player", playernumber, "needs to roll 1 to start, position remains same", pos);
        }
        return pos;
    }

    let lastPosition = pos;
    pos += die;
    console.log("Player", playernumber, "moved to position", pos);

    if (pos < 0) {
        pos = 0;
        console.log("Cant go below 0, reset to:", pos);
    }
    if (pos > 100) {
        pos = lastPosition;
        console.log("Cant go above 100, reset to:", pos);
    }

    // Check snakes and ladders
    pos = checkBoard(playernumber, pos);

    return pos;
}

module.exports = {playTurn};
