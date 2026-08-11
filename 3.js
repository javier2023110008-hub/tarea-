function bmi(peso, altura) {
  if (!Number.isFinite(peso) || !Number.isFinite(altura)) {
    throw new TypeError("bmi: peso y altura deben ser números finitos");
  }
  if (peso <= 0 || altura <= 0) {
    throw new RangeError("bmi: peso y altura deben ser mayores que cero");
  }

  const v = peso / (altura * altura);

  if (v < 18.5) return "Bajo de peso";
  if (v < 25) return "Normal";
  if (v < 30) return "Sobrepeso";
  return "Obeso";
}

console.log(bmi(65, 1.8));
console.log(bmi(72, 1.6));
console.log(bmi(52, 1.75));
console.log(bmi(135, 1.7));

try {
  bmi(70, 0);
} catch (error) {
  console.log(error.message);
}
