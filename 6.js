function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) return "fizzbuzz";
  if (n % 3 === 0) return "fizz";
  if (n % 5 === 0) return "buzz";
  return n;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(fizzBuzz(6));
  console.log(fizzBuzz(20));
  console.log(fizzBuzz(30));
  console.log(fizzBuzz(8));
}

if (typeof module !== "undefined") module.exports = { fizzBuzz };
