function posiciones(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("posiciones: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let pos = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isInteger(arr[i])) {
      throw new TypeError("posiciones: el elemento en la posición " + i + " no es un número entero");
    }
    if (arr[i] % 2 === 0) pos.push(i);
  }
  return pos;
}

console.log(posiciones([1,2,3,4,5,6]));
console.log(posiciones([]));

try {
  posiciones([1, undefined, 3]);
} catch (error) {
  console.log(error.message);
}
