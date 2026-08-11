const { sumar } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function sumarArregloPosiciones(arr, inicio, fin) {
  return sumar(arr.slice(inicio, fin + 1));
}

console.log(sumarArregloPosiciones([1,2,3], 1, 2));
console.log(sumarArregloPosiciones([1,2,3,4,5,6,7,8,9,10], 3, 6));
console.log(sumarArregloPosiciones([7,8,9], 0, 0));
