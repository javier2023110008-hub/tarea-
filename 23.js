function duplicar(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("duplicar: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let nuevo = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("duplicar: el elemento en la posición " + i + " no es un número finito");
    }
    nuevo.push(arr[i] * 2);
  }
  return nuevo;
}

console.log(duplicar([1,2,3]));
console.log(duplicar([]));

try {
  duplicar([1, "dos", 3]);
} catch (error) {
  console.log(error.message);
}
