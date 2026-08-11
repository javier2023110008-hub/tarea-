function imprimirMatriz(matriz) {
  if (!Array.isArray(matriz)) {
    throw new TypeError("imprimirMatriz: se esperaba un arreglo, se recibió " + typeof matriz);
  }

  for (let i = 0; i < matriz.length; i++) {
    if (!Array.isArray(matriz[i])) {
      throw new TypeError("imprimirMatriz: la fila " + i + " no es un arreglo");
    }
    for (let j = 0; j < matriz[i].length; j++) {
      console.log(matriz[i][j]);
    }
  }
}

imprimirMatriz([
  [1,2,3],
  [4,5,6],
  [7,8,9]
]);

try {
  imprimirMatriz([[1,2,3], 4]);
} catch (error) {
  console.log(error.message);
}
