const prompt = require("prompt-sync")();
const { playTurn } = require("./player");

function showStatus(playernumber, pos) {
    console.log("Player", playernumber, "is at position", pos);
}

let play = "";
while (play !== "no") {
    let number = Number(prompt("Enter number of players: "));
    if (isNaN(number) || number <= 0) {
        console.log("No players to play the game");
    } else {
        console.log("Game starts with", number, "players");
        let playerpositions = [];
        for (let i = 0; i < number; i++) {
            playerpositions.push(0);
        }
        let dieCount = 0;
        let player = 0;
        let winner = null;
        while (winner === null) {
            dieCount++;
            const playernumber = player + 1;
            let oldPos = playerpositions[player];

            // Play turn and print position directly
            playerpositions[player] = playTurn(playernumber, oldPos);
            showStatus(playernumber, playerpositions[player]);

            if (playerpositions[player] === 100) {
                winner = playernumber;
                break;
            }
            let stepsMoved = playerpositions[player] - oldPos;
            if ((oldPos === 0 && playerpositions[player] === 1) || stepsMoved === 6) {
                console.log("Player", playernumber, "gets another turn!");
                continue;
            }
            player = (player + 1) % number;
        }
        console.log("Total die rolls:", dieCount);
        console.log("game over");
        if (winner) {
            console.log("Player", winner, "reached position 100 and won the game!");
        }
        play = prompt("Do you want to play again? (yes/no): ").toLowerCase();
    }
}
