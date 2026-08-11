const test = require("node:test");
const assert = require("node:assert");

const { imprimirArreglo } = require("../4.js");
const { imprimirMatriz } = require("../26.js");
const { numAsteriscos } = require("../29.js");
const { numAsteriscosMatriz } = require("../30.js");

function capturarConsola(fn) {
  const original = console.log;
  const salida = [];
  console.log = (...args) => salida.push(args.length === 1 ? args[0] : args);
  try {
    fn();
  } finally {
    console.log = original;
  }
  return salida;
}

test.describe("imprimirArreglo (4.js)", () => {
  test("imprime cada argumento recibido en orden", () => {
    const salida = capturarConsola(() => imprimirArreglo(1, "Hola", 2, "Mundo"));
    assert.deepStrictEqual(salida, [1, "Hola", 2, "Mundo"]);
  });

  test("sin argumentos no imprime nada", () => {
    assert.deepStrictEqual(capturarConsola(() => imprimirArreglo()), []);
  });
});

test.describe("imprimirMatriz (26.js)", () => {
  test("imprime los elementos fila por fila", () => {
    const salida = capturarConsola(() =>
      imprimirMatriz([
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ])
    );
    assert.deepStrictEqual(salida, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("matriz vacia o con filas vacias no imprime nada", () => {
    assert.deepStrictEqual(capturarConsola(() => imprimirMatriz([])), []);
    assert.deepStrictEqual(capturarConsola(() => imprimirMatriz([[], []])), []);
  });
});

test.describe("numAsteriscos (29.js)", () => {
  test("cuenta los asteriscos del arreglo", () => {
    assert.strictEqual(numAsteriscos(["", "*", "", "*"]), 2);
    assert.strictEqual(numAsteriscos(["*", "*", "*"]), 3);
  });

  test("arreglo vacio o sin asteriscos devuelve 0", () => {
    assert.strictEqual(numAsteriscos([]), 0);
    assert.strictEqual(numAsteriscos(["", ""]), 0);
  });

  test("solo cuenta el asterisco exacto", () => {
    assert.strictEqual(numAsteriscos(["**", "a*"]), 0);
  });
});

test.describe("numAsteriscosMatriz (30.js)", () => {
  test("cuenta los asteriscos de toda la matriz", () => {
    const matriz = [
      ["*", "", "*"],
      ["", "*", ""],
      ["*", "", "*"],
    ];
    assert.strictEqual(numAsteriscosMatriz(matriz), 5);
  });

  test("matriz vacia o sin asteriscos devuelve 0", () => {
    assert.strictEqual(numAsteriscosMatriz([]), 0);
    assert.strictEqual(numAsteriscosMatriz([["", ""], []]), 0);
  });
});
