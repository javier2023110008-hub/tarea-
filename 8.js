function sumarRango(inicio, fin) {
  if (!Number.isInteger(inicio) || !Number.isInteger(fin)) {
    throw new TypeError("sumarRango: inicio y fin deben ser números enteros");
  }
  if (fin < inicio) {
    throw new RangeError("sumarRango: fin (" + fin + ") no puede ser menor que inicio (" + inicio + ")");
  }

  let suma = 0;
  for (let i = inicio; i <= fin; i++) {
    suma += i;
  }
  return suma;
}

console.log(sumarRango(0, 10));
console.log(sumarRango(12, 14));
console.log(sumarRango(5, 5));

try {
  sumarRango(14, 12);
} catch (error) {
  console.log(error.message);
}
