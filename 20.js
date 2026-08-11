function password(str) {
  let resultado = "";
  str = str.toLowerCase();

  for (let i = 0; i < str.length; i++) {
    let letra = str[i];

    if (letra === " ") continue;

    switch (letra) {
      case "a":
        resultado += "4";
        break;
      case "e":
        resultado += "3";
        break;
      case "i":
        resultado += "1";
        break;
      case "o":
        resultado += "0";
        break;
      default:
        resultado += letra;
    }
  }

  return resultado;
}

if (typeof require === "undefined" || require.main === module) {
  // código de prueba
  console.log(password("hola")) // "h0l4"
  console.log(password("esta es una prueba")) // "3st43sun4pru3b4"
  console.log(password("")) // ""
}

if (typeof module !== "undefined") module.exports = { password };
