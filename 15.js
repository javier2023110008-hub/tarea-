const { transformarCaracteres } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

const COMPLEMENTOS_ARN = { G: "C", C: "G", T: "A", A: "U" };

function transcribir(adn) {
  return transformarCaracteres(adn, COMPLEMENTOS_ARN, () => "");
}

console.log(transcribir("ACGT"));
console.log(transcribir("ACGTGGTCTTAA"));
