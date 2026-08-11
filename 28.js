function palabrasANumeros(arr) {

  let resultado = [];
  let posicion = 0;

  for (let i = 0; i < arr.length; i++) {

    let palabra = arr[i];

    if (palabra === "cero") {
      resultado[posicion] = 0;

    } else if (palabra === "uno") {
      resultado[posicion] = 1;

    } else if (palabra === "dos") {
      resultado[posicion] = 2;

    } else if (palabra === "tres") {
      resultado[posicion] = 3;

    } else if (palabra === "cuatro") {
      resultado[posicion] = 4;

    } else if (palabra === "cinco") {
      resultado[posicion] = 5;

    } else if (palabra === "seis") {
      resultado[posicion] = 6;

    } else if (palabra === "siete") {
      resultado[posicion] = 7;

    } else if (palabra === "ocho") {
      resultado[posicion] = 8;

    } else if (palabra === "nueve") {
      resultado[posicion] = 9;

    } else {
      resultado[posicion] = -1;
    }

    posicion = posicion + 1;
  }

  return resultado;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(palabrasANumeros(["cero","uno","dos","tres","what?","cuatro"]));
  console.log(palabrasANumeros(["cinco","seis","siete","ocho","nueve"]));
}

if (typeof module !== "undefined") module.exports = { palabrasANumeros };
