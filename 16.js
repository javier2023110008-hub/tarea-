function capitalizarPrimera(str) {
  if (str === "") return "";
  return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalizarPrimera("pedro"));
console.log(capitalizarPrimera("hola mundo"));
console.log(capitalizarPrimera(""));
