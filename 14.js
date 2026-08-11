function sumarArregloPosiciones(arr, inicio, fin) {
  let suma = 0;
  for (let i = inicio; i <= fin; i++) {
    suma += arr[i];
  }
  return suma;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(sumarArregloPosiciones([1,2,3], 1, 2));
  console.log(sumarArregloPosiciones([1,2,3,4,5,6,7,8,9,10], 3, 6));
  console.log(sumarArregloPosiciones([7,8,9], 0, 0));
}

if (typeof module !== "undefined") module.exports = { sumarArregloPosiciones };
