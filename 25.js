function terminanConS(arr) {
  let resultado = [];

  for (let i = 0; i < arr.length; i++) {

    let palabra = arr[i];

    if (palabra.length > 0) {

      let ultimaLetra = palabra[palabra.length - 1];

      if (ultimaLetra.toLowerCase() === "s") {
        resultado.push(palabra);
      }

    }
  }

  return resultado;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"]));
  console.log(terminanConS(["beta", "delta", "gama"]));
  console.log(terminanConS([]));
}

if (typeof module !== "undefined") module.exports = { terminanConS };
