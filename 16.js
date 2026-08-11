const { capitalizarPalabra } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function capitalizarPrimera(str) {
  return capitalizarPalabra(str);
}

console.log(capitalizarPrimera("pedro"));
console.log(capitalizarPrimera("hola mundo"));
console.log(capitalizarPrimera(""));
