const { mapear, numeroAPalabra } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function numerosAPalabras(arr) {
  return mapear(arr, numeroAPalabra);
}

console.log(numerosAPalabras([0,1,2,3,4]));
console.log(numerosAPalabras([5,6,7,8,9]));
