function contarRango(inicio, fin) {
  if (!Number.isInteger(inicio) || !Number.isInteger(fin)) {
    throw new TypeError("contarRango: inicio y fin deben ser números enteros");
  }
  if (fin < inicio) {
    throw new RangeError("contarRango: fin (" + fin + ") no puede ser menor que inicio (" + inicio + ")");
  }

  let contador = 0;
  for (let i = inicio + 1; i < fin; i++) {
    contador++;
  }
  return contador;
}

console.log(contarRango(1, 9));
console.log(contarRango(1332, 8743));
console.log(contarRango(5, 6));

try {
  contarRango(9, 1);
} catch (error) {
  console.log(error.message);
}
