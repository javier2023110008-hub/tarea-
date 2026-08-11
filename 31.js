const { contarSi, mayor, rango } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function distancia(a, b) {
  const longitud = mayor([a.length, b.length]);
  return contarSi(rango(0, longitud - 1), (i) => a[i] !== b[i]);
}

console.log(distancia("hola", "hola"));
console.log(distancia("sol", "tol"));
console.log(distancia("carro", "correr"));
