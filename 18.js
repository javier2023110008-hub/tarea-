function max(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("max: se esperaba un arreglo, se recibió " + typeof arr);
  }
  if (arr.length === 0) {
    throw new RangeError("max: el arreglo no puede estar vacío");
  }

  let mayor = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("max: el elemento en la posición " + i + " no es un número finito");
    }
    if (arr[i] > mayor) mayor = arr[i];
  }
  return mayor;
}

console.log(max([3,9,6]));
console.log(max([67,35,54,26]));
console.log(max([5,9,2,4,5,7]));

try {
  max([]);
} catch (error) {
  console.log(error.message);
}
