const { transformarCaracteres } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

const SUSTITUCIONES = { a: "4", e: "3", i: "1", o: "0" };

function password(str) {
  return transformarCaracteres(str.toLowerCase(), SUSTITUCIONES, (letra) =>
    letra === " " ? "" : letra
  );
}

// código de prueba
console.log(password("hola")) // "h0l4"
console.log(password("esta es una prueba")) // "3st43sun4pru3b4"
console.log(password("")) // ""
