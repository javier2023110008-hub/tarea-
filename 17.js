const { capitalizarPalabra, mapear } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function capitalizar(str) {
  if (str === "") return "";
  return mapear(str.split(" "), capitalizarPalabra).join(" ");
}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("make it real"));
console.log(capitalizar(""));
