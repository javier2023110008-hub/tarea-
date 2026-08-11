const { recorrerMatriz } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function imprimirMatriz(matriz) {
  recorrerMatriz(matriz, (valor) => console.log(valor));
}

imprimirMatriz([
  [1,2,3],
  [4,5,6],
  [7,8,9]
]);
