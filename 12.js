const { multiplicar } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function multiplicarArreglo(arr) {
  return multiplicar(arr);
}

console.log(multiplicarArreglo([4,1,2,3]));
console.log(multiplicarArreglo([1,2,3,4,5,6,7,8]));
console.log(multiplicarArreglo([]));
