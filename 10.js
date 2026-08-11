function numeroDeCaracteres(str, char) {
  if (typeof str !== "string") {
    throw new TypeError("numeroDeCaracteres: se esperaba un string, se recibió " + typeof str);
  }
  if (typeof char !== "string" || char.length !== 1) {
    throw new TypeError("numeroDeCaracteres: char debe ser un string de un solo carácter");
  }

  let contador = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) contador++;
  }
  return contador;
}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));

try {
  numeroDeCaracteres("Hola Mundo", "");
} catch (error) {
  console.log(error.message);
}
