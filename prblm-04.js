function isSame(arr1, arr2) {
  if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
    return "Invalid";
  }

  if (arr1.length !== arr2.length) {
    return false;
  } else {
    for (let val = 0; val < arr1.length; val++) {
      if (arr1[val] === arr2[val]) {
        return true;
      }
    }
  }
}

const arr1 = [2, 5, 6];
const arr2 = [2, 5, 6];

const result = isSame(arr1, arr2);
console.log(result);
