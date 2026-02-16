function imprimirArreglo() {
  for (let i = 0; i < arguments.length; i++) {
    console.log(arguments[i]);
  }
}

// código de prueba
imprimirArreglo(1,"Hola",2,"Mundo");
