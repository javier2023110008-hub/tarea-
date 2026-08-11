function fizzBuzz(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError("fizzBuzz: se esperaba un número entero");
  }

  if (n % 3 === 0 && n % 5 === 0) return "fizzbuzz";
  if (n % 3 === 0) return "fizz";
  if (n % 5 === 0) return "buzz";
  return n;
}

console.log(fizzBuzz(6));
console.log(fizzBuzz(20));
console.log(fizzBuzz(30));
console.log(fizzBuzz(8));

try {
  fizzBuzz(1.5);
} catch (error) {
  console.log(error.message);
}
