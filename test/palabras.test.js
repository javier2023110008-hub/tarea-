const test = require("node:test");
const assert = require("node:assert");

const { empiezanConA } = require("../24.js");
const { terminanConS } = require("../25.js");
const { numerosAPalabras } = require("../27.js");
const { palabrasANumeros } = require("../28.js");

test.describe("empiezanConA (24.js)", () => {
  test("filtra las palabras que empiezan con a sin importar mayusculas", () => {
    assert.deepStrictEqual(
      empiezanConA(["beta", "alfa", "Arbol", "gama"]),
      ["alfa", "Arbol"]
    );
  });

  test("sin coincidencias o vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(empiezanConA(["beta", "delta", "gama"]), []);
    assert.deepStrictEqual(empiezanConA([]), []);
  });

  test("ignora las cadenas vacias", () => {
    assert.deepStrictEqual(empiezanConA(["", "ave"]), ["ave"]);
  });
});

test.describe("terminanConS (25.js)", () => {
  test("filtra las palabras que terminan en s", () => {
    assert.deepStrictEqual(
      terminanConS(["pruebas", "arroz", "árbol", "tokens"]),
      ["pruebas", "tokens"]
    );
  });

  test("acepta S mayuscula", () => {
    assert.deepStrictEqual(terminanConS(["MAS"]), ["MAS"]);
  });

  test("sin coincidencias o vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(terminanConS(["beta", "delta", "gama"]), []);
    assert.deepStrictEqual(terminanConS([]), []);
  });

  test("ignora las cadenas vacias", () => {
    assert.deepStrictEqual(terminanConS(["", "mas"]), ["mas"]);
  });
});

test.describe("numerosAPalabras (27.js)", () => {
  test("traduce los digitos a palabras", () => {
    assert.deepStrictEqual(
      numerosAPalabras([0, 1, 2, 3, 4]),
      ["cero", "uno", "dos", "tres", "cuatro"]
    );
    assert.deepStrictEqual(
      numerosAPalabras([5, 6, 7, 8, 9]),
      ["cinco", "seis", "siete", "ocho", "nueve"]
    );
  });

  test("arreglo vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(numerosAPalabras([]), []);
  });

  test("un numero fuera del rango 0-9 devuelve undefined", () => {
    assert.deepStrictEqual(numerosAPalabras([10]), [undefined]);
  });
});

test.describe("palabrasANumeros (28.js)", () => {
  test("traduce las palabras a digitos", () => {
    assert.deepStrictEqual(
      palabrasANumeros(["cinco", "seis", "siete", "ocho", "nueve"]),
      [5, 6, 7, 8, 9]
    );
    assert.deepStrictEqual(
      palabrasANumeros(["cero", "uno", "dos", "tres", "cuatro"]),
      [0, 1, 2, 3, 4]
    );
  });

  test("una palabra desconocida se traduce a -1", () => {
    assert.deepStrictEqual(
      palabrasANumeros(["cero", "uno", "dos", "tres", "what?", "cuatro"]),
      [0, 1, 2, 3, -1, 4]
    );
  });

  test("arreglo vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(palabrasANumeros([]), []);
  });
});
