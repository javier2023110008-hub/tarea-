const { mapear, palabraANumero } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function palabrasANumeros(arr) {
  return mapear(arr, palabraANumero);
}

console.log(palabrasANumeros(["cero","uno","dos","tres","what?","cuatro"]));
console.log(palabrasANumeros(["cinco","seis","siete","ocho","nueve"]));
