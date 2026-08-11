const test = require("node:test");
const assert = require("node:assert");

const { contarRango } = require("../7.js");
const { sumarRango } = require("../8.js");
const { numeroDeAes } = require("../9.js");
const { numeroDeCaracteres } = require("../10.js");

test.describe("contarRango (7.js)", () => {
  test("cuenta los numeros estrictamente entre inicio y fin", () => {
    assert.strictEqual(contarRango(1, 9), 7);
    assert.strictEqual(contarRango(1332, 8743), 7410);
  });

  test("devuelve 0 cuando no hay numeros intermedios", () => {
    assert.strictEqual(contarRango(5, 6), 0);
    assert.strictEqual(contarRango(5, 5), 0);
    assert.strictEqual(contarRango(9, 1), 0);
  });
});

test.describe("sumarRango (8.js)", () => {
  test("suma inicio y fin incluidos", () => {
    assert.strictEqual(sumarRango(0, 10), 55);
    assert.strictEqual(sumarRango(12, 14), 39);
  });

  test("un solo numero se suma a si mismo", () => {
    assert.strictEqual(sumarRango(5, 5), 5);
  });

  test("rango invertido suma 0", () => {
    assert.strictEqual(sumarRango(10, 1), 0);
  });

  test("acepta numeros negativos", () => {
    assert.strictEqual(sumarRango(-3, 3), 0);
  });
});

test.describe("numeroDeAes (9.js)", () => {
  test("cuenta las letras a minusculas", () => {
    assert.strictEqual(numeroDeAes("abracadabra"), 5);
  });

  test("devuelve 0 si no hay aes o la cadena esta vacia", () => {
    assert.strictEqual(numeroDeAes("etinol"), 0);
    assert.strictEqual(numeroDeAes(""), 0);
  });

  test("distingue mayusculas de minusculas", () => {
    assert.strictEqual(numeroDeAes("AAaa"), 2);
  });
});

test.describe("numeroDeCaracteres (10.js)", () => {
  test("cuenta las apariciones del caracter", () => {
    assert.strictEqual(numeroDeCaracteres("Hola Mundo", "o"), 2);
    assert.strictEqual(numeroDeCaracteres("eeee", "e"), 4);
  });

  test("es sensible a mayusculas", () => {
    assert.strictEqual(numeroDeCaracteres("MMMMM", "m"), 0);
    assert.strictEqual(numeroDeCaracteres("MMMMM", "M"), 5);
  });

  test("cadena vacia o caracter ausente devuelve 0", () => {
    assert.strictEqual(numeroDeCaracteres("", "a"), 0);
    assert.strictEqual(numeroDeCaracteres("abc", "z"), 0);
  });
});
