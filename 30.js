function numAsteriscosMatriz(matriz) {
  if (!Array.isArray(matriz)) {
    throw new TypeError("numAsteriscosMatriz: se esperaba un arreglo, se recibió " + typeof matriz);
  }

  let cont = 0;
  for (let i = 0; i < matriz.length; i++) {
    if (!Array.isArray(matriz[i])) {
      throw new TypeError("numAsteriscosMatriz: la fila " + i + " no es un arreglo");
    }
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] === "*") cont++;
    }
  }
  return cont;
}

console.log(numAsteriscosMatriz([
  ['*', '', '*'],
  ['', '*', ''],
  ['*', '', '*']
]));

try {
  numAsteriscosMatriz([['*'], '*']);
} catch (error) {
  console.log(error.message);
}
