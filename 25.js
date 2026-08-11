const { filtrar, ultimaLetra } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function terminanConS(arr) {
  return filtrar(arr, (palabra) => ultimaLetra(palabra).toLowerCase() === "s");
}

console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"]));
console.log(terminanConS(["beta", "delta", "gama"]));
console.log(terminanConS([]));
