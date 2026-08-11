const { contarOcurrencias } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function numeroDeAes(str) {
  return contarOcurrencias(str, "a");
}

console.log(numeroDeAes("abracadabra"));
console.log(numeroDeAes("etinol"));
console.log(numeroDeAes(""));
