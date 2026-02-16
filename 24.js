function empiezanConA(arr) {
  let resultado = [];

  for (let i = 0; i < arr.length; i++) {
    let palabra = arr[i];

    if (palabra.length > 0) {
      let primeraLetra = palabra.charAt(0).toLowerCase();

      if (primeraLetra === "a") {
        resultado.push(palabra);
      }
    }
  }

  return resultado;
}

console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"]));
console.log(empiezanConA(["beta", "delta", "gama"]));
console.log(empiezanConA([]));
