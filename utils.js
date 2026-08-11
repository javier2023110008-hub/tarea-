// Utilidades compartidas por los ejercicios.
// Funciona con Node (require) y en el navegador (globalThis.Utils).
(function (global) {
  const PALABRAS_NUMEROS = [
    "cero",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
  ];

  function rango(inicio, fin) {
    const res = [];
    for (let i = inicio; i <= fin; i++) {
      res.push(i);
    }
    return res;
  }

  function reducir(coleccion, fn, inicial) {
    let acumulado = inicial;
    for (let i = 0; i < coleccion.length; i++) {
      acumulado = fn(acumulado, coleccion[i], i);
    }
    return acumulado;
  }

  function sumar(coleccion) {
    return reducir(coleccion, (a, b) => a + b, 0);
  }

  function multiplicar(coleccion) {
    return reducir(coleccion, (a, b) => a * b, 1);
  }

  function mapear(coleccion, fn) {
    const res = [];
    for (let i = 0; i < coleccion.length; i++) {
      res.push(fn(coleccion[i], i));
    }
    return res;
  }

  function filtrar(coleccion, condicion) {
    const res = [];
    for (let i = 0; i < coleccion.length; i++) {
      if (condicion(coleccion[i], i)) res.push(coleccion[i]);
    }
    return res;
  }

  function posicionesDonde(coleccion, condicion) {
    const res = [];
    for (let i = 0; i < coleccion.length; i++) {
      if (condicion(coleccion[i], i)) res.push(i);
    }
    return res;
  }

  function contarSi(coleccion, condicion) {
    return reducir(coleccion, (total, valor, i) => (condicion(valor, i) ? total + 1 : total), 0);
  }

  function contarOcurrencias(coleccion, valor) {
    return contarSi(coleccion, (actual) => actual === valor);
  }

  function extremo(coleccion, esMejor) {
    let mejor = coleccion[0];
    for (let i = 1; i < coleccion.length; i++) {
      if (esMejor(coleccion[i], mejor)) mejor = coleccion[i];
    }
    return mejor;
  }

  function mayor(coleccion) {
    return extremo(coleccion, (candidato, actual) => candidato > actual);
  }

  function menor(coleccion) {
    return extremo(coleccion, (candidato, actual) => candidato < actual);
  }

  function recorrerMatriz(matriz, fn) {
    for (let i = 0; i < matriz.length; i++) {
      for (let j = 0; j < matriz[i].length; j++) {
        fn(matriz[i][j], i, j);
      }
    }
  }

  function aplanar(matriz) {
    const res = [];
    recorrerMatriz(matriz, (valor) => res.push(valor));
    return res;
  }

  function primeraLetra(palabra) {
    return palabra.length > 0 ? palabra[0] : "";
  }

  function ultimaLetra(palabra) {
    return palabra.length > 0 ? palabra[palabra.length - 1] : "";
  }

  function capitalizarPalabra(palabra) {
    if (palabra === "") return "";
    return palabra[0].toUpperCase() + palabra.slice(1);
  }

  // Reemplaza cada caracter segun `mapa`; los que no estan en el mapa pasan por
  // `porDefecto` (por omisión se dejan igual; devolver "" los elimina).
  function transformarCaracteres(str, mapa, porDefecto) {
    const respaldo = porDefecto || ((caracter) => caracter);
    let res = "";
    for (let i = 0; i < str.length; i++) {
      const caracter = str[i];
      res += Object.prototype.hasOwnProperty.call(mapa, caracter)
        ? mapa[caracter]
        : respaldo(caracter);
    }
    return res;
  }

  function numeroAPalabra(numero) {
    return PALABRAS_NUMEROS[numero];
  }

  function palabraANumero(palabra) {
    const numero = PALABRAS_NUMEROS.indexOf(palabra);
    return numero;
  }

  const utils = {
    PALABRAS_NUMEROS,
    rango,
    reducir,
    sumar,
    multiplicar,
    mapear,
    filtrar,
    posicionesDonde,
    contarSi,
    contarOcurrencias,
    extremo,
    mayor,
    menor,
    recorrerMatriz,
    aplanar,
    primeraLetra,
    ultimaLetra,
    capitalizarPalabra,
    transformarCaracteres,
    numeroAPalabra,
    palabraANumero,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = utils;
  } else {
    global.Utils = utils;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
