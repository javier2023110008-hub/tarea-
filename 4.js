const { mapear } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function imprimirArreglo() {
  mapear(arguments, (valor) => console.log(valor));
}

// código de prueba
imprimirArreglo(1,"Hola",2,"Mundo");
