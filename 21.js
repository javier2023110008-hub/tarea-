function pares(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("pares: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let nuevo = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isInteger(arr[i])) {
      throw new TypeError("pares: el elemento en la posición " + i + " no es un número entero");
    }
    if (arr[i] % 2 === 0) nuevo.push(arr[i]);
  }
  return nuevo;
}

console.log(pares([1,2,3,4,5,6]));
console.log(pares([]));

try {
  pares([1, "2", 3]);
} catch (error) {
  console.log(error.message);
}
