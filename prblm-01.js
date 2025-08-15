// pb-------------01
function totalFine(fare) {
  if (typeof fare === "number" && fare > 0) {
    const fine = fare + fare * (20 / 100) + 30;
    return fine;
  } else {
    return "Invalid";
  }
}
let obb = { name: "Germany", foul: 10, cardY: 1, cardR: 1 };
const arr = "65";
const nNum = -99;
const ar = [];
const vNum = 650;
// console.log(totalFine(obb));
// console.log(totalFine(arr));
// console.log(totalFine(nNum));
// console.log(totalFine(ar));
console.log(totalFine(vNum));

// pb---------------002
