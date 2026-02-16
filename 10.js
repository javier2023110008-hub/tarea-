function numeroDeCaracteres(str, char) {
  let contador = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) contador++;
  }
  return contador;
}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));
