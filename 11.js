function sumarArreglo(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("sumarArreglo: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let suma = 0;
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("sumarArreglo: el elemento en la posición " + i + " no es un número finito");
    }
    suma += arr[i];
  }
  return suma;
}

console.log(sumarArreglo([3, 1, 2]));
console.log(sumarArreglo([1,2,3,4,5,6,7,8,9,10]));
console.log(sumarArreglo([]));

try {
  sumarArreglo([1, "2", 3]);
} catch (error) {
  console.log(error.message);
}
