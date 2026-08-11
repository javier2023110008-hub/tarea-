const { posicionesDonde } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function posiciones(arr) {
  return posicionesDonde(arr, (n) => n % 2 === 0);
}

console.log(posiciones([1,2,3,4,5,6]));
console.log(posiciones([]));
