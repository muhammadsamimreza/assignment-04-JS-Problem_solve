function bestTeam(player1, player2) {
  if (typeof player1 === "object" && typeof player2 === "object") {
    const summeryP1 = player1["foul"] + player1["cardY"] + player1["cardR"];
    const summeryP2 = player2["foul"] + player2["cardY"] + player2["cardR"];

    if (summeryP1 > summeryP2) {
      return player2["name"];
    } else if (summeryP1 === summeryP2) {
      return "Tie";
    } else {
      return player1["name"];
    }
  } else {
    return "Invalid";
  }
}

const player1 = { name: "Germany", foul: 10, cardY: 1, cardR: 1 };
const player2 = { name: "France", foul: 10, cardY: 2, cardR: 1 };

const result = bestTeam(player1, player2);

console.log(result);
