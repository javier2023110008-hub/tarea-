function terminanConS(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("terminanConS: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let resultado = [];

  for (let i = 0; i < arr.length; i++) {

    let palabra = arr[i];

    if (typeof palabra !== "string") {
      throw new TypeError("terminanConS: el elemento en la posición " + i + " no es un string");
    }

    if (palabra.length > 0) {

      let ultimaLetra = palabra[palabra.length - 1];

      if (ultimaLetra.toLowerCase() === "s") {
        resultado.push(palabra);
      }

    }
  }

  return resultado;
}

console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"]));
console.log(terminanConS(["beta", "delta", "gama"]));
console.log(terminanConS([]));

try {
  terminanConS(["pruebas", null]);
} catch (error) {
  console.log(error.message);
}
