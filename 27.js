function numerosAPalabras(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("numerosAPalabras: se esperaba un arreglo, se recibió " + typeof arr);
  }

  let palabras = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    let numero = arr[i];

    if (!Number.isInteger(numero)) {
      throw new TypeError("numerosAPalabras: el elemento en la posición " + i + " no es un número entero");
    }
    if (numero < 0 || numero > 9) {
      throw new RangeError("numerosAPalabras: " + numero + " está fuera del rango 0..9");
    }

    res.push(palabras[numero]);
  }

  return res;
}

console.log(numerosAPalabras([0,1,2,3,4]));
console.log(numerosAPalabras([5,6,7,8,9]));

try {
  numerosAPalabras([1, 10]);
} catch (error) {
  console.log(error.message);
}
