const { filtrar } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function pares(arr) {
  return filtrar(arr, (n) => n % 2 === 0);
}

console.log(pares([1,2,3,4,5,6]));
console.log(pares([]));
