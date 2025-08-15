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

const str = false;

const result = onlyCharacter(str);
console.log(result);
