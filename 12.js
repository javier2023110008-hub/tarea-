function multiplicarArreglo(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("multiplicarArreglo: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let resultado = 1;
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("multiplicarArreglo: el elemento en la posición " + i + " no es un número finito");
    }
    resultado *= arr[i];
  }
  return resultado;
}

console.log(multiplicarArreglo([4,1,2,3]));
console.log(multiplicarArreglo([1,2,3,4,5,6,7,8]));
console.log(multiplicarArreglo([]));

try {
  multiplicarArreglo([4, null, 2]);
} catch (error) {
  console.log(error.message);
}
