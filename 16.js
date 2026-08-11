function capitalizarPrimera(str) {
  if (str === "") return "";
  return str[0].toUpperCase() + str.slice(1);
}

if (typeof require === "undefined" || require.main === module) {
  console.log(capitalizarPrimera("pedro"));
  console.log(capitalizarPrimera("hola mundo"));
  console.log(capitalizarPrimera(""));
}

if (typeof module !== "undefined") module.exports = { capitalizarPrimera };
