const { contarOcurrencias } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function numAsteriscos(arr) {
  return contarOcurrencias(arr, "*");
}

console.log(numAsteriscos(['', '*', '', '*']));
console.log(numAsteriscos(['*', '*', '*']));
console.log(numAsteriscos([]));
