function imprimirArreglo() {
  if (arguments.length === 0) {
    throw new RangeError("imprimirArreglo: se esperaba al menos un argumento");
  }
  for (let i = 0; i < arguments.length; i++) {
    console.log(arguments[i]);
  }
}

// código de prueba
imprimirArreglo(1,"Hola",2,"Mundo");

try {
  imprimirArreglo();
} catch (error) {
  console.log(error.message);
}
