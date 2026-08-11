function numeroDeAes(str) {
  let contador = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "a") contador++;
  }
  return contador;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(numeroDeAes("abracadabra"));
  console.log(numeroDeAes("etinol"));
  console.log(numeroDeAes(""));
}

if (typeof module !== "undefined") module.exports = { numeroDeAes };
