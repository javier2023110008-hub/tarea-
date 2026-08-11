function numAsteriscos(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("numAsteriscos: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let cont = 0;
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "string") {
      throw new TypeError("numAsteriscos: el elemento en la posición " + i + " no es un string");
    }
    if (arr[i] === "*") cont++;
  }
  return cont;
}

console.log(numAsteriscos(['', '*', '', '*']));
console.log(numAsteriscos(['*', '*', '*']));
console.log(numAsteriscos([]));

try {
  numAsteriscos(['*', 0]);
} catch (error) {
  console.log(error.message);
}
