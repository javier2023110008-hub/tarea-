function pares(arr) {
  let nuevo = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) nuevo.push(arr[i]);
  }
  return nuevo;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(pares([1,2,3,4,5,6]));
  console.log(pares([]));
}

if (typeof module !== "undefined") module.exports = { pares };
