function sumarArregloPosiciones(arr, inicio, fin) {
  if (!Array.isArray(arr)) {
    throw new TypeError("sumarArregloPosiciones: se esperaba un arreglo, se recibió " + typeof arr);
  }
  if (!Number.isInteger(inicio) || !Number.isInteger(fin)) {
    throw new TypeError("sumarArregloPosiciones: inicio y fin deben ser números enteros");
  }
  if (inicio < 0 || fin >= arr.length) {
    throw new RangeError("sumarArregloPosiciones: posiciones fuera del rango 0.." + (arr.length - 1));
  }
  if (fin < inicio) {
    throw new RangeError("sumarArregloPosiciones: fin (" + fin + ") no puede ser menor que inicio (" + inicio + ")");
  }

  let suma = 0;
  for (let i = inicio; i <= fin; i++) {
    if (!Number.isFinite(arr[i])) {
      throw new TypeError("sumarArregloPosiciones: el elemento en la posición " + i + " no es un número finito");
    }
    suma += arr[i];
  }
  return suma;
}

console.log(sumarArregloPosiciones([1,2,3], 1, 2));
console.log(sumarArregloPosiciones([1,2,3,4,5,6,7,8,9,10], 3, 6));
console.log(sumarArregloPosiciones([7,8,9], 0, 0));

try {
  sumarArregloPosiciones([1,2,3], 1, 5);
} catch (error) {
  console.log(error.message);
}
