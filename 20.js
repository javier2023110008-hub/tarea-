function password(str) {
  if (typeof str !== "string") {
    throw new TypeError("password: se esperaba un string, se recibió " + typeof str);
  }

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

// código de prueba
console.log(password("hola")) // "h0l4"
console.log(password("esta es una prueba")) // "3st43sun4pru3b4"
console.log(password("")) // ""

try {
  password(null);
} catch (error) {
  console.log(error.message);
}
