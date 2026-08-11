function numAsteriscos(arr) {
  let cont = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === "*") cont++;
  }
  return cont;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(numAsteriscos(['', '*', '', '*']));
  console.log(numAsteriscos(['*', '*', '*']));
  console.log(numAsteriscos([]));
}

if (typeof module !== "undefined") module.exports = { numAsteriscos };
