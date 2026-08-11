const { rango } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function contarRango(inicio, fin) {
  return rango(inicio + 1, fin - 1).length;
}

console.log(contarRango(1, 9));
console.log(contarRango(1332, 8743));
console.log(contarRango(5, 6));
