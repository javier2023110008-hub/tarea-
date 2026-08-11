function removerCeros(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("removerCeros: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let nuevo = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) nuevo.push(arr[i]);
  }
  return nuevo;
}

console.log(removerCeros([0,1,0,2,0,3]));
console.log(removerCeros([9,3,6,4]));
console.log(removerCeros([0,0,0]));

try {
  removerCeros("0,1,0");
} catch (error) {
  console.log(error.message);
}
