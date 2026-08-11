function contrasenaValida(str) {
  if (typeof str !== "string") {
    throw new TypeError("contrasenaValida: se esperaba un string, se recibió " + typeof str);
  }
  return str === "2Fj(jjbFsuj" || str === "eoZiugBf&g9";
}

console.log(contrasenaValida("2Fj(jjbFsuj"));
console.log(contrasenaValida("eoZiugBf&g9"));
console.log(contrasenaValida("hola"));
console.log(contrasenaValida(""));

try {
  contrasenaValida(null);
} catch (error) {
  console.log(error.message);
}
