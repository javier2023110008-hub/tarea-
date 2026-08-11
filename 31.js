function distancia(a, b) {
  if (typeof a !== "string" || typeof b !== "string") {
    throw new TypeError("distancia: se esperaban dos strings");
  }

  let contador = 0;
  let longitud;

  if (a.length > b.length) {
    longitud = a.length;
  } else {
    longitud = b.length;
  }

  for (let i = 0; i < longitud; i++) {

    if (a[i] !== b[i]) {
      contador = contador + 1;
    }

  }

  return contador;
}

console.log(distancia("hola", "hola"));
console.log(distancia("sol", "tol"));
console.log(distancia("carro", "correr"));

try {
  distancia("hola", 123);
} catch (error) {
  console.log(error.message);
}
