function contrasenaValida(str) {
  return str === "2Fj(jjbFsuj" || str === "eoZiugBf&g9";
}

if (typeof require === "undefined" || require.main === module) {
  console.log(contrasenaValida("2Fj(jjbFsuj"));
  console.log(contrasenaValida("eoZiugBf&g9"));
  console.log(contrasenaValida("hola"));
  console.log(contrasenaValida(""));
}

if (typeof module !== "undefined") module.exports = { contrasenaValida };
