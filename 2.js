function calcularImpuestos(edad, ingresos) {
  if (!Number.isFinite(edad) || !Number.isFinite(ingresos)) {
    throw new TypeError("calcularImpuestos: edad e ingresos deben ser números finitos");
  }
  if (edad < 0 || ingresos < 0) {
    throw new RangeError("calcularImpuestos: edad e ingresos no pueden ser negativos");
  }
  if (edad >= 18 && ingresos >= 1000) {
    return ingresos * 0.4;
  }
  return 0;
}

console.log(calcularImpuestos(18, 1000));
console.log(calcularImpuestos(40, 10000));
console.log(calcularImpuestos(17, 5000));
console.log(calcularImpuestos(30, 500));

try {
  calcularImpuestos("40", 10000);
} catch (error) {
  console.log(error.message);
}
