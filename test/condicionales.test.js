const test = require("node:test");
const assert = require("node:assert");

const { contrasenaValida } = require("../1.js");
const { calcularImpuestos } = require("../2.js");
const { bmi } = require("../3.js");
const { likes } = require("../5.js");
const { fizzBuzz } = require("../6.js");

test.describe("contrasenaValida (1.js)", () => {
  test("acepta las dos contrasenas validas", () => {
    assert.strictEqual(contrasenaValida("2Fj(jjbFsuj"), true);
    assert.strictEqual(contrasenaValida("eoZiugBf&g9"), true);
  });

  test("rechaza cualquier otra cadena", () => {
    assert.strictEqual(contrasenaValida("hola"), false);
    assert.strictEqual(contrasenaValida(""), false);
    assert.strictEqual(contrasenaValida("2fj(jjbfsuj"), false);
  });
});

test.describe("calcularImpuestos (2.js)", () => {
  test("cobra 40% cuando cumple edad e ingresos", () => {
    assert.strictEqual(calcularImpuestos(18, 1000), 400);
    assert.strictEqual(calcularImpuestos(40, 10000), 4000);
  });

  test("no cobra si es menor de edad o gana menos de 1000", () => {
    assert.strictEqual(calcularImpuestos(17, 5000), 0);
    assert.strictEqual(calcularImpuestos(30, 500), 0);
    assert.strictEqual(calcularImpuestos(17, 500), 0);
  });

  test("999 de ingresos queda fuera del impuesto", () => {
    assert.strictEqual(calcularImpuestos(18, 999), 0);
  });
});

test.describe("bmi (3.js)", () => {
  test("clasifica cada categoria", () => {
    assert.strictEqual(bmi(52, 1.75), "Bajo de peso");
    assert.strictEqual(bmi(65, 1.8), "Normal");
    assert.strictEqual(bmi(72, 1.6), "Sobrepeso");
    assert.strictEqual(bmi(135, 1.7), "Obeso");
  });

  test("respeta los limites de cada rango", () => {
    assert.strictEqual(bmi(18.5, 1), "Normal");
    assert.strictEqual(bmi(18.49, 1), "Bajo de peso");
    assert.strictEqual(bmi(25, 1), "Sobrepeso");
    assert.strictEqual(bmi(30, 1), "Obeso");
  });
});

test.describe("likes (5.js)", () => {
  test("devuelve el numero como texto por debajo de mil", () => {
    assert.strictEqual(likes(983), "983");
    assert.strictEqual(likes(0), "0");
    assert.strictEqual(likes(999), "999");
  });

  test("usa K entre mil y un millon", () => {
    assert.strictEqual(likes(1000), "1K");
    assert.strictEqual(likes(54000), "54K");
    assert.strictEqual(likes(999000), "999K");
  });

  test("usa M desde un millon", () => {
    assert.strictEqual(likes(1000000), "1M");
    assert.strictEqual(likes(25000000), "25M");
  });
});

test.describe("fizzBuzz (6.js)", () => {
  test("multiplos de 3 y 5", () => {
    assert.strictEqual(fizzBuzz(30), "fizzbuzz");
    assert.strictEqual(fizzBuzz(15), "fizzbuzz");
  });

  test("multiplos solo de 3 o solo de 5", () => {
    assert.strictEqual(fizzBuzz(6), "fizz");
    assert.strictEqual(fizzBuzz(20), "buzz");
  });

  test("devuelve el numero cuando no es multiplo", () => {
    assert.strictEqual(fizzBuzz(8), 8);
  });
});
