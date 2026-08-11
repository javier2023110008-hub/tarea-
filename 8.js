const { rango, sumar } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function sumarRango(inicio, fin) {
  return sumar(rango(inicio, fin));
}

console.log(sumarRango(0, 10));
console.log(sumarRango(12, 14));
console.log(sumarRango(5, 5));
