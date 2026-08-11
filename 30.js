const { aplanar, contarOcurrencias } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function numAsteriscosMatriz(matriz) {
  return contarOcurrencias(aplanar(matriz), "*");
}

console.log(numAsteriscosMatriz([
  ['*', '', '*'],
  ['', '*', ''],
  ['*', '', '*']
]));
