function capitalizarPrimera(str) {
  if (typeof str !== "string") {
    throw new TypeError("capitalizarPrimera: se esperaba un string, se recibió " + typeof str);
  }
  if (str === "") return "";
  return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalizarPrimera("pedro"));
console.log(capitalizarPrimera("hola mundo"));
console.log(capitalizarPrimera(""));

try {
  capitalizarPrimera(undefined);
} catch (error) {
  console.log(error.message);
}
