function distancia(a, b) {

  let contador = 0;
  let longitud;

  if (a.length > b.length) {
    longitud = a.length;
  } else {
    longitud = b.length;
  }

  for (let i = 0; i < longitud; i++) {

    if (a[i] !== b[i]) {
      contador = contador + 1;
    }

  }

  return contador;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(distancia("hola", "hola"));
  console.log(distancia("sol", "tol"));
  console.log(distancia("carro", "correr"));
}

if (typeof module !== "undefined") module.exports = { distancia };
