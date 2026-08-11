function transcribir(adn) {
  if (typeof adn !== "string") {
    throw new TypeError("transcribir: se esperaba un string, se recibió " + typeof adn);
  }

  const complementos = { G: "C", C: "G", T: "A", A: "U" };
  let arn = "";

  for (let i = 0; i < adn.length; i++) {
    const base = adn[i];
    if (!(base in complementos)) {
      throw new RangeError("transcribir: base inválida '" + base + "' en la posición " + i);
    }
    arn += complementos[base];
  }
  return arn;
}

console.log(transcribir("ACGT"));
console.log(transcribir("ACGTGGTCTTAA"));

try {
  transcribir("ACGX");
} catch (error) {
  console.log(error.message);
}
