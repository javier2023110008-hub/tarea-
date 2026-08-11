const { filtrar, primeraLetra } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function empiezanConA(arr) {
  return filtrar(arr, (palabra) => primeraLetra(palabra).toLowerCase() === "a");
}

console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"]));
console.log(empiezanConA(["beta", "delta", "gama"]));
console.log(empiezanConA([]));
