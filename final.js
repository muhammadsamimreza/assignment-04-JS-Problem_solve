function totalFine(fare) {
  if (typeof fare === "number" && fare > 0) {
    const fine = fare + fare * (20 / 100) + 30;
    return fine;
  } else {
    return "Invalid";
  }
}

function onlyCharacter(str) {
  let newStr = "";
  if (typeof str === "string") {
    for (let word of str) {
      if (word !== " ") {
        newStr = newStr + word;
      }
    }
  } else {
    return "Invalid";
  }
  const upCaseStr = newStr.toUpperCase();
  return upCaseStr;
}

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


function isSame(arr1, arr2) {
  if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
    return "Invalid";
  }

  if (arr1.length !== arr2.length) {
    return false;
  } else {
    for (let val = 0; val < arr1.length; val++) {
      if (arr1[val] !== arr2[val]) {
        return false;
      }
    }
    return true;
  }
}


function  resultReport( marks ){
  if (Array.isArray(marks) !== true) {
    return "Invalid";
  }

  const arrSize = marks.length;
  let totalNum = 0;
  let pass = 0;
  let fail = 0;

  for (let num of marks) {
    totalNum += num;
    if (num >= 40) {
      pass++;
    } else {
      fail++;
    }
  }

  let avgNum;
  if (totalNum > 0) {
    avgNum = totalNum / arrSize;
  } else {
    avgNum = 0;
  }

  const avgNumRound = Math.round(avgNum);
  const allInfoObj = { finalScore: avgNumRound, pass: pass, fail: fail };
  return allInfoObj;
}
