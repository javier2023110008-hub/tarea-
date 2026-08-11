function numeroDeAes(str) {
  if (typeof str !== "string") {
    throw new TypeError("numeroDeAes: se esperaba un string, se recibió " + typeof str);
  }

  let contador = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "a") contador++;
  }
  return contador;
}

console.log(numeroDeAes("abracadabra"));
console.log(numeroDeAes("etinol"));
console.log(numeroDeAes(""));

try {
  numeroDeAes(["a", "b"]);
} catch (error) {
  console.log(error.message);
}
