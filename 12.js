function multiplicarArreglo(arr) {
  let resultado = 1;
  for (let i = 0; i < arr.length; i++) {
    resultado *= arr[i];
  }
  return resultado;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(multiplicarArreglo([4,1,2,3]));
  console.log(multiplicarArreglo([1,2,3,4,5,6,7,8]));
  console.log(multiplicarArreglo([]));
}

if (typeof module !== "undefined") module.exports = { multiplicarArreglo };
