function min(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("min: se esperaba un arreglo, se recibió " + typeof arr);
  }
  if (arr.length === 0) {
    throw new RangeError("min: el arreglo no puede estar vacío");
  }

  let menor = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("min: el elemento en la posición " + i + " no es un número finito");
    }
    if (arr[i] < menor) menor = arr[i];
  }
  return menor;
}

console.log(min([3,9,6]));
console.log(min([67,35,54,26]));
console.log(min([5,9,2,4,5,7]));

try {
  min([]);
} catch (error) {
  console.log(error.message);
}
