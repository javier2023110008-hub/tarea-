const { filtrar } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function removerCeros(arr) {
  return filtrar(arr, (n) => n !== 0);
}

console.log(removerCeros([0,1,0,2,0,3]));
console.log(removerCeros([9,3,6,4]));
console.log(removerCeros([0,0,0]));
