const { contarOcurrencias } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function numeroDeCaracteres(str, char) {
  return contarOcurrencias(str, char);
}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));
