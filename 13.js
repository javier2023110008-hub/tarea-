function removerCeros(arr) {
  let nuevo = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) nuevo.push(arr[i]);
  }
  return nuevo;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(removerCeros([0,1,0,2,0,3]));
  console.log(removerCeros([9,3,6,4]));
  console.log(removerCeros([0,0,0]));
}

if (typeof module !== "undefined") module.exports = { removerCeros };
