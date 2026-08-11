const test = require("node:test");
const assert = require("node:assert");

const { sumarArreglo } = require("../11.js");
const { multiplicarArreglo } = require("../12.js");
const { removerCeros } = require("../13.js");
const { sumarArregloPosiciones } = require("../14.js");
const { max } = require("../18.js");
const { min } = require("../19.js");
const { pares } = require("../21.js");
const { posiciones } = require("../22.js");
const { duplicar } = require("../23.js");

test.describe("sumarArreglo (11.js)", () => {
  test("suma todos los elementos", () => {
    assert.strictEqual(sumarArreglo([3, 1, 2]), 6);
    assert.strictEqual(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), 55);
  });

  test("arreglo vacio suma 0", () => {
    assert.strictEqual(sumarArreglo([]), 0);
  });

  test("acepta negativos", () => {
    assert.strictEqual(sumarArreglo([-2, 2, -5]), -5);
  });
});

test.describe("multiplicarArreglo (12.js)", () => {
  test("multiplica todos los elementos", () => {
    assert.strictEqual(multiplicarArreglo([4, 1, 2, 3]), 24);
    assert.strictEqual(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8]), 40320);
  });

  test("arreglo vacio devuelve 1", () => {
    assert.strictEqual(multiplicarArreglo([]), 1);
  });

  test("un cero anula el producto", () => {
    assert.strictEqual(multiplicarArreglo([5, 0, 3]), 0);
  });
});

test.describe("removerCeros (13.js)", () => {
  test("quita los ceros conservando el orden", () => {
    assert.deepStrictEqual(removerCeros([0, 1, 0, 2, 0, 3]), [1, 2, 3]);
  });

  test("sin ceros devuelve los mismos valores", () => {
    assert.deepStrictEqual(removerCeros([9, 3, 6, 4]), [9, 3, 6, 4]);
  });

  test("solo ceros o vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(removerCeros([0, 0, 0]), []);
    assert.deepStrictEqual(removerCeros([]), []);
  });

  test("no modifica el arreglo original", () => {
    const original = [0, 1];
    removerCeros(original);
    assert.deepStrictEqual(original, [0, 1]);
  });
});

test.describe("sumarArregloPosiciones (14.js)", () => {
  test("suma el rango de posiciones incluyendo los extremos", () => {
    assert.strictEqual(sumarArregloPosiciones([1, 2, 3], 1, 2), 5);
    assert.strictEqual(sumarArregloPosiciones([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3, 6), 22);
  });

  test("inicio igual a fin suma un solo elemento", () => {
    assert.strictEqual(sumarArregloPosiciones([7, 8, 9], 0, 0), 7);
  });

  test("rango invertido suma 0", () => {
    assert.strictEqual(sumarArregloPosiciones([1, 2, 3], 2, 0), 0);
  });
});

test.describe("max (18.js)", () => {
  test("encuentra el mayor", () => {
    assert.strictEqual(max([3, 9, 6]), 9);
    assert.strictEqual(max([67, 35, 54, 26]), 67);
    assert.strictEqual(max([5, 9, 2, 4, 5, 7]), 9);
  });

  test("un solo elemento y negativos", () => {
    assert.strictEqual(max([4]), 4);
    assert.strictEqual(max([-7, -2, -9]), -2);
  });

  test("arreglo vacio devuelve undefined", () => {
    assert.strictEqual(max([]), undefined);
  });
});

test.describe("min (19.js)", () => {
  test("encuentra el menor", () => {
    assert.strictEqual(min([3, 9, 6]), 3);
    assert.strictEqual(min([67, 35, 54, 26]), 26);
    assert.strictEqual(min([5, 9, 2, 4, 5, 7]), 2);
  });

  test("un solo elemento y negativos", () => {
    assert.strictEqual(min([4]), 4);
    assert.strictEqual(min([-7, -2, -9]), -9);
  });

  test("arreglo vacio devuelve undefined", () => {
    assert.strictEqual(min([]), undefined);
  });
});

test.describe("pares (21.js)", () => {
  test("devuelve solo los numeros pares", () => {
    assert.deepStrictEqual(pares([1, 2, 3, 4, 5, 6]), [2, 4, 6]);
  });

  test("el cero cuenta como par", () => {
    assert.deepStrictEqual(pares([0, 1]), [0]);
  });

  test("sin pares o vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(pares([1, 3, 5]), []);
    assert.deepStrictEqual(pares([]), []);
  });
});

test.describe("posiciones (22.js)", () => {
  test("devuelve los indices de los numeros pares", () => {
    assert.deepStrictEqual(posiciones([1, 2, 3, 4, 5, 6]), [1, 3, 5]);
    assert.deepStrictEqual(posiciones([2, 4]), [0, 1]);
  });

  test("sin pares o vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(posiciones([1, 3]), []);
    assert.deepStrictEqual(posiciones([]), []);
  });
});

test.describe("duplicar (23.js)", () => {
  test("duplica cada elemento", () => {
    assert.deepStrictEqual(duplicar([1, 2, 3]), [2, 4, 6]);
    assert.deepStrictEqual(duplicar([-1, 0]), [-2, 0]);
  });

  test("arreglo vacio devuelve arreglo vacio", () => {
    assert.deepStrictEqual(duplicar([]), []);
  });
});
