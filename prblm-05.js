function resultReport(marks) {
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

const numberSheet = resultReport([99]);

console.log(typeof numberSheet);
