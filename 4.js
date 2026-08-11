function imprimirArreglo() {
  for (let i = 0; i < arguments.length; i++) {
    console.log(arguments[i]);
  }
}

if (typeof require === "undefined" || require.main === module) {
  // código de prueba
  imprimirArreglo(1,"Hola",2,"Mundo");
}

if (typeof module !== "undefined") module.exports = { imprimirArreglo };
