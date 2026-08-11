function numAsteriscosMatriz(matriz) {
  let cont = 0;
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] === "*") cont++;
    }
  }
  return cont;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(numAsteriscosMatriz([
    ['*', '', '*'],
    ['', '*', ''],
    ['*', '', '*']
  ]));
}

if (typeof module !== "undefined") module.exports = { numAsteriscosMatriz };
