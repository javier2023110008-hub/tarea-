function empiezanConA(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("empiezanConA: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let resultado = [];

  for (let i = 0; i < arr.length; i++) {
    let palabra = arr[i];

    if (typeof palabra !== "string") {
      throw new TypeError("empiezanConA: el elemento en la posición " + i + " no es un string");
    }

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

try {
  empiezanConA(["alfa", 7]);
} catch (error) {
  console.log(error.message);
}
