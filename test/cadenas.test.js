const test = require("node:test");
const assert = require("node:assert");

const { transcribir } = require("../15.js");
const { capitalizarPrimera } = require("../16.js");
const { capitalizar } = require("../17.js");
const { password } = require("../20.js");
const { distancia } = require("../31.js");

test.describe("transcribir (15.js)", () => {
  test("convierte cada base de ADN a ARN", () => {
    assert.strictEqual(transcribir("ACGT"), "UGCA");
    assert.strictEqual(transcribir("ACGTGGTCTTAA"), "UGCACCAGAAUU");
  });

  test("cadena vacia devuelve cadena vacia", () => {
    assert.strictEqual(transcribir(""), "");
  });

  test("ignora los caracteres que no son bases", () => {
    assert.strictEqual(transcribir("AXC"), "UG");
  });
});

test.describe("capitalizarPrimera (16.js)", () => {
  test("pone en mayuscula la primera letra", () => {
    assert.strictEqual(capitalizarPrimera("pedro"), "Pedro");
    assert.strictEqual(capitalizarPrimera("hola mundo"), "Hola mundo");
  });

  test("cadena vacia devuelve cadena vacia", () => {
    assert.strictEqual(capitalizarPrimera(""), "");
  });

  test("no cambia una cadena ya capitalizada", () => {
    assert.strictEqual(capitalizarPrimera("Ana"), "Ana");
  });
});

test.describe("capitalizar (17.js)", () => {
  test("capitaliza todas las palabras", () => {
    assert.strictEqual(capitalizar("hola mundo"), "Hola Mundo");
    assert.strictEqual(capitalizar("make it real"), "Make It Real");
  });

  test("cadena vacia devuelve cadena vacia", () => {
    assert.strictEqual(capitalizar(""), "");
  });

  test("una sola palabra", () => {
    assert.strictEqual(capitalizar("pedro"), "Pedro");
  });
});

test.describe("password (20.js)", () => {
  test("sustituye vocales por numeros", () => {
    assert.strictEqual(password("hola"), "h0l4");
  });

  test("elimina los espacios", () => {
    assert.strictEqual(password("esta es una prueba"), "3st43sun4pru3b4");
  });

  test("cadena vacia devuelve cadena vacia", () => {
    assert.strictEqual(password(""), "");
  });

  test("convierte a minusculas antes de sustituir", () => {
    assert.strictEqual(password("AEIOU"), "4310u");
  });
});

test.describe("distancia (31.js)", () => {
  test("cadenas iguales tienen distancia 0", () => {
    assert.strictEqual(distancia("hola", "hola"), 0);
    assert.strictEqual(distancia("", ""), 0);
  });

  test("cuenta las posiciones distintas", () => {
    assert.strictEqual(distancia("sol", "tol"), 1);
  });

  test("las posiciones sobrantes de la cadena mas larga cuentan", () => {
    assert.strictEqual(distancia("carro", "correr"), 3);
    assert.strictEqual(distancia("", "abc"), 3);
  });
});
